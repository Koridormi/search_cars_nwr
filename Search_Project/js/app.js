// variables
const marca = document.querySelector('#marca');
const year = document.querySelector('#year');
const precioMin = document.querySelector('#minimo');
const precioMax = document.querySelector('#maximo');
const puertas = document.querySelector('#puertas');
const transmision = document.querySelector('#transmision');
const color = document.querySelector('#color');
const resultado = document.querySelector('#resultado');
const yearMax = 2020 //new Date().getFullYear(); <---- Esto daba un comportamiento innecesario
const yearMin = yearMax - 10;

// contenedor para el filter
const dataSearch = {
    marca : '',
    year : '',
    precioMin : '',
    precioMax : '',
    puertas : '',
    transmision : '',
    color : ''
};

// events
document.addEventListener('DOMContentLoaded',() => {
    mostrarResultado(autos); // muestra los filtrados

    // year select
    yearSelect();
});

// eventListener para el dataSearch 
marca.addEventListener('change',(event) => {
    dataSearch.marca = event.target.value;
    filterSearch();
});
year.addEventListener('change',(event) => {
    dataSearch.year = event.target.value; // puedo usar parseInt aqui
    filterSearch();
});
precioMin.addEventListener('change',(event) => {
    dataSearch.precioMin = event.target.value;
    filterSearch();
});
precioMax.addEventListener('change',(event) => {
    dataSearch.precioMax = event.target.value;
    filterSearch();
});
puertas.addEventListener('change',(event) => {
    dataSearch.puertas = event.target.value;
    filterSearch();
});
transmision.addEventListener('change',(event) => {
    dataSearch.transmision = event.target.value;
    filterSearch();
});
color.addEventListener('change',(event) => {
    dataSearch.color = event.target.value;
    filterSearch();
});

// mostrarAutos
function mostrarResultado(cars) {
    ClearHTML(); // limpia el HTML previo
    cars.forEach((auto) => {
        const {marca,modelo,year,precio,puertas,color,transmision} = auto; // destructuring
        const autoHTML = document.createElement('P');
        autoHTML.textContent = `${marca} - ${modelo} - ${year} - $${precio} - ${puertas} Puertas - ${color} - Transmision: ${transmision}`;
        // injectar en el HTML
        resultado.appendChild(autoHTML);
    })
};
// limpiar HTML
function ClearHTML() {
    while(resultado.firstChild) {
        resultado.removeChild(resultado.firstChild);
    }
};

// year filter
function yearSelect() {
    for(let i = yearMax; i >= yearMin; i--) {
        const option = document.createElement('option');
        option.value = i;
        option.textContent = i;
        year.appendChild(option); // agrega los years al select
    }
}
// function de filtrado en tiempo real
function filterSearch() {
    const resultado = autos.filter(filterMarca).filter(filterYear).filter(filterMin).filter(filterMax).filter(filterPuertas).filter(filterTransmision).filter(filterColor)
    // mensaje en caso de no encontrar nada
    if(resultado.length) {
        mostrarResultado(resultado);
    } else {
        noResultado();
    }
};
function noResultado() {
    ClearHTML();
    const noResultado = document.createElement('div');
    noResultado.classList.add('alerta','error');
    noResultado.textContent = 'No hay resultado, Intenta con otros filtros de busqueda';
    resultado.appendChild(noResultado);
};
function filterMarca(car) {
    const {marca} = dataSearch;
    if(marca) {
        return car.marca === marca;
    }
    return car;
};
function filterYear(car) {
    const {year} = dataSearch;
    if(year) {
        return car.year === parseInt(year);
    }
    return car;
};
function filterMin(car) {
    const {precioMin} = dataSearch;
    if(precioMin) {
        return car.precio >= precioMin;
    }
    return car;
};
function filterMax(car) {
    const {precioMax} = dataSearch;
    if(precioMax) {
        return car.precio <= precioMax;
    }
    return car;
};
function filterPuertas(car) {
    const {puertas} = dataSearch;
    if(puertas) {
        return car.puertas === parseInt(puertas);
    }
    return car;
};
function filterTransmision(car) {
    const {transmision} = dataSearch;
    if(transmision) {
        return car.transmision === transmision
    }
    return car;
};
function filterColor(car) {
    const {color} = dataSearch;
    if(color) {
        return car.color === color
    }
    return car;
};