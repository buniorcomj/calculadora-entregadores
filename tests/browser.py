"""Teste opcional em Chromium: servidor HTTP estático e Playwright disponíveis."""
import os
from playwright.sync_api import sync_playwright

BASE = os.environ.get("LUCRO_TEST_URL", "http://127.0.0.1:8765/calculadora-entregadores/")
rotas = ["", "calculadora/", "ferramentas/", "aplicativo-x-clt/", "noticias/", "sobre/", "privacidade/", "criterios-editoriais/"]
PUBLICO = os.environ.get("LUCRO_PUBLICO") == "1"
if PUBLICO:
    rotas.remove("aplicativo-x-clt/")
errors = []
def fill(page, campos):
    for campo, valor in campos.items():
        page.locator("#" + campo).fill(str(valor))
def resultado(page, seletor, texto):
    assert texto in page.locator(seletor).inner_text(), (seletor, texto, page.locator(seletor).inner_text())
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get("CHROMIUM_BIN"), args=["--no-sandbox"])
    for largura in (320,390,768,1440):
        context = browser.new_context(viewport={"width":largura,"height":900}, locale="pt-BR")
        page = context.new_page()
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.on("response", lambda r: errors.append(f"{r.status} {r.url}") if r.status >= 400 else None)
        for rota in rotas:
            response = page.goto(BASE + rota)
            assert response and response.ok, rota
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), (largura,rota)
        page.goto(BASE + "calculadora/")
        page.locator("#veiculo").select_option("bike")
        fill(page, {"receita":"40", "km":"30", "horas":"2"})
        resultado(page, "#lucro","40,00")
        resultado(page,"#porHora","20,00")
        page.locator("#abaAlugado").click()
        page.locator("#periodoAluguel").select_option("dia")
        fill(page,{"aluguel":"15,50","gastosDia":"2,50"})
        resultado(page,"#lucro","22,00")
        fill(page,{"receita":"0"})
        resultado(page,"#lucro","18,00")
        fill(page,{"km":"0","horas":"0"})
        resultado(page,"#porKm","Não calculável")
        page.goto(BASE+"ferramentas/")
        fill(page,{"metaValor":"200","metaReceita":"150","metaCusto":"30","metaMedio":"6"})
        resultado(page,"#metaResultado","80,00")
        resultado(page,"#metaResultado","14")
        page.locator("#metaTipo").select_option("bruta")
        resultado(page,"#metaResultado","50,00")
        fill(page,{"corridaCustoKm":"0,25","aValor":"12","aKm":"4,5","aMinutos":"25","bValor":"9","bKm":"2","bMinutos":"10"})
        resultado(page,"#corridasResultado","10,87")
        resultado(page,"#corridasResultado","8,50")
        resultado(page,"#corridasResultado","Corrida B")
        fill(page,{"bMinutos":"0"})
        assert page.locator("#corridasErro").is_visible()
        if not PUBLICO:
            page.goto(BASE+"aplicativo-x-clt/")
            assert page.locator("#erro-comparador").is_hidden()
            resultado(page,"#resultados","Líquido anual projetado")
            page.locator("details summary").first.click()
            fill(page,{"custoFixoDia":"20"})
            resultado(page,"#resultados","5.280,00")
            page.locator("#custoFixoDia").fill("61")
            assert page.locator("#erro-comparador").is_visible()
        context.close()
        print(f"{largura}px: navegação e ferramentas OK")
    browser.close()
assert not errors, errors
