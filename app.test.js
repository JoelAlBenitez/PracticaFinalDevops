const { getHomePage } = require("/app");

describe("Pruebas de la pagina principal", () => {

    test("Debe mostrar el titulo Hola Mundo", () => {
        const html = getHomePage();

        expect(html).toContain("<h1>Hola Mundo!</h1>");
    });

    test("Debe mostrar el nombre del desarrollador", () => {
        const html = getHomePage();

        expect(html).toContain("Joel Benitez");
    });

    test("Debe devolver contenido HTML", () => {
        const html = getHomePage();

        expect(html).toContain('<div class="container">');
    });

});