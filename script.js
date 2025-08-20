const searchBtn = document.getElementById("search-btn");
const countryInp = document.getElementById("country-inp");
const resultDiv = document.getElementById("result");

// Event Listeners
searchBtn.addEventListener("click", searchCountry);
countryInp.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        searchCountry();
    }
});
function searchCountry() {
    let countryName = countryInp.value.trim();
    
    if (!countryName) {
        showError("Please enter a country name");
        return;
    }
    showLoading();
    
    let finalURL = `https://restcountries.com/v3.1/name/${countryName}?fullText=true`;
    
    fetch(finalURL)
        .then((response) => {
            if (!response.ok) {
                throw new Error("Country not found");
            }
            return response.json();
        })
        .then((data) => {
            displayCountryData(data[0]);
        })
        .catch((error) => {
            if (error.message === "Country not found") {
                showError("Country not found. Please check the spelling and try again.");
            } else {
                showError("An error occurred. Please check your internet connection and try again.");
            }
        });
}

// Display country data
function displayCountryData(data) {
    const { name, flags, capital, continents, population, currencies, languages } = data;
    
    const formattedPopulation = population.toLocaleString();
    
    const currencyCodes = Object.keys(currencies || {});
    let currencyInfo = "No currency data";
    
    if (currencyCodes.length > 0) {
        const currencyCode = currencyCodes[0];
        currencyInfo = `${currencies[currencyCode].name} (${currencyCode})`;
    }
    
    const languageNames = Object.values(languages || {}).join(", ") || "No language data";
    
    resultDiv.innerHTML = `
        <div class="country-info">
            <img src="${flags.svg}" alt="${name.common} flag" class="flag-img">
            <h2>${name.common}</h2>
            <div class="data-grid">
                <div class="data-wrapper">
                    <h4><i class="fas fa-landmark"></i> Capital</h4>
                    <span>${capital ? capital[0] : "No capital"}</span>
                </div>
                <div class="data-wrapper">
                    <h4><i class="fas fa-globe"></i> Continent</h4>
                    <span>${continents ? continents[0] : "No continent data"}</span>
                </div>
                <div class="data-wrapper">
                    <h4><i class="fas fa-users"></i> Population</h4>
                    <span>${formattedPopulation}</span>
                </div>
                <div class="data-wrapper">
                    <h4><i class="fas fa-money-bill-wave"></i> Currency</h4>
                    <span>${currencyInfo}</span>
                </div>
                <div class="data-wrapper">
                    <h4><i class="fas fa-language"></i> Languages</h4>
                    <span>${languageNames}</span>
                </div>
                <div class="data-wrapper">
                    <h4><i class="fas fa-map-marker-alt"></i> Location</h4>
                    <span>${getGoogleMapsLink(name.common)}</span>
                </div>
            </div>
        </div>
    `;
}

function showLoading() {
    resultDiv.innerHTML = `
        <div class="loading">
            <div class="spinner"></div>
            <p>Searching for country information...</p>
        </div>
    `;
}

function showError(message) {
    resultDiv.innerHTML = `
        <div class="error-message">
            <i class="fas fa-exclamation-circle"></i>
            <h3>${message}</h3>
        </div>
    `;
}

function getGoogleMapsLink(countryName) {
    return `<a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(countryName)}" target="_blank">View on Google Maps</a>`;
}

function addSampleCountries() {
    const samples = ["France", "Japan", "Brazil", "Canada", "Australia"];
    const sampleContainer = document.createElement("div");
    sampleContainer.className = "sample-countries";
    sampleContainer.innerHTML = `
        <p style="text-align: center; margin-top: 15px; color: #5d6474; font-size: 0.9em;">
            Try: ${samples.map(country => `<span class="sample-country" style="cursor: pointer; color: #3d74e6; margin: 0 5px;">${country}</span>`).join('')}
        </p>
    `;
    
    document.querySelector(".search-wrapper").appendChild(sampleContainer);
    
    // Add event listeners to sample countries
    document.querySelectorAll(".sample-country").forEach(el => {
        el.addEventListener("click", () => {
            countryInp.value = el.textContent;
            searchCountry();
        });
    });
}

function init() {
    addSampleCountries();
}

document.addEventListener("DOMContentLoaded", init);