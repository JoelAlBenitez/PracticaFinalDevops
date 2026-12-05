function getHomePage() {
    return `
        <div class="container">
            <h1>Hola Mundo!</h1>
            <p>Mi segunda aplicacion desplegada con Docker y CI/CD.</p>
            <span>Mi nombre es: <strong>Joel Benitez</strong></span>
        </div>
    `;
}

module.exports = { getHomePage };