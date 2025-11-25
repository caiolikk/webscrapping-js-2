const url = 'https://api.escuelajs.co/api/v1/locations';

async function showLocations(){
  try{
    const response = await fetch(url);
    const locations = await response.json();
    const container = document.getElementById('container') || document.body

    locations.map(location => {
      const cardLocal = document.createElement('div');
      cardLocal.classList.add("card");

      cardLocal.innerHTML = `
      <h2>${location.name}</h2>
      <p>${location.description}</p>
      `;
      
      container.appendChild(cardLocal);
    });

  }
  
  catch (error) {
    console.error("Erro ao buscar locais:", error);
  }
}

showLocations();