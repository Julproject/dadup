"""Lot 2 : textes clairs, boutons explicites, FAQ."""
import re
from qa_lib import APP

PAGES = ["/", "/inclus", "/pourquoi", "/tarifs", "/sources", "/contact", "/professionnels", "/cgv", "/confidentialite", "/mentions-legales", "/login"]


def test_aucun_point_median_ni_ancien_bouton(pw):
    c = pw.new_context(viewport={"width": 1280, "height": 900})
    page = c.new_page()
    for url in PAGES:
        page.goto(APP + url)
        page.wait_for_load_state("networkidle")
        texte = page.inner_text("body")
        assert "·" not in texte, url
        for ancien in ["Accéder à DadUp\n", "Accéder maintenant", "41 semaines", "Prends ta place de père"]:
            assert ancien not in texte, (url, ancien)
        boutons = [b.strip() for b in page.locator("button, a").all_inner_texts()]
        assert "Accéder" not in boutons and "Obtenir mon accès" not in boutons, url
    c.close()


def test_premier_ecran_et_badges(pw):
    c = pw.new_context(viewport={"width": 390, "height": 844})
    page = c.new_page()
    page.goto(APP + "/")
    page.wait_for_load_state("networkidle")
    h1 = re.sub(r"\s+", " ", page.locator("h1").inner_text())
    assert h1 == "Être père commence avant la naissance. DadUp t'aide à savoir comment."
    assert page.locator(".hero-chip").count() == 3
    page.get_by_role("button", name="Commencer").first.click()
    assert "Après le paiement, tu reçois un email pour créer ton mot de passe et accéder à ton espace." in page.inner_text("body")
    c.close()


def test_faq_courte_accueil(pw):
    c = pw.new_context(viewport={"width": 390, "height": 844})
    page = c.new_page()
    page.goto(APP + "/")
    page.wait_for_load_state("networkidle")
    q = page.get_by_role("button", name="Et si ça ne me convient pas ?")
    assert q.get_attribute("aria-expanded") == "false"
    q.click()
    assert q.get_attribute("aria-expanded") == "true"
    assert "On te rembourse intégralement" in page.inner_text("body")
    c.close()


def test_faq_tarifs_au_tutoiement(pw):
    c = pw.new_context(viewport={"width": 1280, "height": 900})
    page = c.new_page()
    page.goto(APP + "/tarifs")
    page.wait_for_load_state("networkidle")
    for b in page.locator("section button[aria-expanded]").all():
        b.click()
    texte = page.inner_text("body")
    assert not re.search(r"(?<!-)\b(vous|votre|vos)\b", texte, re.I)
    assert "DPA" not in texte
    assert "Je suis déjà bien avancé dans la grossesse" in texte
    c.close()


def test_qui_ecrit_les_contenus(pw):
    c = pw.new_context(viewport={"width": 390, "height": 844})
    page = c.new_page()
    page.goto(APP + "/sources")
    page.wait_for_load_state("networkidle")
    texte = page.inner_text("body")
    assert "pourquoi dadup existe" in texte.lower() and "Comment sont écrits les contenus" in texte
    assert "Relus tous les 6 mois" in texte and "ne remplacent pas l'avis de ton équipe soignante" in texte
    assert "relecture médicale" not in texte
    assert "DadUp a été conçu pour combler ce manque" in texte
    assert "né pendant une grossesse" not in texte
    for url in ["/", "/tarifs"]:
        page.goto(APP + url)
        page.wait_for_load_state("networkidle")
        q = page.get_by_role("button", name="Qui écrit les contenus ?")
        q.click()
        assert "équipe DadUp, à partir des recommandations officielles" in page.inner_text("body"), url
    c.close()


def test_reperes_et_extrait_sur_l_accueil(pw):
    c = pw.new_context(viewport={"width": 390, "height": 844})
    page = c.new_page()
    page.goto(APP + "/")
    page.wait_for_load_state("networkidle")
    texte = page.inner_text("body")
    assert "Tu n'as pas besoin de tout savoir pour commencer." in texte
    for mot in ["Comprendre", "Préparer", "Trouver ta place", "Pourquoi ça change tout"]:
        assert mot in texte, mot
    for retire in ["Onglet Bébé", "À quoi ressemble une semaine dans DadUp", "avant qu'on te l'explique"]:
        assert retire not in texte, retire
    assert page.locator(".deco-coeur").count() == 0
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    for q in ["Est-ce utilisable sur mon téléphone ?", "Comment installer DadUp sur mon téléphone ?", "Pourquoi payer plutôt que chercher gratuitement ?"]:
        assert page.get_by_role("button", name=q).count() == 1, q
    c.close()


def test_plus_de_sigle_sa_avant_l_achat(pw):
    # « SA » (semaine d'aménorrhée) n'est pas connu d'un visiteur : écrit en clair avant l'achat
    c = pw.new_context(viewport={"width": 1280, "height": 900})
    page = c.new_page()
    for url in ["/tarifs", "/inclus"]:
        page.goto(APP + url)
        page.wait_for_load_state("networkidle")
        assert not re.search(r"\bSA \d", page.inner_text("body")), url
    page.goto(APP + "/")
    page.get_by_role("button", name="Commencer").first.click()
    dialog = page.get_by_role("dialog")
    dialog.wait_for()
    assert "Suivi de bébé semaine par semaine, du début de la grossesse au terme" in dialog.inner_text()
    assert not re.search(r"\bSA \d", dialog.inner_text())
    c.close()
