// AOS initialization
AOS.init({
  duration: 800,
  once: true,
  offset: 80
});

// Glide.js carousel
new Glide('.glide', {
  type: 'carousel',
  perView: 1,
  autoplay: 2800,
  hoverpause: true,
  animationDuration: 900
}).mount();

// Leaflet map
const map = L.map('map').setView([35.5, -15], 2);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

const places = [
  {
    name: 'Tulum, Mexico',
    coords: [20.2114, -87.4654],
    text: 'Coastal escape with beach clubs and boutique stays.'
  },
  {
    name: 'Banff, Canada',
    coords: [51.1784, -115.5708],
    text: 'Mountain getaway for scenic trails and lake views.'
  },
  {
    name: 'Lisbon, Portugal',
    coords: [38.7223, -9.1393],
    text: 'Colourful city break with historic streets and food spots.'
  }
];

places.forEach((place) => {
  L.marker(place.coords)
    .addTo(map)
    .bindPopup(`<strong>${place.name}</strong><br>${place.text}`);
});

// Chart.js
const ctx = document.getElementById('travelChart');

new Chart(ctx, {
  type: 'bar',
  data: {
    labels: ['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov'],
    datasets: [
      {
        label: 'Average package value score',
        data: [62, 74, 88, 69, 91, 77],
        borderWidth: 1,
        borderRadius: 10
      }
    ]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        callbacks: {
          label(context) {
            return ` Value score: ${context.raw}`;
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        ticks: {
          stepSize: 20
        }
      }
    }
  }
});

// Lightbox2 options
lightbox.option({
  resizeDuration: 250,
  wrapAround: true,
  showImageNumberLabel: true,
  fadeDuration: 200,
  imageFadeDuration: 200
});
