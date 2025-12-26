const countSelect = document.getElementById('dogApiCountSelect');
const fetchButton = document.getElementById('dogApiFetchBtn');
const loadingDiv = document.getElementById('dogApiLoading');
const errorDiv = document.getElementById('dogApiError');
const resultsDiv = document.getElementById('dogApiResults');
const gridDiv = document.getElementById('dogApiGrid');

function showLoading() {
    loadingDiv.style.display = 'flex';
    errorDiv.style.display = 'none';
    resultsDiv.style.display = 'none';
}

function hideLoading() {
    loadingDiv.style.display = 'none';
}

function showError(message) {
    errorDiv.textContent = message;
    errorDiv.style.display = 'block';
    resultsDiv.style.display = 'none';
    hideLoading();
}

function hideError() {
    errorDiv.style.display = 'none';
}

function showResults() {
    resultsDiv.style.display = 'block';
    errorDiv.style.display = 'none';
    hideLoading();
}

function addLoadingState(button) {
    button.classList.add('loading');
    button.disabled = true;
}

function removeLoadingState(button) {
    button.classList.remove('loading');
    button.disabled = false;
}

// yung function nato is yung function para sa pag fefetch ng dog breeeds sa api
async function fetchRandomBreeds(count) {
    const apiUrl = 'https://dogapi.dog/api/v2/breeds';
    
    try {
        const response = await fetch(apiUrl);
        
        if (!response.ok) {
            throw new Error('Failed to fetch breeds');
        }
        
        const data = await response.json();
        
        if (data.data && Array.isArray(data.data)) {
            const shuffled = data.data.sort(function() {
                return 0.5 - Math.random();
            });
            return shuffled.slice(0, count);
        }
        
        return [];
    } catch (error) {
        throw new Error('Network error. Please check your connection and try again.');
    }
}

// ito yung sa pag display gamit cards sa website
function displayBreedCards(breedsArray) {
    gridDiv.innerHTML = '';
    
    if (breedsArray.length > 0) {
        breedsArray.forEach(function(breed) {
            const card = document.createElement('div');
            card.className = 'dogApi-card';
            
            const breedName = document.createElement('h3');
            breedName.className = 'dogApi-card-title';
            breedName.textContent = breed.attributes.name;
            
            const breedDescription = document.createElement('p');
            breedDescription.className = 'dogApi-card-description';
            breedDescription.textContent = breed.attributes.description;
            
            const breedDetails = document.createElement('div');
            breedDetails.className = 'dogApi-card-details';
            
            const lifeSpan = document.createElement('div');
            lifeSpan.className = 'dogApi-card-detail';
            lifeSpan.innerHTML = '<span class="dogApi-detail-label">Life Span:</span> <span class="dogApi-detail-value">' + breed.attributes.life.min + '-' + breed.attributes.life.max + ' years</span>';
            
            const maleWeight = document.createElement('div');
            maleWeight.className = 'dogApi-card-detail';
            maleWeight.innerHTML = '<span class="dogApi-detail-label">Male Weight:</span> <span class="dogApi-detail-value">' + breed.attributes.male_weight.min + '-' + breed.attributes.male_weight.max + ' kg</span>';
            
            const femaleWeight = document.createElement('div');
            femaleWeight.className = 'dogApi-card-detail';
            femaleWeight.innerHTML = '<span class="dogApi-detail-label">Female Weight:</span> <span class="dogApi-detail-value">' + breed.attributes.female_weight.min + '-' + breed.attributes.female_weight.max + ' kg</span>';
            
            const hypoallergenic = document.createElement('div');
            hypoallergenic.className = 'dogApi-card-detail';
            hypoallergenic.innerHTML = '<span class="dogApi-detail-label">Hypoallergenic:</span> <span class="dogApi-detail-value">' + (breed.attributes.hypoallergenic ? 'Yes' : 'No') + '</span>';
            
            breedDetails.appendChild(lifeSpan);
            breedDetails.appendChild(maleWeight);
            breedDetails.appendChild(femaleWeight);
            breedDetails.appendChild(hypoallergenic);
            
            card.appendChild(breedName);
            card.appendChild(breedDescription);
            card.appendChild(breedDetails);
            
            gridDiv.appendChild(card);
        });
        showResults();
    } else {
        showError('No breeds found');
    }
}

// pag clinick fetch button ito yung mag titrigger
async function handleFetch() {
    const count = parseInt(countSelect.value);
    
    if (count < 1 || count > 35) {
        showError('Please select a number between 1 and 35');
        return;
    }
    
    showLoading();
    addLoadingState(fetchButton);
    hideError();
    
    try {
        const randomBreeds = await fetchRandomBreeds(count);
        displayBreedCards(randomBreeds);
    } catch (error) {
        showError(error.message);
    } finally {
        removeLoadingState(fetchButton);
    }
}

function handleFetchButtonClick() {
    handleFetch();
}

fetchButton.addEventListener('click', handleFetchButtonClick);

