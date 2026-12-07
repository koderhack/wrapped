"use client";

import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    
        const demo = {
          scans: 4032,
          days: 14,
          hours: 336,
          mean: 124,
          tir: 78,
          tbr: 3,
          tar: 19,
          gmi: 6.3,
          cv: 31.2,
          topMonths: [
            ["STYCZEŃ", "78% odczytów w zakresie 70–180 mg/dL", 92],
            ["LUTY", "74% odczytów w zakresie 70–180 mg/dL", 82],
            ["MARZEC", "71% odczytów w zakresie 70–180 mg/dL", 75]
          ],
          status: "NIEROZŁĄCZNI",
          start: "01.01.2026",
          zodiac: "Skorpion",
          age: 48,
          city: "Warszawa, Polska",
          lat: 52.2297,
          lng: 21.0122,
          twinPerson: "Marta „Mandaryna” Wiśniewska",
          twinNote: "Wokalistka i tancerka z cukrzycą typu 1, otwarcie mówi o pompie insulinowej i CGM.",
          bestTime: "Wczesny wieczór",
          joinedLabel: "Data dołączenia do CGM",
          joinedValue: "Styczeń 2026",
          sourceLabel: "Dane demo",
          topMetric: "TIR"
        };
    
        let d = { ...demo };
        let idx = 0;
    
        function computeGlucoseTwin(stats) {
          const tir = Number(stats.tir ?? 78);
          const cv = Number(stats.cv ?? 31.2);
          const mean = Number(stats.mean ?? 124);
          const days = Number(stats.days ?? 14);
          const start = String(stats.start || demo.start);
    
          // Znane polskie osoby publiczne, które otwarcie mówią o życiu z cukrzycą
          const twins = [
            {
              city: "Warszawa, Polska",
              lat: 52.2297,
              lng: 21.0122,
              zodiac: "Skorpion",
              age: 48,
              twinPerson: "Marta „Mandaryna” Wiśniewska",
              twinNote: "Wokalistka i tancerka z cukrzycą typu 1 — od lat mówi o pompie insulinowej i codziennej kontroli glikemii."
            },
            {
              city: "Jasło, Polska",
              lat: 49.745,
              lng: 21.4725,
              zodiac: "Waga",
              age: 20,
              twinPerson: "Roksana Węgiel",
              twinNote: "Wokalistka z cukrzycą typu 1; o diagnozie mówi otwarcie i podkreśla, że choroba nie musi ograniczać życia."
            },
            {
              city: "Warszawa, Polska",
              lat: 52.2297,
              lng: 21.0122,
              zodiac: "Lew",
              age: 32,
              twinPerson: "Damian Kordas",
              twinNote: "Kucharz i zwycięzca MasterChef z cukrzycą typu 1 od dzieciństwa — głośno mówi o codzienności z insuliną."
            },
            {
              city: "Gorzów Wielkopolski, Polska",
              lat: 52.7368,
              lng: 15.2288,
              zodiac: "Baran",
              age: 45,
              twinPerson: "Michał Jeliński",
              twinNote: "Wioślarz, mistrz olimpijski z Pekinu 2008 i czterokrotny mistrz świata — żyje z cukrzycą typu 1."
            },
            {
              city: "Oława, Polska",
              lat: 50.9466,
              lng: 17.2926,
              zodiac: "Byk",
              age: 30,
              twinPerson: "Mateusz Rudyk",
              twinNote: "Kolarz torowy, medalista MŚ i ME; cukrzyca typu 1 od 12. roku życia, ambasador świadomości w sporcie."
            },
            {
              city: "Warszawa, Polska",
              lat: 52.2297,
              lng: 21.0122,
              zodiac: "Bliźnięta",
              age: 23,
              twinPerson: "Patryk Peda",
              twinNote: "Piłkarz i reprezentant Polski z cukrzycą typu 1 zdiagnozowaną w wieku 12 lat."
            },
            {
              city: "Warszawa, Polska",
              lat: 52.2297,
              lng: 21.0122,
              zodiac: "Panna",
              age: 43,
              twinPerson: "Michał Figurski",
              twinNote: "Dziennikarz z cukrzycą typu 1 od młodości; otwarcie opowiada o powikłaniach i życiu po przeszczepie."
            },
            {
              city: "Poznań, Polska",
              lat: 52.4064,
              lng: 16.9252,
              zodiac: "Wodnik",
              age: 36,
              twinPerson: "Paulla Ignasiak",
              twinNote: "Wokalistka z cukrzycą typu 1, która publicznie mówi o chorobie i codziennej dyscyplinie."
            }
          ];
    
          // Deterministyczny indeks wynikający bezpośrednio z metryk glikemii i okresu danych
          const signature = Math.abs(
            Math.round(tir * 13 + cv * 19 + mean * 7 + days * 11)
          );
          const chosen = twins[signature % twins.length];
          const joinedValue = stats.joinedValue || start;
    
          return {
            city: chosen.city,
            lat: chosen.lat,
            lng: chosen.lng,
            zodiac: chosen.zodiac,
            age: chosen.age,
            twinPerson: chosen.twinPerson,
            twinNote: chosen.twinNote,
            joinedValue
          };
        }
    
        function computeSensorRelation(stats) {
          const tir = Number(stats.tir ?? 0);
          const cv = Number(stats.cv ?? 0);
          const mean = Number(stats.mean ?? 0);
    
          if (tir >= 75 && cv <= 33) {
            return {
              status: 'NIEROZŁĄCZNI',
              reason: `Wysoki TIR (${tir}%) i stabilna zmienność CV (${cv}%) budują równy, zgrany rytm.`
            };
          }
          if (tir >= 65) {
            return {
              status: 'CICHY SOJUSZNIK',
              reason: `Pewny TIR (${tir}%) pokazuje spokojną współpracę i przewidywalne tło.`
            };
          }
          if (cv > 36 || mean > 175) {
            return {
              status: 'BURZLIWY DUET',
              reason: `Zmienność CV (${cv}%) i średnia ${mean} mg/dL oznaczają intensywne zwroty akcji.`
            };
          }
          return {
            status: 'W RUCHU',
            reason: `TIR na poziomie ${tir}% oraz CV ${cv}% oddają elastyczny, zmienny dzień w ruchu.`
          };
        }
    
        let musicOn = false;
        let packOpened = false;
        let packRipping = false;
        let packOpenCooldownUntil = 0;
        let deckIndex = 0;
        let deckFlipped = false;
        let tirLocked = false;
        let tirTimer = null;
        let scrollLockUntil = 0;
        let counterTimer = null;
        let countdownTimer = null;
        let globeAnimFrame = null;
        let leafletMapInstance = null;
    
        function twinHeadphonesEmblemHtml() {
          return `
            <div class="twin-emblem" aria-hidden="true">
              <div class="twin-emblem-inner">
                <svg viewBox="0 0 64 64" fill="none">
                  <path d="M12 35V28C12 16.9543 20.9543 8 32 8C43.0457 8 52 16.9543 52 28V35" stroke="#9fd873" stroke-width="2.2" stroke-linecap="round"/>
                  <path d="M10 29C7.8 29 6 31.2 6 34C6 36.8 7.8 39 10 39H13V29H10Z" fill="#9fd873"/>
                  <path d="M54 29C56.2 29 58 31.2 58 34C58 36.8 56.2 39 54 39H51V29H54Z" fill="#76d8d4"/>
                  <circle cx="24.5" cy="36.5" r="8.2" stroke="#9fd873" stroke-width="2.1"/>
                  <circle cx="22.2" cy="35" r="1.2" fill="#9fd873"/>
                  <circle cx="26.8" cy="35" r="1.2" fill="#9fd873"/>
                  <path d="M22 38.5C23.1 39.8 25.9 39.8 27 38.5" stroke="#9fd873" stroke-width="1.8" stroke-linecap="round"/>
                  <circle cx="39.5" cy="36.5" r="8.2" stroke="#76d8d4" stroke-width="2.1"/>
                  <circle cx="37.2" cy="35" r="1.2" fill="#76d8d4"/>
                  <circle cx="41.8" cy="35" r="1.2" fill="#76d8d4"/>
                  <path d="M37 38.5C38.1 39.8 40.9 39.8 42 38.5" stroke="#76d8d4" stroke-width="1.8" stroke-linecap="round"/>
                </svg>
              </div>
            </div>
          `;
        }
    
        function crispWorldMapHtml() {
          return `
            <div class="world-map-card" aria-label="Mapa z zaznaczonym miastem bliźniaka: ${d.city || 'Warszawa, Polska'}">
              <div id="twinLeafletMap" class="twin-leaflet-map"></div>
            </div>
          `;
        }
    
        function renderFallbackMap(container) {
          container.innerHTML = `
            <svg viewBox="0 0 400 220" width="100%" height="100%" style="display:block; background:#070b12">
              <line x1="0" y1="110" x2="400" y2="110" stroke="rgba(108,232,223,0.2)" stroke-dasharray="4 4"/>
              <line x1="200" y1="0" x2="200" y2="220" stroke="rgba(127,92,255,0.2)" stroke-dasharray="4 4"/>
              <path d="M120 40 L175 45 L205 90 L185 165 L150 185 L130 120 Z" fill="rgba(159,152,232,0.24)" stroke="#6ce8df" stroke-width="1.4"/>
              <circle cx="168" cy="138" r="24" fill="rgba(201,235,59,0.22)" stroke="#c9eb3b" stroke-width="1.5"/>
              <circle cx="168" cy="138" r="6" fill="#c9eb3b" stroke="#09090d" stroke-width="2"/>
              <text x="178" y="132" fill="#c9eb3b" font-size="11" font-family="DM Mono, monospace">${(d.city || 'Warszawa, Polska').replace(/&/g, '&amp;')}</text>
            </svg>
          `;
        }
    
        // Inicjalizacja darmowego globusa 3D w Three.js z teksturą Ziemi
        function mountTwinGlobe3D() {
          if (globeAnimFrame) {
            cancelAnimationFrame(globeAnimFrame);
            globeAnimFrame = null;
          }
          const host = document.getElementById('twinGlobe3d');
          if (!host || !window.THREE) return;
    
          try {
            const size = Math.max(180, Math.min(256, host.clientWidth || 240));
            const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
            renderer.setSize(size, size);
            renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
            host.innerHTML = '';
            host.appendChild(renderer.domElement);
    
            const scene = new THREE.Scene();
            const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
            camera.position.z = 2.65;
    
            scene.add(new THREE.AmbientLight(0x9fd8ff, 1.1));
            const dirLight = new THREE.DirectionalLight(0xc9eb3b, 1.4);
            dirLight.position.set(3, 2, 4);
            scene.add(dirLight);
    
            const rimLight = new THREE.DirectionalLight(0x7f5cff, 1.0);
            rimLight.position.set(-3, -2, 2);
            scene.add(rimLight);
    
            const geo = new THREE.SphereGeometry(1, 48, 48);
            const loader = new THREE.TextureLoader();
            loader.setCrossOrigin('anonymous');
            const earthTex = loader.load('https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg');
            const bumpTex = loader.load('https://unpkg.com/three-globe/example/img/earth-topology.png');
    
            const mat = new THREE.MeshPhongMaterial({
              map: earthTex,
              bumpMap: bumpTex,
              bumpScale: 0.035,
              specular: new THREE.Color(0x6ce8df),
              shininess: 18
            });
    
            const globe = new THREE.Mesh(geo, mat);
            globe.rotation.z = 0.22;
            scene.add(globe);
    
            function tickGlobe() {
              if (idx !== 12) return;
              globe.rotation.y += 0.0065;
              renderer.render(scene, camera);
              globeAnimFrame = requestAnimationFrame(tickGlobe);
            }
            tickGlobe();
          } catch (err) {
            host.innerHTML = '';
          }
        }
    
        // Inicjalizacja mapy z internetu w Leaflet z automatycznym fallbackiem kafelków i wektorową siatką
        function mountTwinLeafletMap() {
          const container = document.getElementById('twinLeafletMap');
          if (!container) return;
    
          try {
            if (leafletMapInstance) {
              leafletMapInstance.remove();
              leafletMapInstance = null;
            }
    
            container.innerHTML = '';
    
            if (!window.L) {
              renderFallbackMap(container);
              return;
            }
            const lat = Number.isFinite(d.lat) ? d.lat : -25.2637;
            const lng = Number.isFinite(d.lng) ? d.lng : -57.5759;
            const placeLabel = d.city || 'Warszawa, Polska';
    
            const rect = container.getBoundingClientRect();
            if (rect.width < 10 || rect.height < 10) {
              container.style.width = '100%';
              container.style.height = '230px';
            }
    
            const map = L.map(container, {
              center: [lat, lng],
              zoom: 4,
              zoomControl: false,
              attributionControl: false,
              preferCanvas: true,
              fadeAnimation: false
            });
    
            L.polyline([[lat, -180], [lat, 180]], {
              color: 'rgba(108, 232, 223, 0.25)',
              weight: 1,
              dashArray: '4 6'
            }).addTo(map);
    
            L.polyline([[-90, lng], [90, lng]], {
              color: 'rgba(127, 92, 255, 0.25)',
              weight: 1,
              dashArray: '4 6'
            }).addTo(map);
    
            const tileSources = [
              'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
              'https://a.tile.openstreetmap.org/{z}/{x}/{y}.png'
            ];
    
            let tileErrors = 0;
            let loadedTiles = 0;
            const primaryTiles = L.tileLayer(tileSources[0], {
              maxZoom: 18,
              subdomains: 'abcd',
              crossOrigin: true
            });
    
            primaryTiles.on('tileload', () => {
              loadedTiles += 1;
            });
    
            primaryTiles.on('tileerror', () => {
              tileErrors += 1;
              if (loadedTiles === 0 && tileErrors >= 2 && leafletMapInstance) {
                leafletMapInstance.removeLayer(primaryTiles);
                L.tileLayer(tileSources[1], { maxZoom: 18, crossOrigin: true }).addTo(leafletMapInstance);
              }
            });
    
            primaryTiles.addTo(map);
    
            L.circle([lat, lng], {
              radius: 420000,
              color: '#c9eb3b',
              fillColor: '#c9eb3b',
              fillOpacity: 0.22,
              weight: 2
            }).addTo(map);
    
            L.circleMarker([lat, lng], {
              radius: 8,
              color: '#09090d',
              weight: 2,
              fillColor: '#c9eb3b',
              fillOpacity: 1
            }).addTo(map).bindTooltip(placeLabel, {
              permanent: true,
              direction: 'top',
              offset: [0, -6]
            });
    
            leafletMapInstance = map;
    
            const refreshSizes = () => {
              if (leafletMapInstance && idx === 13) {
                leafletMapInstance.invalidateSize({ animate: false });
                leafletMapInstance.setView([lat, lng], 4, { animate: false });
              }
            };
    
            requestAnimationFrame(refreshSizes);
            setTimeout(refreshSizes, 120);
            setTimeout(refreshSizes, 380);
            setTimeout(refreshSizes, 800);
          } catch (err) {
            renderFallbackMap(container);
          }
        }
    
        const MusicEngine = (() => {
          let ctx = null;
          let masterGain = null;
          let timerId = null;
          let step = 0;
          let audioEl = null;
    
          const trancePresets = [
            {
              name: 'Children Motif',
              audioUrls: [
                'https://archive.org/download/robert_miles-children-vinyl-1995/Children.mp3',
                'https://archive.org/download/TBECD005-MP3-192k-VBR/01.%20Trance%20Blackman%20-%20Rising%20Up.mp3'
              ],
              tempoMs: 215,
              chords: [
                [220.00, 261.63, 329.63, 392.00],
                [174.61, 220.00, 261.63, 349.23],
                [130.81, 196.00, 261.63, 329.63],
                [196.00, 246.94, 293.66, 392.00]
              ],
              bass: [110.00, 87.31, 65.41, 98.00],
              arp: [440.00, 523.25, 659.25, 783.99, 659.25, 523.25, 440.00, 392.00]
            },
            {
              name: 'Adagio Anthem',
              audioUrls: [
                'https://archive.org/download/lp_music-for-strings_samuel-barber-bla-bartk-benjamin-britten-o/02.%20Adagio%20For%20Strings%20From%20The%20String%20Quartet%20In%20B%20Minor%2C%20Op.%2011.mp3',
                'https://archive.org/download/TBECD005-MP3-192k-VBR/05.%20Trance%20Sends.mp3'
              ],
              tempoMs: 225,
              chords: [
                [174.61, 220.00, 261.63, 349.23],
                [146.83, 174.61, 220.00, 349.23],
                [130.81, 196.00, 261.63, 329.63],
                [110.00, 164.81, 220.00, 329.63]
              ],
              bass: [87.31, 73.42, 65.41, 55.00],
              arp: [349.23, 440.00, 523.25, 698.46, 523.25, 440.00, 392.00, 329.63]
            },
            {
              name: 'Silence Pluck',
              audioUrls: [
                'https://archive.org/download/TBECD005-MP3-192k-VBR/05.%20Trance%20Sends.mp3',
                'https://archive.org/download/TBECD005-MP3-192k-VBR/03.%20Trance%20Blackman%20-%20Flawless.mp3'
              ],
              tempoMs: 205,
              chords: [
                [146.83, 220.00, 261.63, 329.63],
                [116.54, 174.61, 220.00, 293.66],
                [130.81, 196.00, 246.94, 329.63],
                [164.81, 246.94, 293.66, 392.00]
              ],
              bass: [73.42, 58.27, 65.41, 82.41],
              arp: [293.66, 440.00, 523.25, 659.25, 587.33, 440.00, 349.23, 329.63]
            },
            {
              name: 'For An Angel',
              audioUrls: [
                'https://archive.org/download/TBECD005-MP3-192k-VBR/01.%20Trance%20Blackman%20-%20Rising%20Up.mp3',
                'https://archive.org/download/TBECD005-MP3-192k-VBR/09.%20Trance%20Blackman%20-%20Blue%20Sky%20%26%20Rain.mp3'
              ],
              tempoMs: 220,
              chords: [
                [196.00, 246.94, 293.66, 392.00],
                [164.81, 246.94, 293.66, 392.00],
                [146.83, 220.00, 293.66, 369.99],
                [130.81, 196.00, 246.94, 392.00]
              ],
              bass: [98.00, 82.41, 73.42, 65.41],
              arp: [392.00, 493.88, 587.33, 783.99, 739.99, 587.33, 493.88, 440.00]
            },
            {
              name: 'Sandstorm Drive',
              audioUrls: [
                'https://archive.org/download/jamendo-358944/01%20-%20Darude%20Sandstorm%20%28M%C3%A9locontrollers%20remix%29.mp3',
                'https://archive.org/download/TBECD005-MP3-192k-VBR/02.%20Trance%20Blackman%20-%20Genuine%20Article.mp3'
              ],
              tempoMs: 185,
              chords: [
                [185.00, 220.00, 277.18, 369.99],
                [146.83, 185.00, 220.00, 329.63],
                [164.81, 207.65, 246.94, 369.99],
                [123.47, 185.00, 246.94, 329.63]
              ],
              bass: [92.50, 73.42, 82.41, 61.74],
              arp: [369.99, 440.00, 554.37, 739.99, 659.25, 554.37, 440.00, 493.88]
            },
            {
              name: 'Synaesthesia',
              audioUrls: [
                'https://archive.org/download/TBECD005-MP3-192k-VBR/03.%20Trance%20Blackman%20-%20Flawless.mp3',
                'https://archive.org/download/TBECD005-MP3-192k-VBR/07.%20Trance%20Blackman%20-%20Traveler.mp3'
              ],
              tempoMs: 210,
              chords: [
                [220.00, 277.18, 329.63, 440.00],
                [185.00, 220.00, 277.18, 369.99],
                [164.81, 207.65, 246.94, 329.63],
                [146.83, 220.00, 277.18, 369.99]
              ],
              bass: [110.00, 92.50, 82.41, 73.42],
              arp: [440.00, 554.37, 659.25, 880.00, 739.99, 659.25, 554.37, 493.88]
            },
            {
              name: 'Café Del Mar',
              audioUrls: [
                'https://archive.org/download/TBECD005-MP3-192k-VBR/09.%20Trance%20Blackman%20-%20Blue%20Sky%20%26%20Rain.mp3',
                'https://archive.org/download/TBECD005-MP3-192k-VBR/11.%20Trance%20Blackman%20-%20Enchanted.mp3'
              ],
              tempoMs: 235,
              chords: [
                [164.81, 246.94, 293.66, 392.00],
                [130.81, 196.00, 246.94, 329.63],
                [146.83, 220.00, 261.63, 349.23],
                [196.00, 293.66, 349.23, 440.00]
              ],
              bass: [82.41, 65.41, 73.42, 98.00],
              arp: [329.63, 392.00, 493.88, 587.33, 659.25, 587.33, 493.88, 392.00]
            },
            {
              name: 'Universal Nation',
              audioUrls: [
                'https://archive.org/download/TBECD005-MP3-192k-VBR/07.%20Trance%20Blackman%20-%20Traveler.mp3',
                'https://archive.org/download/TBECD005-MP3-192k-VBR/08.%20Trance%20Blackman%20-%20Walking.mp3'
              ],
              tempoMs: 195,
              chords: [
                [146.83, 220.00, 293.66, 349.23],
                [130.81, 196.00, 261.63, 329.63],
                [116.54, 174.61, 233.08, 293.66],
                [110.00, 164.81, 220.00, 261.63]
              ],
              bass: [73.42, 65.41, 58.27, 55.00],
              arp: [293.66, 349.23, 440.00, 587.33, 523.25, 440.00, 349.23, 329.63]
            },
            {
              name: 'Nine PM Till Five',
              audioUrls: [
                'https://archive.org/download/NineToFive9To5/01%20Nine%20To%20Five.mp3',
                'https://archive.org/download/eurodance2000/01.%20Gouryella.mp3'
              ],
              tempoMs: 205,
              chords: [
                [130.81, 196.00, 261.63, 329.63],
                [164.81, 246.94, 329.63, 392.00],
                [146.83, 220.00, 293.66, 349.23],
                [196.00, 293.66, 392.00, 493.88]
              ],
              bass: [65.41, 82.41, 73.42, 98.00],
              arp: [261.63, 329.63, 392.00, 523.25, 659.25, 587.33, 523.25, 392.00]
            },
            {
              name: 'Gouryella Lift',
              audioUrls: [
                'https://archive.org/download/eurodance2000/01.%20Gouryella.mp3',
                'https://archive.org/download/robert_miles-children-vinyl-1995/Children.mp3'
              ],
              tempoMs: 190,
              chords: [
                [174.61, 220.00, 261.63, 349.23],
                [196.00, 246.94, 293.66, 392.00],
                [220.00, 261.63, 329.63, 440.00],
                [164.81, 207.65, 246.94, 329.63]
              ],
              bass: [87.31, 98.00, 110.00, 82.41],
              arp: [349.23, 440.00, 523.25, 698.46, 783.99, 698.46, 523.25, 440.00]
            },
            {
              name: 'Kernkraft Surge',
              audioUrls: [
                'https://archive.org/download/TBECD005-MP3-192k-VBR/02.%20Trance%20Blackman%20-%20Genuine%20Article.mp3',
                'https://archive.org/download/jamendo-358944/01%20-%20Darude%20Sandstorm%20%28M%C3%A9locontrollers%20remix%29.mp3'
              ],
              tempoMs: 185,
              chords: [
                [110.00, 164.81, 220.00, 261.63],
                [87.31, 130.81, 174.61, 220.00],
                [98.00, 146.83, 196.00, 246.94],
                [123.47, 185.00, 246.94, 293.66]
              ],
              bass: [55.00, 43.65, 49.00, 61.74],
              arp: [220.00, 261.63, 329.63, 440.00, 523.25, 440.00, 329.63, 261.63]
            },
            {
              name: 'Komodo Dream',
              audioUrls: [
                'https://archive.org/download/TBECD005-MP3-192k-VBR/11.%20Trance%20Blackman%20-%20Enchanted.mp3',
                'https://archive.org/download/TBECD005-MP3-192k-VBR/05.%20Trance%20Sends.mp3'
              ],
              tempoMs: 215,
              chords: [
                [146.83, 220.00, 293.66, 369.99],
                [130.81, 196.00, 246.94, 329.63],
                [116.54, 174.61, 220.00, 293.66],
                [164.81, 246.94, 293.66, 392.00]
              ],
              bass: [73.42, 65.41, 58.27, 82.41],
              arp: [293.66, 369.99, 440.00, 587.33, 659.25, 587.33, 440.00, 369.99]
            },
            {
              name: 'Earthbound Trance',
              audioUrls: [
                'https://archive.org/download/TBECD005-MP3-192k-VBR/08.%20Trance%20Blackman%20-%20Walking.mp3',
                'https://archive.org/download/TBECD005-MP3-192k-VBR/01.%20Trance%20Blackman%20-%20Rising%20Up.mp3'
              ],
              tempoMs: 205,
              chords: [
                [196.00, 246.94, 293.66, 392.00],
                [146.83, 220.00, 293.66, 369.99],
                [130.81, 196.00, 261.63, 329.63],
                [164.81, 246.94, 329.63, 392.00]
              ],
              bass: [98.00, 73.42, 65.41, 82.41],
              arp: [392.00, 493.88, 587.33, 783.99, 659.25, 587.33, 493.88, 392.00]
            },
            {
              name: 'Warszawa Night',
              audioUrls: [
                'https://archive.org/download/robert_miles-children-vinyl-1995/Children%20%28Guitar%20Mix%29.mp3',
                'https://archive.org/download/TBECD005-MP3-192k-VBR/09.%20Trance%20Blackman%20-%20Blue%20Sky%20%26%20Rain.mp3'
              ],
              tempoMs: 220,
              chords: [
                [220.00, 261.63, 329.63, 440.00],
                [174.61, 220.00, 261.63, 349.23],
                [130.81, 196.00, 261.63, 329.63],
                [196.00, 246.94, 293.66, 392.00]
              ],
              bass: [110.00, 87.31, 65.41, 98.00],
              arp: [440.00, 523.25, 659.25, 880.00, 783.99, 659.25, 523.25, 440.00]
            }
          ];
    
          let currentPresetIndex = 0;
          let currentUrlIndex = 0;
    
          function ensureAudioElement() {
            if (!audioEl) {
              audioEl = new Audio();
              audioEl.loop = true;
              audioEl.volume = 0.72;
              audioEl.preload = 'auto';
              audioEl.addEventListener('error', () => {
                if (!musicOn) return;
                const preset = trancePresets[currentPresetIndex % trancePresets.length];
                const urls = preset.audioUrls || [];
                if (currentUrlIndex + 1 < urls.length) {
                  currentUrlIndex += 1;
                  audioEl.src = urls[currentUrlIndex];
                  audioEl.currentTime = 0;
                  audioEl.play().catch(() => {
                    if (musicOn) restartSynthLoop();
                  });
                } else {
                  restartSynthLoop();
                }
              });
            }
            return audioEl;
          }
    
          function stopSynthLoop() {
            clearInterval(timerId);
            timerId = null;
          }
    
          function playCurrentAudioTrack() {
            if (!musicOn) return;
            const preset = trancePresets[currentPresetIndex % trancePresets.length];
            const urls = preset.audioUrls || [];
            const player = ensureAudioElement();
            stopSynthLoop();
    
            if (!urls.length) {
              restartSynthLoop();
              return;
            }
    
            const nextUrl = urls[currentUrlIndex % urls.length];
            if (player.src !== nextUrl) {
              player.src = nextUrl;
            }
            player.currentTime = 0;
            const playPromise = player.play();
            if (playPromise && typeof playPromise.catch === 'function') {
              playPromise.catch(() => {
                if (!musicOn) return;
                if (currentUrlIndex + 1 < urls.length) {
                  currentUrlIndex += 1;
                  player.src = urls[currentUrlIndex];
                  player.currentTime = 0;
                  player.play().catch(() => {
                    if (musicOn) restartSynthLoop();
                  });
                } else {
                  restartSynthLoop();
                }
              });
            }
          }
    
          function ensureContext() {
            try {
              if (!ctx) {
                const AudioCtx = window.AudioContext || window.webkitAudioContext;
                if (!AudioCtx) return null;
                ctx = new AudioCtx();
                masterGain = ctx.createGain();
                masterGain.gain.value = 0.28;
                masterGain.connect(ctx.destination);
              }
              if (ctx.state === 'suspended') {
                ctx.resume().catch(() => {});
              }
              return ctx;
            } catch (err) {
              return null;
            }
          }
    
          function playPad(chord, time, dur) {
            chord.forEach(freq => {
              const osc = ctx.createOscillator();
              const filter = ctx.createBiquadFilter();
              const gain = ctx.createGain();
              osc.type = 'sawtooth';
              osc.frequency.setValueAtTime(freq, time);
              filter.type = 'lowpass';
              filter.frequency.setValueAtTime(620, time);
              filter.frequency.exponentialRampToValueAtTime(1650, time + dur * 0.7);
              gain.gain.setValueAtTime(0.001, time);
              gain.gain.linearRampToValueAtTime(0.03, time + 0.06);
              gain.gain.exponentialRampToValueAtTime(0.0008, time + dur);
              osc.connect(filter);
              filter.connect(gain);
              gain.connect(masterGain);
              osc.start(time);
              osc.stop(time + dur + 0.04);
            });
          }
    
          function playBass(freq, time, dur) {
            const osc = ctx.createOscillator();
            const filter = ctx.createBiquadFilter();
            const gain = ctx.createGain();
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(freq, time);
            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(340, time);
            gain.gain.setValueAtTime(0.001, time);
            gain.gain.linearRampToValueAtTime(0.12, time + 0.015);
            gain.gain.exponentialRampToValueAtTime(0.001, time + dur);
            osc.connect(filter);
            filter.connect(gain);
            gain.connect(masterGain);
            osc.start(time);
            osc.stop(time + dur + 0.03);
          }
    
          function playPluck(freq, time, dur = 0.22) {
            const osc = ctx.createOscillator();
            const filter = ctx.createBiquadFilter();
            const gain = ctx.createGain();
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(freq, time);
            filter.type = 'bandpass';
            filter.frequency.setValueAtTime(freq * 2.2, time);
            filter.Q.setValueAtTime(2.2, time);
            gain.gain.setValueAtTime(0.001, time);
            gain.gain.linearRampToValueAtTime(0.055, time + 0.012);
            gain.gain.exponentialRampToValueAtTime(0.0008, time + dur);
            osc.connect(filter);
            filter.connect(gain);
            gain.connect(masterGain);
            osc.start(time);
            osc.stop(time + dur + 0.03);
          }
    
          function playPulse(time, accent) {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(accent ? 138 : 102, time);
            osc.frequency.exponentialRampToValueAtTime(40, time + 0.11);
            gain.gain.setValueAtTime(accent ? 0.115 : 0.06, time);
            gain.gain.exponentialRampToValueAtTime(0.0008, time + 0.12);
            osc.connect(gain);
            gain.connect(masterGain);
            osc.start(time);
            osc.stop(time + 0.14);
          }
    
          function tick() {
            if (!musicOn || !ctx) return;
            const preset = trancePresets[currentPresetIndex % trancePresets.length];
            const t = ctx.currentTime + 0.02;
            const bar = Math.floor(step / 8) % preset.chords.length;
            const beatInBar = step % 8;
            const stepDur = preset.tempoMs / 1000;
    
            if (beatInBar === 0) playPad(preset.chords[bar], t, stepDur * 7.6);
            if (beatInBar === 0 || beatInBar === 2 || beatInBar === 4 || beatInBar === 6) {
              playBass(preset.bass[bar] * (beatInBar === 6 ? 1.5 : 1), t, stepDur * 1.4);
            }
            if (beatInBar % 2 === 0) playPulse(t, beatInBar === 0 || beatInBar === 4);
            playPluck(preset.arp[(step + bar * 2) % preset.arp.length], t, stepDur * 0.9);
    
            step += 1;
          }
    
          function restartSynthLoop() {
            stopSynthLoop();
            if (!musicOn) return;
            ensureContext();
            const preset = trancePresets[currentPresetIndex % trancePresets.length];
            tick();
            timerId = setInterval(tick, preset.tempoMs);
          }
    
          function setSceneTrack(sceneIndex) {
            const nextPreset = sceneIndex % trancePresets.length;
            if (nextPreset !== currentPresetIndex) {
              currentPresetIndex = nextPreset;
              currentUrlIndex = 0;
              step = 0;
              syncUi();
              if (musicOn) playCurrentAudioTrack();
            }
          }
    
          function start() {
            musicOn = true;
            syncUi();
            playCurrentAudioTrack();
          }
    
          function stop() {
            musicOn = false;
            stopSynthLoop();
            if (audioEl) {
              audioEl.pause();
            }
            syncUi();
          }
    
          function toggle() {
            if (musicOn) stop();
            else start();
          }
    
          function cue(notes, forceSound = false) {
            if (!musicOn && !forceSound) return;
            const c = ensureContext();
            if (!c) return;
            if (c.state === 'suspended') c.resume().catch(() => {});
            const list = Array.isArray(notes) ? notes : [notes];
            const base = c.currentTime + 0.01;
            list.forEach((f, i) => playPluck(f, base + i * 0.065, 0.22));
          }
    
          function syncUi() {
            const btn = document.getElementById('sound');
            if (!btn) return;
            const preset = trancePresets[currentPresetIndex % trancePresets.length];
            btn.classList.toggle('playing', musicOn);
            btn.textContent = musicOn ? `♫ ${preset.name}` : '♫';
          }
    
          return { start, stop, toggle, cue, setSceneTrack };
        })();
    
        function countUp() {
          clearInterval(counterTimer);
          const el = document.getElementById('counter');
          if (!el) return;
          const target = d.scans;
          let cur = 0;
          const inc = Math.max(1, Math.ceil(target / 28));
          counterTimer = setInterval(() => {
            cur = Math.min(target, cur + inc);
            el.textContent = cur.toLocaleString('pl-PL');
            if (cur >= target) clearInterval(counterTimer);
          }, 28);
        }
    
        function countDown() {
          clearInterval(countdownTimer);
          const el = document.getElementById('countdown');
          if (!el) return;
          let n = 3;
          el.textContent = String(n);
          countdownTimer = setInterval(() => {
            n -= 1;
            if (n <= 0) {
              el.textContent = '0';
              clearInterval(countdownTimer);
            } else {
              el.textContent = String(n);
            }
          }, 750);
        }
    
        const scenes = [
          () => `
            <div class="eyebrow ent anim-wipe-clip" style="--d:40ms">DIABETES WRAPPED · 2026 · ${(d.sourceLabel || 'DANE').toUpperCase()}</div>
            <div class="huge lime ent anim-drop-elastic" style="--d:180ms">ZAPNIJ<br>PASY.</div>
            <p class="copy ent anim-rise-blur" style="--d:300ms">Czas na cukrzycowy Wrapped (${d.sourceLabel || 'Dane demo'}). Przewiń lub przesuń, aby wejść w historię.</p>
          `,
          () => `
            <div class="eyebrow ent anim-wipe-clip" style="--d:40ms">KAŻDA HISTORIA MA SWÓJ POCZĄTEK</div>
            <div class="huge ent anim-skew-slam" style="--d:130ms">ZACZNIJMY<br><span class="violet">OD POCZĄTKU.</span></div>
            <p class="copy ent anim-rise-blur" style="--d:240ms">Cofnijmy się do pierwszego zapisu, który zostawił Twój sensor.</p>
            <div class="pill ent anim-pop-spring" style="--d:350ms">OD ${d.start}</div>
          `,
          () => `
            <div class="eyebrow ent anim-wipe-clip" style="--d:40ms">TWOJE DANE W TYM ZESTAWIENIU</div>
            <div class="huge aqua ent anim-drop-elastic" style="--d:130ms">BYŁO<br>SKANOWANE<br>W TYM ROKU.</div>
            <p class="copy ent anim-rise-blur" style="--d:250ms">A dokładniej — utrwalone w Twoim zbiorze pomiarów.</p>
            <div class="number accent ent anim-zoom-punch" style="--d:350ms">${d.scans.toLocaleString('pl-PL')}</div>
            <div class="pill ent anim-flip-x" style="--d:460ms">ODCZYTÓW GLIKEMII</div>
          `,
          () => `
            <div class="eyebrow ent anim-wipe-clip" style="--d:40ms">NIEŹLE!</div>
            <div class="number ent anim-zoom-punch" id="counter" style="--d:120ms">0</div>
            <div class="huge ent anim-skew-slam" style="--d:230ms; font-size:clamp(28px,7.5vw,52px)">SKANÓW<br>SENSORA.</div>
            <p class="copy ent anim-rise-blur" style="--d:340ms">Każdy odczyt to kolejny punkt na osi czasu Twoich danych.</p>
            <div class="pill ent anim-float-arrive" style="--d:440ms">${d.days} DNI DANYCH</div>
          `,
          () => `
            <div class="eyebrow ent anim-wipe-clip" style="--d:40ms">MAŁE PYTANIE</div>
            <div class="huge ent anim-drop-elastic" style="--d:120ms">WIESZ, ILE<br>MASZ NA<br><span class="lime">LICZNIKU?</span></div>
            <p class="copy ent anim-rise-blur" style="--d:240ms">Przez ten czas dane obejmowały łącznie</p>
            <div class="number accent ent anim-flip-y" style="--d:340ms">${d.hours}</div>
            <div class="huge ent anim-zoom-punch" style="--d:450ms; font-size:32px">GODZIN.</div>
            <p class="small ent anim-tick-snap" style="--d:540ms">Podsumowanie oparte na ${d.days} dniach w aktywnym zbiorze.</p>
          `,
          () => `
            <div class="eyebrow ent anim-wipe-clip" style="--d:40ms">TWOJE NAJLEPSZE MIESIĄCE</div>
            <div class="huge ent anim-drop-elastic" style="--d:120ms">TRZY AKTY<br><span class="violet">TWOJEGO ROKU.</span></div>
            <div class="list-box">
              ${d.topMonths.map((m, i) => {
                const rowAnims = ['anim-skew-slam', 'anim-flip-x', 'anim-pop-spring'];
                return `
                <button class="row-card month-item ent ${rowAnims[i % rowAnims.length]} ${i === 0 ? 'selected' : ''}" type="button" data-month="${m[0]}" style="--d:${220 + i * 110}ms">
                  <span class="rank">${i + 1}</span>
                  <div style="flex:1">
                    <strong>${m[0]}</strong>
                    <small>${m[1]}</small>
                    <div class="bar-wrap"><div class="bar-fill" style="width:${m[2]}%"></div></div>
                  </div>
                  <span>♫</span>
                </button>
              `;
              }).join('')}
            </div>
            <p class="small ent anim-tick-snap" id="monthNote" style="--d:560ms">Dotknij miesiąca, aby wybrać jego rozdział.</p>
          `,
          () => `
            <div class="eyebrow ent anim-wipe-clip" style="--d:40ms">TY + SENSOR</div>
            <div class="huge ent anim-skew-slam" style="--d:120ms">MIĘDZY WAMI<br>BYŁA <span class="pink">CHEMIA.</span></div>
            <div class="vial ent anim-unfold-3d" style="--d:220ms">
              <div class="vial-heart">♡</div>
              <div class="vial-liquid"></div>
            </div>
            <p class="copy ent anim-rise-blur" style="--d:340ms">Wybrane automatycznie na podstawie Twoich danych:</p>
            <div class="huge pink ent anim-zoom-punch" id="relationBadge" style="--d:440ms">${d.status}</div>
            <p class="small ent anim-tick-snap" id="relationNote" style="--d:560ms">${d.relationReason || computeSensorRelation(d).reason}</p>
          `,
          () => `
            <div class="eyebrow ent anim-wipe-clip" style="--d:40ms">TWÓJ MUZYCZNY STATUS</div>
            <div class="huge lime ent anim-drop-elastic" style="--d:140ms">${d.tir >= 70 ? 'RÓWNOWAGA W RUCHU' : 'WŁASNY RYTM'}</div>
            <p class="copy ent anim-rise-blur" style="--d:260ms">Twój status w zbiorze: <b>${d.tir >= 70 ? 'SPOKOJNY FALSTART' : 'SZUKANIE SWOJEGO RYTMU'}</b>.</p>
            <p class="small ent anim-tick-snap" style="--d:380ms">Opis statystyczny, nie diagnoza ani ocena. TIR w zestawie: ${d.tir}%.</p>
          `,
          () => `
            <div class="eyebrow ent anim-wipe-clip" style="--d:40ms">POJAWIŁO SIĘ KILKU TOWARZYSZY</div>
            <div class="huge ent anim-skew-slam" style="--d:120ms">ALE JEDEN<br><span class="aqua">SIĘ WYRÓŻNIŁ.</span></div>
            <div class="cards-row">
              <button class="mini-tile ent anim-flip-y" type="button" data-tile="DZIEŃ" style="--d:220ms"><b>01 · RYTM</b><span>DZIEŃ</span></button>
              <button class="mini-tile picked ent anim-drop-elastic" type="button" data-tile="TIR" style="--d:330ms"><b>02 · WZÓR</b><span>TIR</span></button>
              <button class="mini-tile ent anim-zoom-punch" type="button" data-tile="NOC" style="--d:440ms"><b>03 · CZAS</b><span>NOC</span></button>
            </div>
            <p class="copy ent anim-rise-blur" id="tileNote" style="--d:540ms">Wybrany motyw: TIR. Czas zacząć odliczanie.</p>
            <div class="number accent ent anim-pop-spring" id="countdown" style="--d:640ms">3</div>
          `,
          () => {
            const palette = ['#ff628d', '#7f5cff', '#6ce8df', '#c9eb3b', '#ff9f43', '#a66cff', '#38d9a9', '#f783ac', '#748ffc', '#ffd43b', '#63e6be', '#da77f2'];
            const cells = [
              { label: '70', sub: 'MIN' },
              { label: d.tbr + '%', sub: 'TBR' },
              { label: d.tar + '%', sub: 'TAR' },
              { label: '180', sub: 'MAX' },
              { label: d.mean + '', sub: 'AVG' },
              { label: d.days + 'd', sub: 'DAYS' },
              { label: d.tir + '%', sub: 'TIR', isTir: true },
              { label: d.cv + '%', sub: 'CV' },
              { label: d.gmi + '', sub: 'GMI' },
              { label: d.hours + 'h', sub: 'TIME' },
              { label: (100 - d.tir) + '%', sub: 'OUT' },
              { label: d.scans + '', sub: 'READS' }
            ];
            return `
              <div class="eyebrow ent anim-wipe-clip" style="--d:40ms">PRZESTRZEŃ GLIKEMII 3D</div>
              <div class="huge ent anim-drop-elastic" style="--d:110ms; font-size:clamp(26px,6.8vw,46px)">NAMIERZAMY<br><span class="lime">TWÓJ TIR.</span></div>
              <div class="tir-3d-stage ent anim-unfold-3d" style="--d:200ms">
                <div class="tir-camera ${tirLocked ? 'locked' : ''}" id="tirCamera">
                  ${cells.map((c, i) => `
                    <div class="tir-tile ${c.isTir ? 'is-tir' : ''}" style="background:${palette[i % palette.length]}; --td:${i * 110}ms">
                      <b>${c.label}</b>
                      <span>${c.sub}</span>
                    </div>
                  `).join('')}
                </div>
              </div>
              <p class="copy ent anim-rise-blur" id="tirStatusText" style="--d:340ms">${tirLocked ? `Kamera namierzyła właściwy TIR: ${d.tir}% w zakresie 70–180 mg/dL.` : 'Kwadraty pulsują w 3D — kamera przesuwa się na właściwy TIR…'}</p>
            `;
          },
          () => `
            <div class="eyebrow ent anim-wipe-clip" style="--d:40ms">TWÓJ ŚREDNI WYNIK I RYTM</div>
            <div class="huge ent anim-skew-slam" style="--d:120ms">TWÓJ RYTM<br><span class="violet">W LICZBACH.</span></div>
            <div class="list-box">
              <div class="row-card ent anim-drop-elastic" style="--d:220ms"><span class="rank">☼</span><div style="flex:1"><strong>ŚREDNIA GLIKEMIA</strong><small>${d.mean} mg/dL · TBR ${d.tbr}% · TAR ${d.tar}%</small></div></div>
              <div class="row-card ent anim-flip-x" style="--d:330ms"><span class="rank">◒</span><div style="flex:1"><strong>W ZAKRESIE</strong><small>${d.tir}% czasu · 70–180 mg/dL</small></div></div>
              <div class="row-card ent anim-skew-slam" style="--d:440ms"><span class="rank">↗</span><div style="flex:1"><strong>ZMIENNOŚĆ CV</strong><small>${d.cv}%</small></div></div>
              <div class="row-card ent anim-float-arrive" style="--d:550ms"><span class="rank">◷</span><div style="flex:1"><strong>GMI</strong><small>${d.gmi}% · wskaźnik szacunkowy</small></div></div>
            </div>
            <p class="small ent anim-tick-snap" style="--d:660ms">Źródło: ${d.sourceLabel || 'Dane demo'}. Statystyki na podstawie wczytanych pomiarów, nie porada medyczna.</p>
          `,
          () => {
            if (!packOpened) {
              return `
                <div class="eyebrow">KARTA KOLEKCJONERSKA · DOTKNIJ, ABY OTWORZYĆ</div>
                <div class="foil-pack-wrap ${packRipping ? 'ripped' : ''}" id="foilPack" role="button" tabindex="0">
                  <div class="foil-tear-strip"></div>
                  <div class="foil-pouch">
                    <div class="foil-main-col">
                      <h2 class="foil-title">Twój top<br>wskaźnik<br>cukrowy</h2>
                      <div class="foil-footer-meta">
                        <span>RANKING KART<br>KOLEKCJONERSKICH</span>
                        <span>NR 1–3</span>
                      </div>
                    </div>
                    <div class="foil-spine">
                      <span>≈ 2026 WRAPPED</span>
                    </div>
                  </div>
                </div>
                <button class="cta" id="openPackBtn" type="button">OTWÓRZ KARTĘ</button>
                <p class="small">Dotknij saszetki lub przycisku, aby otworzyć talie kart.</p>
              `;
            }
    
            const cards = [
              {
                rank: 'Nr 3',
                title: 'ŚREDNIA GLIKEMIA',
                stat: `${d.mean} mg/dL`,
                sub: `Zmienność CV: ${d.cv}%`,
                isTop: false
              },
              {
                rank: 'Nr 2',
                title: 'CZAS W ZAKRESIE',
                stat: `${d.tir}%`,
                sub: 'Zakres docelowy 70–180 mg/dL',
                isTop: false
              },
              {
                rank: 'Nr 1',
                title: 'NAJWAŻNIEJSZY WYNIK',
                stat: `${d.tir}% TIR`,
                sub: 'Dotknij, aby obrócić kartę Nr 1',
                isTop: true
              }
            ];
    
            const visible = cards.slice(deckIndex);
    
            return `
              <div class="eyebrow">TALIE KART · PRZESUŃ W PRAWO, ABY ODRZUCIĆ</div>
              <div class="deck-stage" id="deckStage">
                ${visible.map((c, idxInStack) => {
                  const stackCls = idxInStack === 0 ? 'top-card' : (idxInStack === 1 ? 'behind-1' : 'behind-2');
                  const flipCls = (c.isTop && deckFlipped) ? 'flipped' : '';
                  return `
                    <div class="deck-card ${stackCls} ${flipCls}" data-top="${c.isTop ? '1' : '0'}" style="z-index:${20 - idxInStack}">
                      <div class="deck-face-front">
                        <div style="display:flex; justify-content:space-between; align-items:center">
                          <span class="deck-rank-badge">${c.rank}</span>
                          <span class="eyebrow">2026 WRAPPED</span>
                        </div>
                        <div>
                          <div class="eyebrow">${c.title}</div>
                          <div class="deck-big-stat">${c.stat}</div>
                          <p class="small" style="margin:0; text-align:left">${c.sub}</p>
                        </div>
                        <div class="small" style="margin:0; text-align:left; color:var(--lime)">
                          ${c.isTop ? 'Dotknij, aby obrócić kartę · Przesuń w prawo dalej' : 'Przesuń w prawo, aby przejść dalej →'}
                        </div>
                      </div>
                      <div class="deck-face-back">
                        <div class="eyebrow" style="color:var(--aqua)">NAJWAŻNIEJSZA DANA ROKU</div>
                        <div class="huge lime" style="margin:12px 0">${d.tir}%</div>
                        <p class="copy" style="font-size:15px">TIME IN RANGE (70–180 mg/dL)</p>
                        <p class="small">Średnia: ${d.mean} mg/dL · GMI: ${d.gmi}%</p>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
              <p class="small" id="deckHint">
                ${deckIndex === cards.length - 1 ? 'Karta Nr 1: dotknij, aby obrócić lub przesuń w prawo.' : `Karta ${deckIndex + 1} z ${cards.length} — przesuń w prawo.`}
              </p>
            `;
          },
          () => `
            <div class="ent anim-pop-spring" style="--d:90ms">
              ${twinHeadphonesEmblemHtml()}
            </div>
            <div class="globe-3d-box ent anim-orbit-in" id="twinGlobe3d" aria-label="Interaktywny globus 3D" style="--d:190ms"></div>
            <div class="huge lime ent anim-drop-elastic" style="--d:290ms; margin-top:16px">MASZ<br>BLIŹNIAKA.</div>
            <p class="small ent anim-rise-blur" style="--d:390ms">Przewiń lub przesuń, aby zobaczyć profil swojego bliźniaka.</p>
          `,
          () => `
            <div class="ent anim-pop-spring" style="--d:80ms">
              ${twinHeadphonesEmblemHtml()}
            </div>
            <div class="twin-lead ent anim-wipe-clip" style="--d:170ms">Twój cukrzycowy bliźniak to <span class="aqua">${d.twinPerson || 'Marta „Mandaryna” Wiśniewska'}</span> w pobliżu...</div>
            <div class="twin-place ent anim-zoom-punch" style="--d:250ms">${d.city}</div>
            <p class="small ent anim-rise-blur" style="--d:300ms; margin-top:-12px; margin-bottom:14px">${d.twinNote || ''}</p>
            <div class="twin-stats-grid">
              <div class="twin-stat-cell ent anim-skew-slam" style="--d:330ms">
                <span class="twin-stat-label">Wiek</span>
                <span class="twin-stat-val">${d.age}</span>
              </div>
              <div class="twin-stat-cell ent anim-flip-y" style="--d:390ms">
                <span class="twin-stat-label">Znak zodiaku</span>
                <span class="twin-stat-val">${d.zodiac}</span>
              </div>
              <div class="twin-stat-cell ent anim-flip-x" style="--d:450ms">
                <span class="twin-stat-label">Typowa pora odczytów</span>
                <span class="twin-stat-val">${d.bestTime}</span>
              </div>
              <div class="twin-stat-cell ent anim-float-arrive" style="--d:510ms">
                <span class="twin-stat-label">${d.joinedLabel}</span>
                <span class="twin-stat-val">${d.joinedValue}</span>
              </div>
            </div>
            <div class="ent anim-unfold-3d" style="--d:560ms">
              ${crispWorldMapHtml()}
            </div>
            <p class="small ent anim-rise-blur" style="--d:640ms">Przewiń dalej, aby pobrać karty do udostępnienia w social media.</p>
          `,
          () => `
            <div class="eyebrow ent anim-wipe-clip" style="--d:40ms">FINAŁ · 2026 WRAPPED</div>
            <div class="huge aqua ent anim-drop-elastic" style="--d:120ms; font-size:clamp(28px,7.4vw,48px); margin:12px 0">UDOSTĘPNIJ<br>W SOCIAL MEDIA.</div>
            <p class="copy ent anim-rise-blur" style="--d:220ms">Wybierz gotową kartę i pobierz grafikę PNG na Story lub post:</p>
            <div class="share-cards-grid ent anim-pop-spring" style="--d:320ms">
              <div class="share-story-card">
                <div>
                  <div class="share-card-tag">INSTAGRAM / TIKTOK · 9:16</div>
                  <div class="share-card-title lime">${d.tir}% TIR · ${d.mean} mg/dL</div>
                  <div class="share-card-sub">Status: ${d.status} · ${d.scans.toLocaleString('pl-PL')} odczytów</div>
                </div>
                <button class="share-card-btn" type="button" data-share-preset="story">POBIERZ</button>
              </div>
              <div class="share-story-card">
                <div>
                  <div class="share-card-tag">CUKRZYCOWY BLIŹNIAK · 4:5</div>
                  <div class="share-card-title aqua">${d.twinPerson || 'Marta „Mandaryna” Wiśniewska'}</div>
                  <div class="share-card-sub">${d.city} · Znak: ${d.zodiac}</div>
                </div>
                <button class="share-card-btn" type="button" data-share-preset="twin">POBIERZ</button>
              </div>
              <div class="share-story-card">
                <div>
                  <div class="share-card-tag">KWADRAT PODSUMOWANIA · 1:1</div>
                  <div class="share-card-title violet">CV ${d.cv}% · GMI ${d.gmi}%</div>
                  <div class="share-card-sub">${d.days} dni danych · ${d.sourceLabel || 'Dane demo'}</div>
                </div>
                <button class="share-card-btn" type="button" data-share-preset="square">POBIERZ</button>
              </div>
            </div>
            <button class="pill ent anim-tick-snap" type="button" onclick="scrollToScene(0, true)" style="--d:440ms">↺ ZACZNIJ OD POCZĄTKU</button>
          `
        ];
    
        function startTirAutoFocus() {
          clearTimeout(tirTimer);
          tirLocked = false;
          tirTimer = setTimeout(() => {
            if (idx !== 9) return;
            tirLocked = true;
            const cam = document.getElementById('tirCamera');
            const txt = document.getElementById('tirStatusText');
            if (cam) cam.classList.add('locked');
            if (txt) txt.textContent = `Kamera namierzyła właściwy TIR: ${d.tir}% w zakresie 70–180 mg/dL.`;
            MusicEngine.cue([523.25, 659.25, 783.99, 1046.5]);
          }, 950);
        }
    
        function openFoilPackNow(e) {
          if (e) {
            e.stopPropagation();
            if (typeof e.stopImmediatePropagation === 'function') e.stopImmediatePropagation();
          }
          if (packOpened) return;
          packOpened = true;
          packRipping = false;
          deckIndex = 0;
          deckFlipped = false;
          scrollLockUntil = Date.now() + 500;
          packOpenCooldownUntil = Date.now() + 500;
          MusicEngine.cue([440, 587.33, 783.99], true);
          if (idx === 11) render();
        }
    
        function attachSceneListeners() {
          document.querySelectorAll('.month-item').forEach(btn => {
            btn.addEventListener('click', e => {
              e.stopPropagation();
              document.querySelectorAll('.month-item').forEach(x => x.classList.remove('selected'));
              btn.classList.add('selected');
              const name = btn.dataset.month || '';
              const note = document.getElementById('monthNote');
              if (note) note.textContent = `${name}: wybrany rozdział Twojej historii. Każdy miesiąc ma własny klimat.`;
              MusicEngine.cue([349.23, 440, 523.25]);
            });
          });
    
          document.querySelectorAll('.mini-tile').forEach(btn => {
            btn.addEventListener('click', e => {
              e.stopPropagation();
              document.querySelectorAll('.mini-tile').forEach(x => x.classList.remove('picked'));
              btn.classList.add('picked');
              const label = btn.dataset.tile || '';
              const note = document.getElementById('tileNote');
              if (note) note.textContent = `Wybrany motyw: ${label}. Czas zacząć odliczanie.`;
              MusicEngine.cue([440, 587.33]);
            });
          });
    
          document.querySelectorAll('[data-share-preset]').forEach(btn => {
            btn.addEventListener('click', e => {
              e.stopPropagation();
              const preset = btn.dataset.sharePreset || 'story';
              MusicEngine.cue([523.25, 659.25, 783.99], true);
              exportSocialCard(preset);
            });
          });
    
          const foilPack = document.getElementById('foilPack');
          const openPackBtn = document.getElementById('openPackBtn');
          [foilPack, openPackBtn].filter(Boolean).forEach(el => {
            el.addEventListener('pointerdown', e => {
              e.stopPropagation();
              if (typeof e.stopImmediatePropagation === 'function') e.stopImmediatePropagation();
            });
            el.addEventListener('click', openFoilPackNow);
            el.addEventListener('touchend', openFoilPackNow, { passive: true });
          });
    
          if (foilPack) {
            let packStartX = 0;
            let packStartY = 0;
            let packDragging = false;
    
            const beginPackDrag = (x, y) => {
              packStartX = x;
              packStartY = y;
              packDragging = true;
              foilPack.style.transition = 'none';
            };
    
            const movePackDrag = (x, y) => {
              if (!packDragging) return;
              const dx = x - packStartX;
              const dy = y - packStartY;
              foilPack.style.transform = `translate3d(${dx * 0.45}px, ${dy * 0.35}px, 0) rotate(${dx * 0.03}deg)`;
              if (Math.hypot(dx, dy) > 28) {
                packDragging = false;
                foilPack.style.transition = '';
                foilPack.style.transform = '';
                openFoilPackNow();
              }
            };
    
            const endPackDrag = () => {
              if (!packDragging) return;
              packDragging = false;
              foilPack.style.transition = '';
              foilPack.style.transform = '';
            };
    
            foilPack.addEventListener('touchstart', e => {
              e.stopPropagation();
              if (typeof e.stopImmediatePropagation === 'function') e.stopImmediatePropagation();
              if (e.touches && e.touches.length) {
                beginPackDrag(e.touches[0].clientX, e.touches[0].clientY);
              }
            }, { passive: true });
    
            foilPack.addEventListener('touchmove', e => {
              if (!packDragging || !e.touches || !e.touches.length) return;
              e.stopPropagation();
              movePackDrag(e.touches[0].clientX, e.touches[0].clientY);
            }, { passive: true });
    
            foilPack.addEventListener('touchend', e => {
              e.stopPropagation();
              endPackDrag();
            }, { passive: true });
    
            foilPack.addEventListener('mousedown', e => {
              e.stopPropagation();
              if (typeof e.stopImmediatePropagation === 'function') e.stopImmediatePropagation();
              beginPackDrag(e.clientX, e.clientY);
              const onMouseMove = moveEvt => movePackDrag(moveEvt.clientX, moveEvt.clientY);
              const onMouseUp = () => {
                window.removeEventListener('mousemove', onMouseMove);
                window.removeEventListener('mouseup', onMouseUp);
                endPackDrag();
              };
              window.addEventListener('mousemove', onMouseMove);
              window.addEventListener('mouseup', onMouseUp);
            });
          }
        }
    
        function render() {
          const story = document.getElementById('story');
          if (!story) return;
    
          story.innerHTML = scenes.map((fn, i) => `
            <section class="scene ${i === idx ? 'active' : ''}" data-index="${i}">
              <div class="scene-bg scene-bg-${i}" aria-hidden="true"></div>
              <div class="content">${fn()}</div>
            </section>
          `).join('');
    
          attachSceneListeners();
          activateSceneEffects(idx);
          scrollToScene(idx, false);
        }
    
        function activateSceneEffects(targetIdx) {
          document.querySelectorAll('#story .scene').forEach((sec, i) => {
            sec.classList.toggle('active', i === targetIdx);
          });
    
          MusicEngine.setSceneTrack(targetIdx);
    
          clearTimeout(tirTimer);
          if (globeAnimFrame) {
            cancelAnimationFrame(globeAnimFrame);
            globeAnimFrame = null;
          }
    
          if (targetIdx === 3) countUp();
          if (targetIdx === 8) countDown();
          if (targetIdx === 9) startTirAutoFocus();
          if (targetIdx === 12) mountTwinGlobe3D();
          if (targetIdx === 13) mountTwinLeafletMap();
        }
    
        function scrollToScene(targetIdx, smooth = true) {
          const story = document.getElementById('story');
          if (!story) return;
          const clamped = Math.max(0, Math.min(scenes.length - 1, targetIdx));
          idx = clamped;
          activateSceneEffects(idx);
          story.scrollTo({
            top: clamped * story.clientHeight,
            behavior: smooth ? 'smooth' : 'auto'
          });
        }
    
        function goNext() {
          const now = Date.now();
          if (now < scrollLockUntil || now < packOpenCooldownUntil) return;
          scrollLockUntil = now + 320;
          if (idx < scenes.length - 1) {
            scrollToScene(idx + 1, true);
          }
        }
    
        function goPrev() {
          const now = Date.now();
          if (now < scrollLockUntil || now < packOpenCooldownUntil) return;
          scrollLockUntil = now + 320;
          if (idx > 0) {
            scrollToScene(idx - 1, true);
          }
        }
    
        let toastTimer = null;
        function showSaveToast(message) {
          const toast = document.getElementById('saveToast');
          if (!toast) return;
          toast.textContent = message;
          toast.classList.add('show');
          clearTimeout(toastTimer);
          toastTimer = setTimeout(() => {
            toast.classList.remove('show');
          }, 2600);
        }
    
        function exportSocialCard(preset = 'story') {
          try {
            const canvas = document.createElement('canvas');
            if (preset === 'square') {
              canvas.width = 1080;
              canvas.height = 1080;
            } else if (preset === 'twin') {
              canvas.width = 1080;
              canvas.height = 1350;
            } else {
              canvas.width = 1080;
              canvas.height = 1920;
            }
            const ctx = canvas.getContext('2d');
            const w = canvas.width;
            const h = canvas.height;
            const cy = h * 0.5;
    
            const bgGrad = ctx.createLinearGradient(0, 0, w, h);
            bgGrad.addColorStop(0, '#0a0912');
            bgGrad.addColorStop(0.5, '#06070c');
            bgGrad.addColorStop(1, '#110c1f');
            ctx.fillStyle = bgGrad;
            ctx.fillRect(0, 0, w, h);
    
            const glow = ctx.createRadialGradient(w * 0.5, cy, 40, w * 0.5, cy, w * 0.5);
            glow.addColorStop(0, preset === 'twin' ? 'rgba(108, 232, 223, 0.25)' : 'rgba(201, 235, 59, 0.26)');
            glow.addColorStop(0.55, 'rgba(127, 92, 255, 0.18)');
            glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
            ctx.fillStyle = glow;
            ctx.fillRect(0, 0, w, h);
    
            ctx.fillStyle = 'rgba(242, 239, 233, 0.68)';
            ctx.font = '700 24px "DM Mono", monospace';
            ctx.textAlign = 'center';
            ctx.fillText(`DIABETES WRAPPED · ${preset.toUpperCase()}`, w * 0.5, h * 0.14);
    
            if (preset === 'twin') {
              ctx.fillStyle = '#6ce8df';
              ctx.font = '800 84px "Unbounded", sans-serif';
              ctx.fillText(d.twinPerson || 'Marta „Mandaryna” Wiśniewska', w * 0.5, cy - 70);
    
              ctx.fillStyle = '#c9eb3b';
              ctx.font = '800 54px "Unbounded", sans-serif';
              ctx.fillText(d.city, w * 0.5, cy + 25);
    
              ctx.fillStyle = '#f2efe9';
              ctx.font = '700 36px "Space Grotesk", sans-serif';
              ctx.fillText(`Wiek: ${d.age} · Znak: ${d.zodiac} · TIR ${d.tir}%`, w * 0.5, cy + 125);
            } else {
              ctx.fillStyle = '#c9eb3b';
              ctx.font = '800 132px "Unbounded", sans-serif';
              ctx.fillText(`${d.tir}% TIR`, w * 0.5, cy - 50);
    
              ctx.fillStyle = '#f2efe9';
              ctx.font = '700 44px "Space Grotesk", sans-serif';
              ctx.fillText(`Średnia: ${d.mean} mg/dL · CV: ${d.cv}%`, w * 0.5, cy + 75);
              ctx.fillText(`Odczyty: ${d.scans.toLocaleString('pl-PL')} · GMI: ${d.gmi}%`, w * 0.5, cy + 145);
            }
    
            ctx.fillStyle = 'rgba(242, 239, 233, 0.6)';
            ctx.font = '600 22px "DM Mono", monospace';
            ctx.fillText(`ŹRÓDŁO: ${(d.sourceLabel || 'DANE').toUpperCase()} · ${d.status}`, w * 0.5, h * 0.9);
    
            const link = document.createElement('a');
            link.download = `diabetes-wrapped-${preset}.png`;
            link.href = canvas.toDataURL('image/png');
            link.click();
            showSaveToast(`Zapisano kartę (${preset.toUpperCase()}) pod social media`);
          } catch (err) {
            showSaveToast('Nie udało się wygenerować grafiki');
          }
        }
    
        document.getElementById('sound').addEventListener('click', e => {
          e.stopPropagation();
          MusicEngine.toggle();
        });
    
        document.getElementById('saveSocial').addEventListener('click', e => {
          e.stopPropagation();
          exportSocialCard();
        });
    
        document.getElementById('closeUpload').addEventListener('click', e => {
          e.stopPropagation();
          document.getElementById('upload').classList.remove('show');
        });
    
        const storyMain = document.getElementById('story');
        let wheelStepLock = 0;
        let scrollSyncTimer = null;
        let isProgrammaticScroll = false;
    
        storyMain.addEventListener('scroll', () => {
          clearTimeout(scrollSyncTimer);
          scrollSyncTimer = setTimeout(() => {
            isProgrammaticScroll = false;
            const h = storyMain.clientHeight || 1;
            const nearest = Math.round(storyMain.scrollTop / h);
            const clamped = Math.max(0, Math.min(scenes.length - 1, nearest));
            if (clamped !== idx) {
              idx = clamped;
              activateSceneEffects(idx);
            }
          }, 90);
        }, { passive: true });
    
        const handleWheelLikeTikTok = e => {
          if (document.getElementById('upload').classList.contains('show')) return;
          if (Date.now() < packOpenCooldownUntil || Date.now() < wheelStepLock || isProgrammaticScroll) return;
          if (e.target && e.target.closest && e.target.closest('.deck-stage, .foil-pack-wrap, #twinLeafletMap, .leaflet-container')) return;
          const deltaY = e.deltaY || 0;
          if (Math.abs(deltaY) < 16) return;
          wheelStepLock = Date.now() + 420;
          isProgrammaticScroll = true;
          if (!musicOn) MusicEngine.start();
          if (deltaY > 0) goNext();
          else goPrev();
          setTimeout(() => { isProgrammaticScroll = false; }, 450);
        };
    
        storyMain.addEventListener('wheel', handleWheelLikeTikTok, { passive: true });
    
        const interactiveSelector = 'button, a, input, label, select, textarea, .row-card, .foil-pack-wrap, .deck-stage, .deck-card, .mini-tile, .pill, .num-chip, #twinLeafletMap, .leaflet-container';
        let mouseStartY = 0;
        let mouseStartScrollTop = 0;
        let mouseDragging = false;
        let prevSmoothBehavior = '';
    
        storyMain.addEventListener('mousedown', e => {
          if (e.button !== 0 || e.target.closest(interactiveSelector)) return;
          mouseStartY = e.clientY;
          mouseStartScrollTop = storyMain.scrollTop;
          mouseDragging = true;
          prevSmoothBehavior = storyMain.style.scrollBehavior;
          storyMain.style.scrollBehavior = 'auto';
        });
    
        window.addEventListener('mousemove', e => {
          if (!mouseDragging) return;
          const dy = e.clientY - mouseStartY;
          storyMain.scrollTop = mouseStartScrollTop - dy;
        });
    
        window.addEventListener('mouseup', e => {
          if (!mouseDragging) return;
          mouseDragging = false;
          storyMain.style.scrollBehavior = prevSmoothBehavior || 'smooth';
          const dy = e.clientY - mouseStartY;
          const h = storyMain.clientHeight || 1;
          if (Math.abs(dy) > 70) {
            if (!musicOn) MusicEngine.start();
            if (dy < 0) goNext();
            else goPrev();
          } else {
            const nearest = Math.round(storyMain.scrollTop / h);
            scrollToScene(nearest, true);
          }
        });
    
        document.getElementById('csvfile').addEventListener('change', async e => {
          const f = e.target.files[0];
          const msg = document.getElementById('filemsg');
          if (!f) return;
          try {
            const buf = await f.arrayBuffer();
            const bytes = new Uint8Array(buf);
            let encoding = 'utf-8';
            if (bytes.length >= 2 && bytes[0] === 0xFF && bytes[1] === 0xFE) encoding = 'utf-16le';
            else if (bytes.length >= 2 && bytes[0] === 0xFE && bytes[1] === 0xFF) encoding = 'utf-16be';
            let text = '';
            try { text = new TextDecoder(encoding).decode(buf); } catch (_) { text = await f.text(); }
            const readings = parseCsvTextToReadings(text);
            applyGlucoseSeries(readings, `CSV: ${f.name}`);
            msg.textContent = '';
            document.getElementById('upload').classList.remove('show');
          } catch (err) {
            msg.textContent = err && err.message ? err.message : 'Nie udało się odczytać pliku CSV.';
          }
        });
    
        // --- Obsługa ekranu początkowego: Nightscout URL oraz CSV sensora ---
        function parseNumericGlucose(raw) {
          if (raw === null || raw === undefined) return NaN;
          const cleaned = String(raw).replace(/[^0-9.,-]/g, '').replace(',', '.').trim();
          if (!cleaned) return NaN;
          const num = Number(cleaned);
          return Number.isFinite(num) && num > 0 ? num : NaN;
        }
    
        function applyGlucoseSeries(readings, sourceLabel) {
          if (!Array.isArray(readings) || !readings.length) {
            throw new Error('Brak poprawnych odczytów glikemii.');
          }
    
          const valid = readings
            .map(r => {
              let val = Number(r.mgdl);
              if (!Number.isFinite(val) || val <= 0) return null;
              if (r.isMmol || (val <= 35 && r.forceMmol)) {
                val = val * 18.0182;
              }
              const ts = r.ts instanceof Date && !isNaN(r.ts.getTime()) ? r.ts : null;
              return { mgdl: val, ts };
            })
            .filter(Boolean);
    
          if (!valid.length) {
            throw new Error('Nie znaleziono poprawnych wartości glikemii.');
          }
    
          valid.sort((a, b) => (a.ts && b.ts) ? a.ts - b.ts : 0);
    
          const vals = valid.map(x => x.mgdl);
          const n = vals.length;
          const mean = Math.round(vals.reduce((a, b) => a + b, 0) / n);
          const inRange = vals.filter(x => x >= 70 && x <= 180).length;
          const lowRange = vals.filter(x => x < 70).length;
          const tir = Math.round((inRange / n) * 100);
          const tbr = Math.round((lowRange / n) * 100);
          const tar = Math.max(0, 100 - tir - tbr);
          const gmi = Number((3.31 + 0.02392 * mean).toFixed(1));
          const sd = Math.sqrt(vals.reduce((acc, x) => acc + Math.pow(x - mean, 2), 0) / n);
          const cv = Number(((100 * sd) / (mean || 1)).toFixed(1));
    
          let days = Math.max(1, Math.round(n / 288));
          let startLabel = d.start;
          let joinedValue = d.joinedValue;
          const monthNames = ['STYCZEŃ', 'LUTY', 'MARZEC', 'KWIECIEŃ', 'MAJ', 'CZERWIEC', 'LIPIEC', 'SIERPIEŃ', 'WRZESIEŃ', 'PAŹDZIERNIK', 'LISTOPAD', 'GRUDZIEŃ'];
          const monthGenitive = ['Styczeń', 'Luty', 'Marzec', 'Kwiecień', 'Maj', 'Czerwiec', 'Lipiec', 'Sierpień', 'Wrzesień', 'Październik', 'Listopad', 'Grudzień'];
    
          const dated = valid.filter(x => x.ts);
          let topMonths = demo.topMonths;
          let bestTime = d.bestTime;
    
          if (dated.length >= 2) {
            const firstTs = dated[0].ts;
            const lastTs = dated[dated.length - 1].ts;
            const diffDays = Math.max(1, Math.round((lastTs - firstTs) / (1000 * 60 * 60 * 24)) + 1);
            days = Math.min(366, diffDays);
            const dd = String(firstTs.getDate()).padStart(2, '0');
            const mm = String(firstTs.getMonth() + 1).padStart(2, '0');
            const yyyy = firstTs.getFullYear();
            startLabel = `${dd}.${mm}.${yyyy}`;
            joinedValue = `${monthGenitive[firstTs.getMonth()]} ${yyyy}`;
    
            const byMonth = new Map();
            dated.forEach(item => {
              const key = `${item.ts.getFullYear()}-${String(item.ts.getMonth()).padStart(2, '0')}`;
              if (!byMonth.has(key)) {
                byMonth.set(key, {
                  mIdx: item.ts.getMonth(),
                  year: item.ts.getFullYear(),
                  total: 0,
                  tirCount: 0
                });
              }
              const bucket = byMonth.get(key);
              bucket.total += 1;
              if (item.mgdl >= 70 && item.mgdl <= 180) bucket.tirCount += 1;
            });
    
            const rankedMonths = Array.from(byMonth.values())
              .filter(b => b.total >= 5)
              .map(b => {
                const mTir = Math.round((b.tirCount / b.total) * 100);
                return {
                  name: `${monthNames[b.mIdx]} ${b.year}`,
                  desc: `${mTir}% odczytów w zakresie 70–180 mg/dL (${b.total} odczytów)`,
                  bar: Math.max(15, Math.min(100, mTir)),
                  score: mTir
                };
              })
              .sort((a, b) => b.score - a.score)
              .slice(0, 3);
    
            if (rankedMonths.length === 3) {
              topMonths = rankedMonths.map(x => [x.name, x.desc, x.bar]);
            } else if (rankedMonths.length > 0) {
              const padded = [...rankedMonths];
              while (padded.length < 3) {
                const fb = demo.topMonths[padded.length];
                padded.push({ name: fb[0], desc: fb[1], bar: fb[2] });
              }
              topMonths = padded.map(x => [x.name, x.desc, x.bar]);
            }
    
            const bucketsTime = [
              { label: 'Poranek (06–11)', total: 0, tir: 0 },
              { label: 'Popołudnie (12–17)', total: 0, tir: 0 },
              { label: 'Wczesny wieczór (18–22)', total: 0, tir: 0 },
              { label: 'Noc (23–05)', total: 0, tir: 0 }
            ];
            dated.forEach(item => {
              const h = item.ts.getHours();
              let bIdx = 0;
              if (h >= 6 && h <= 11) bIdx = 0;
              else if (h >= 12 && h <= 17) bIdx = 1;
              else if (h >= 18 && h <= 22) bIdx = 2;
              else bIdx = 3;
              bucketsTime[bIdx].total += 1;
              if (item.mgdl >= 70 && item.mgdl <= 180) bucketsTime[bIdx].tir += 1;
            });
            const bestBucket = bucketsTime
              .filter(b => b.total > 0)
              .sort((a, b) => (b.tir / b.total) - (a.tir / a.total))[0];
            if (bestBucket) {
              bestTime = bestBucket.label;
            }
          }
    
          const rel = computeSensorRelation({ tir, cv, mean });
          const twin = computeGlucoseTwin({ tir, cv, mean, days, start: startLabel, joinedValue });
    
          d = {
            ...demo,
            scans: n,
            days,
            hours: days * 24,
            mean,
            tir,
            tbr,
            tar,
            gmi,
            cv,
            topMonths,
            status: rel.status,
            relationReason: rel.reason,
            start: startLabel,
            bestTime,
            city: twin.city,
            lat: twin.lat,
            lng: twin.lng,
            age: twin.age,
            zodiac: twin.zodiac,
            twinPerson: twin.twinPerson,
            twinNote: twin.twinNote,
            joinedValue,
            sourceLabel
          };
    
          idx = 0;
          tirLocked = false;
          packOpened = false;
          packRipping = false;
          deckIndex = 0;
          deckFlipped = false;
          render();
          hideEntryGate();
          showSaveToast(`Załadowano ${n.toLocaleString('pl-PL')} odczytów (${sourceLabel})`);
        }
    
        function parseCsvTextToReadings(csvText) {
          const normalizedText = String(csvText || '')
            .replace(/^\uFEFF/, '')
            .replace(/\u0000/g, '')
            .replace(/\r\n/g, '\n')
            .replace(/\r/g, '\n');
    
          const lines = normalizedText
            .split('\n')
            .map(l => l.trim())
            .filter(line => line.length > 0 && !/^[;,|\t\s]+$/.test(line));
    
          if (lines.length < 2) {
            throw new Error('Plik CSV ma mniej niż 2 niepuste wiersze (brak nagłówka lub wierszy z danymi).');
          }
    
          const detectSep = line => {
            const semi = (line.match(/;/g) || []).length;
            const comma = (line.match(/,/g) || []).length;
            const tab = (line.match(/\t/g) || []).length;
            const pipe = (line.match(/\|/g) || []).length;
            const max = Math.max(semi, comma, tab, pipe);
            if (max === 0) return ';';
            if (semi === max) return ';';
            if (tab === max) return '\t';
            if (comma === max) return ',';
            return '|';
          };
    
          const splitLine = (line, sep) => {
            const out = [];
            let cur = '';
            let inQuotes = false;
            for (let i = 0; i < line.length; i++) {
              const ch = line[i];
              if (ch === '"') {
                if (inQuotes && line[i + 1] === '"') {
                  cur += '"';
                  i += 1;
                } else {
                  inQuotes = !inQuotes;
                }
              } else if (ch === sep && !inQuotes) {
                out.push(cur.trim());
                cur = '';
              } else {
                cur += ch;
              }
            }
            out.push(cur.trim());
            return out;
          };
    
          // Uniwersalny wykrywacz nagłówka (różne sensory: Libre, Dexcom, Guardian, Eversense, mylife itp.)
          let headerRowIndex = -1;
          let sep = detectSep(lines[0]);
          let headers = [];

          const headerRegex = /glukoz|glikem|glucose|cgm|sgv|bg\b|blood\s*gluc|sensor|historic|scan|reading|mg\/?dl|mmol|blutzucker|wert|carb|bolus|insulin/i;
          const timeHeaderRegex = /time|date|timestamp|czas|data|datum|uhrzeit|created_at|device\s*timestamp|device\s*time|event\s*time|godz|dzie[nń]|utc|local\s*time/i;
          const glucoseHeaderRegex = /(historic|scan|sensor|interstitial|blood|current)\s*glucose|glucose\s*(mg|mmol)|glucose\s*value|glucose\s*reading|glucose\s*level|^glucose$|^sgv$|^bg$|^cgm$|blutzucker|glikem|glukoza|warto[sś][cć]\s*glik|mg\/dl|mmol\/l/i;

          for (let i = 0; i < Math.min(lines.length, 80); i++) {
            const rowSep = detectSep(lines[i]);
            const cols = splitLine(lines[i], rowSep).map(c => c.replace(/^"|"$/g, '').trim());
            const lower = cols.map(c => c.toLowerCase());
            const hasGlucoseCol = lower.some(h => glucoseHeaderRegex.test(h) || /glucose|glik|gluk|sgv|blutzucker|wert/.test(h));
            const hasTimeCol = lower.some(h => timeHeaderRegex.test(h));
            if (hasGlucoseCol && (hasTimeCol || cols.length >= 2)) {
              headerRowIndex = i;
              sep = rowSep;
              headers = lower;
              break;
            }
          }

          if (headerRowIndex < 0) {
            for (let i = 0; i < Math.min(lines.length, 80); i++) {
              const rowSep = detectSep(lines[i]);
              const cols = splitLine(lines[i], rowSep).map(c => c.replace(/^"|"$/g, '').trim());
              const lower = cols.map(c => c.toLowerCase());
              if (lower.some(h => headerRegex.test(h)) && cols.length >= 2) {
                headerRowIndex = i;
                sep = rowSep;
                headers = lower;
                break;
              }
            }
          }

          let gIdx = -1;
          let tIdx = -1;

          if (headerRowIndex >= 0) {
            gIdx = headers.findIndex(h => glucoseHeaderRegex.test(h));
            if (gIdx < 0) {
              gIdx = headers.findIndex(h => /\b(sgv|glucose|glikemia|glukoza|bg|cgm|blutzucker|wert|reading|value)\b/.test(h));
            }
            if (gIdx < 0) {
              gIdx = headers.findIndex(h => /glucose|glik|gluk|sgv/.test(h));
            }
            tIdx = headers.findIndex(h => timeHeaderRegex.test(h));
          } else {
            // Fallback: szukaj wiersza z wieloma liczbami w zakresie glukozy
            for (let i = 0; i < Math.min(lines.length, 80); i++) {
              const rowSep = detectSep(lines[i]);
              const cols = splitLine(lines[i], rowSep).map(c => c.replace(/^"|"$/g, '').trim());
              if (cols.length >= 2) {
                let numCount = 0;
                let firstNumIdx = -1;
                cols.forEach((c, ci) => {
                  const n = parseNumericGlucose(c);
                  if (Number.isFinite(n) && n >= 20 && n <= 600) {
                    numCount++;
                    if (firstNumIdx < 0) firstNumIdx = ci;
                  }
                });
                if (numCount >= 2) {
                  headerRowIndex = Math.max(0, i - 1);
                  sep = rowSep;
                  const hdr = splitLine(lines[headerRowIndex] || '', sep).map(c => c.replace(/^"|"$/g, '').trim().toLowerCase());
                  headers = hdr.length >= cols.length ? hdr : cols.map((_, k) => `col${k}`);
                  gIdx = firstNumIdx;
                  tIdx = cols.findIndex((c, ci) => ci !== gIdx && /^\d{1,4}[./-]\d{1,2}[./-]\d{1,4}/.test(c));
                  if (tIdx < 0) tIdx = cols.findIndex((c, ci) => ci !== gIdx && /\d{1,2}:\d{2}/.test(c));
                  break;
                }
              }
            }
            if (headerRowIndex < 0) {
              headerRowIndex = 0;
              sep = detectSep(lines[0]);
              headers = splitLine(lines[0], sep).map(c => c.replace(/^"|"$/g, '').trim().toLowerCase());
              gIdx = headers.findIndex(h => /glucose|glik|sgv|bg|wert/.test(h));
              if (gIdx < 0) gIdx = 1;
              tIdx = headers.findIndex(h => /time|date|czas|data|timestamp/.test(h));
              if (tIdx < 0) tIdx = 0;
            }
          }

          if (gIdx < 0 || gIdx >= (headers.length || 9999)) {
            // Ostatnia próba: pierwsza kolumna liczbowa
            const rowSep = sep;
            const sampleCols = splitLine(lines[headerRowIndex + 1] || '', rowSep);
            gIdx = sampleCols.findIndex(c => {
              const n = parseNumericGlucose(c);
              return Number.isFinite(n) && n >= 20 && n <= 600;
            });
          }

          if (gIdx < 0) {
            throw new Error('Nie znaleziono kolumny glikemii. Obsługujemy typowe eksporty (Libre/Dexcom/Guardian/mylife/Nightscout CSV). Spróbuj pliku z kolumną zawierającą "glucose"/"SGV"/wartości mg/dL lub mmol/L.');
          }

          const isMmolHeader = Boolean(headers[gIdx] && /mmol/.test(headers[gIdx]));
    
          const readings = [];
          for (let i = headerRowIndex + 1; i < lines.length; i++) {
            const cols = splitLine(lines[i], sep).map(c => c.replace(/^"|"$/g, '').trim());
            if (!cols.length) continue;

            let rawVal = cols[gIdx];
            let num = parseNumericGlucose(rawVal);

            // Szersze poszukiwanie kolumny z wartością glukozy
            if (!Number.isFinite(num) || num < 20 || num > 900) {
              for (let ci = 0; ci < cols.length; ci++) {
                if (ci === tIdx) continue;
                const candidate = parseNumericGlucose(cols[ci]);
                if (Number.isFinite(candidate) && candidate >= 20 && candidate <= 600) {
                  const hName = (headers[ci] || '').toLowerCase();
                  if (/glucose|glik|sgv|bg|wert|reading|mg\/dl|mmol/.test(hName) || !headers.length || headers.some(h => /time|date/.test(h))) {
                    rawVal = cols[ci];
                    num = candidate;
                    break;
                  }
                }
              }
            }
            if (!Number.isFinite(num) || num < 20 || num > 900) continue;

            let ts = null;
            const tryParseDate = (str) => {
              if (!str || typeof str !== 'string') return null;
              const s = str.trim();
              if (!s) return null;
              // ISO or common
              let d = new Date(s);
              if (!isNaN(d.getTime()) && d.getFullYear() > 1990) return d;
              // dd.MM.yyyy HH:mm or dd/MM/yyyy
              const m1 = s.match(/^(\d{1,2})[./-](\d{1,2})[./-](\d{2,4})(?:[\sT,]+(\d{1,2}):(\d{2})(?::(\d{2}))?)?/);
              if (m1) {
                const yearNum = m1[3].length === 2 ? Number('20' + m1[3]) : Number(m1[3]);
                d = new Date(yearNum, Number(m1[2]) - 1, Number(m1[1]), Number(m1[4] || 0), Number(m1[5] || 0), Number(m1[6] || 0));
                if (!isNaN(d.getTime())) return d;
              }
              // yyyy-MM-dd
              const m2 = s.match(/^(\d{4})[./-](\d{1,2})[./-](\d{1,2})(?:[\sT,]+(\d{1,2}):(\d{2})(?::(\d{2}))?)?/);
              if (m2) {
                d = new Date(Number(m2[1]), Number(m2[2]) - 1, Number(m2[3]), Number(m2[4] || 0), Number(m2[5] || 0), Number(m2[6] || 0));
                if (!isNaN(d.getTime())) return d;
              }
              return null;
            };

            // Szukaj daty w kolumnie czasu lub w innych kolumnach
            if (tIdx >= 0 && cols[tIdx]) {
              ts = tryParseDate(cols[tIdx]);
            }
            if (!ts) {
              for (let ci = 0; ci < cols.length && !ts; ci++) {
                if (ci === gIdx) continue;
                const hName = (headers[ci] || '').toLowerCase();
                if (/time|date|timestamp|czas|data|device/.test(hName) || /\d{4}[./-]\d{1,2}[./-]\d{1,2}/.test(cols[ci]) || /\d{1,2}[./-]\d{1,2}[./-]\d{2,4}/.test(cols[ci])) {
                  ts = tryParseDate(cols[ci]);
                }
              }
            }
            if (!ts) {
              // spróbuj połączyć date + time z osobnych kolumn
              const dateCol = cols.find((c, ci) => ci !== gIdx && /\d{1,2}[./-]\d{1,2}[./-]\d{2,4}|\d{4}[./-]\d{1,2}[./-]\d{1,2}/.test(c));
              const timeCol = cols.find((c, ci) => ci !== gIdx && /^\d{1,2}:\d{2}(:\d{2})?$/.test(c));
              if (dateCol) ts = tryParseDate(timeCol ? `${dateCol} ${timeCol}` : dateCol);
            }

            const hasDecimalComma = String(rawVal || '').includes(',') && num <= 25;
            const looksMmol = isMmolHeader || (num < 22 && hasDecimalComma) || (num > 1.5 && num < 35 && !String(rawVal || '').includes('.00') && num < 40);
            const mgdl = (looksMmol && num < 50) ? num * 18.0182 : num;
            readings.push({
              mgdl,
              ts,
              isMmol: looksMmol && num < 50
            });
          }
    
          if (!readings.length) {
            throw new Error('Nie udało się odczytać żadnych wartości liczbowych glikemii z pliku mylife CSV.');
          }
    
          return readings;
        }
    
        function parsePdfTextToData(pdfText, fileName) {
          const clean = String(pdfText || '')
            .replace(/\r\n/g, '\n')
            .replace(/\r/g, '\n')
            .replace(/[ \t]+/g, ' ');
    
          if (!clean.trim()) {
            throw new Error('W pliku PDF nie znaleziono warstwy tekstowej.');
          }
    
          const extractNum = patterns => {
            for (const re of patterns) {
              const m = clean.match(re);
              if (m && m[1]) {
                const val = Number(String(m[1]).replace(',', '.').trim());
                if (Number.isFinite(val)) return val;
              }
            }
            return null;
          };
    
          const tirVal = extractNum([
            /Zakres docelowy\s*\(70[-–]180\s*mg\/dL\)\s*([0-9]+(?:[.,][0-9]+)?)\s*%?/i,
            /W zakresie docelowym(?:\s*\[\s*%\s*\])?\s*[:|]?\s*([0-9]+(?:[.,][0-9]+)?)/i
          ]);
    
          const meanVal = extractNum([
            /Średnie stężenie glukozy\s*\[mg\/dL\]\s*([0-9]+(?:[.,][0-9]+)?)/i,
            /Ø\s*Glikemia\s*\[mg\/dL\]\s*[:|]?\s*([0-9]+(?:[.,][0-9]+)?)/i
          ]);
    
          const cvVal = extractNum([
            /Zmienność stężenia glukozy\s*\[%\]\s*([0-9]+(?:[.,][0-9]+)?)/i,
            /Zmienność stężenia glukozy\s*\[%\]\s*[:|]?\s*([0-9]+(?:[.,][0-9]+)?)/i
          ]);
    
          const gmiVal = extractNum([
            /Glucose Management Indicator\s*\(GMI\)\s*\[%\]\s*([0-9]+(?:[.,][0-9]+)?)/i,
            /Wskaźnik kontrolowania stężenia glukozy\s*\[\s*%?\s*\]\s*[:|]?\s*([0-9]+(?:[.,][0-9]+)?)/i
          ]);
    
          const daysVal = extractNum([
            /Ostatnich\s+([0-9]+)\s+dni/i,
            /Liczba dni:\s*\|\s*([0-9]+)/i,
            /Liczba dni\s*[:|]?\s*([0-9]+)/i
          ]);
    
          const lowVal = extractNum([
            /Poniżej zakresu docelowego(?:\s*\[\s*%\s*\])?\s*[:|]?\s*([0-9]+(?:[.,][0-9]+)?)/i
          ]);
    
          const highVal = extractNum([
            /Powyżej zakresu docelowego(?:\s*\[\s*%\s*\])?\s*[:|]?\s*([0-9]+(?:[.,][0-9]+)?)/i
          ]);
    
          if (tirVal === null && meanVal === null && cvVal === null && gmiVal === null) {
            throw new Error('Nie udało się odczytać statystyk glikemii z pliku PDF.');
          }
    
          const days = Math.max(1, Math.min(366, Math.round(daysVal ?? 14)));
          const mean = Math.round(meanVal ?? d.mean);
          const tir = Math.round(tirVal ?? d.tir);
          const tbr = Math.round(lowVal ?? d.tbr);
          const tar = Math.max(0, Math.round(highVal ?? (100 - tir - tbr)));
          const gmi = Number((gmiVal ?? (3.31 + 0.02392 * mean)).toFixed(1));
          const cv = Number((cvVal ?? d.cv).toFixed(1));
          const scans = days * 288;
          const rel = computeSensorRelation({ tir, cv, mean });
    
          const rangeMatch = clean.match(/(\d{2}\.\d{2}\.\d{2,4})\s*-\s*(\d{2}\.\d{2}\.\d{2,4})/);
          const startLabel = rangeMatch ? rangeMatch[1] : d.start;
          const twin = computeGlucoseTwin({ tir, cv, mean, days, start: startLabel, joinedValue: startLabel });
    
          d = {
            ...demo,
            scans,
            days,
            hours: days * 24,
            mean,
            tir,
            tbr,
            tar,
            gmi,
            cv,
            status: rel.status,
            relationReason: rel.reason,
            start: startLabel,
            city: twin.city,
            lat: twin.lat,
            lng: twin.lng,
            age: twin.age,
            zodiac: twin.zodiac,
            twinPerson: twin.twinPerson,
            twinNote: twin.twinNote,
            joinedValue: twin.joinedValue,
            sourceLabel: `PDF: ${fileName}`
          };
    
          idx = 0;
          tirLocked = false;
          packOpened = false;
          packRipping = false;
          deckIndex = 0;
          deckFlipped = false;
          render();
          hideEntryGate();
          showSaveToast(`Wczytano raport PDF (${fileName})`);
        }
    
        async function extractPdfText(arrayBuffer) {
          const rawBytes = new Uint8Array(arrayBuffer);
          const latin1 = new TextDecoder('latin1').decode(rawBytes);
    
          if (!window.pdfjsLib) {
            await new Promise((resolve, reject) => {
              const s = document.createElement('script');
              s.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
              s.onload = resolve;
              s.onerror = reject;
              document.head.appendChild(s);
            });
          }
    
          if (window.pdfjsLib) {
            window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
            const doc = await window.pdfjsLib.getDocument({ data: arrayBuffer }).promise;
            const pagesText = [];
            for (let p = 1; p <= doc.numPages; p++) {
              const page = await doc.getPage(p);
              const content = await page.getTextContent();
              const line = content.items.map(it => it.str).join(' ');
              pagesText.push(line);
            }
            const combined = pagesText.join('\n');
            if (combined.trim()) return combined;
          }
    
          const chunks = [];
          const textMatches = latin1.match(/\((?:\\.|[^\\()])*\)/g) || [];
          for (const m of textMatches) {
            const inner = m.slice(1, -1)
              .replace(/\\n/g, '\n')
              .replace(/\\r/g, ' ')
              .replace(/\\\(/g, '(')
              .replace(/\\\)/g, ')');
            if (/[A-Za-z0-9ąćęłńóśźżĄĆĘŁŃÓŚŹŻ%]/.test(inner)) {
              chunks.push(inner);
            }
          }
          return chunks.join(' ');
        }
    
        function normalizeNightscoutBase(rawUrl) {
          let base = String(rawUrl || '').trim();
          if (!base) {
            throw new Error('Podaj adres URL swojego Nightscout.');
          }
          if (!/^https?:\/\//i.test(base)) {
            base = 'https://' + base;
          }

          let parsedUrl;
          try {
            parsedUrl = new URL(base);
          } catch (_) {
            throw new Error('Niepoprawny format adresu URL Nightscout.');
          }

          const cleanPath = parsedUrl.pathname
            .replace(/\/admin(\/.*)?$/i, '')
            .replace(/\/api\/v[0-9]+(\/.*)?$/i, '')
            .replace(/\/+$/, '');

          return `${parsedUrl.origin}${cleanPath}`.replace(/\/+$/, '');
        }

        function parseNightscoutPayload(data) {
          const arr = Array.isArray(data) ? data : (Array.isArray(data?.entries) ? data.entries : []);
          if (!arr.length) {
            throw new Error('Nightscout zwrócił pustą listę odczytów.');
          }

          const readings = arr
            .map(entry => {
              let val = Number(entry.sgv ?? entry.glucose ?? entry.value ?? entry.mbg);
              if (!Number.isFinite(val) || val <= 0) {
                if (typeof entry.mgdl === 'number') val = entry.mgdl;
              }
              if (!Number.isFinite(val) || val <= 0) return null;

              let ts = null;
              if (entry.dateString) {
                const dObj = new Date(entry.dateString);
                if (!isNaN(dObj.getTime())) ts = dObj;
              } else if (typeof entry.date === 'number' && entry.date > 0) {
                const dObj = new Date(entry.date);
                if (!isNaN(dObj.getTime())) ts = dObj;
              } else if (entry.created_at) {
                const dObj = new Date(entry.created_at);
                if (!isNaN(dObj.getTime())) ts = dObj;
              }

              return {
                mgdl: val,
                ts,
                isMmol: val <= 25
              };
            })
            .filter(Boolean);

          if (!readings.length) {
            throw new Error('W odpowiedzi Nightscout nie znaleziono odczytów SGV/glikemii.');
          }

          return readings;
        }

        const NIGHTSCOUT_DAYS_BACK = 365;
        const NIGHTSCOUT_CHUNK_DAYS = 30;
        const NIGHTSCOUT_PAGE_COUNT = 50000;
        const MS_DAY = 24 * 60 * 60 * 1000;

        function nightscoutEntryKey(entry) {
          if (typeof entry?.date === 'number' && entry.date > 0) return `d:${entry.date}`;
          if (entry?.dateString) return `s:${entry.dateString}`;
          if (entry?._id) return `i:${entry._id}`;
          return `r:${entry?.sgv ?? entry?.glucose ?? ''}:${entry?.created_at ?? ''}`;
        }

        function mergeNightscoutEntries(chunks) {
          const merged = [];
          const seen = new Set();
          for (const arr of chunks) {
            if (!Array.isArray(arr)) continue;
            for (const entry of arr) {
              const key = nightscoutEntryKey(entry);
              if (seen.has(key)) continue;
              seen.add(key);
              merged.push(entry);
            }
          }
          return merged;
        }

        async function fetchNightscoutViaProxy(base, secret, onProgress) {
          if (onProgress) onProgress('Pobieranie roku danych z Nightscout przez proxy…');
          const resp = await fetch('/api/nightscout', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({
              url: base,
              secret: secret || '',
              daysBack: NIGHTSCOUT_DAYS_BACK
            })
          });
          const payload = await resp.json().catch(() => null);
          if (!resp.ok || !payload?.ok) {
            throw new Error(
              (payload && payload.error) ||
              `Proxy Nightscout nie zadziałało (HTTP ${resp.status}).`
            );
          }
          if (onProgress && payload?.meta?.count) {
            onProgress(`Pobrano ${Number(payload.meta.count).toLocaleString('pl-PL')} odczytów z ostatniego roku…`);
          }
          return parseNightscoutPayload(payload.data);
        }

        async function fetchNightscoutYearDirect(base, secret, onProgress) {
          // Ważne: bez nagłówka api-secret (CORS Nightscout często go nie whitelistsuje).
          const headerVariants = [{ Accept: 'application/json' }];
          if (secret) {
            headerVariants.push({ Accept: 'application/json', Authorization: secret });
          }

          const now = Date.now();
          const fromMs = now - NIGHTSCOUT_DAYS_BACK * MS_DAY;
          const chunks = [];
          let lastStatus = null;
          let networkOrCorsError = false;
          let anyOk = false;
          let windowEnd = now;
          let windowIdx = 0;
          const totalWindows = Math.ceil(NIGHTSCOUT_DAYS_BACK / NIGHTSCOUT_CHUNK_DAYS);

          while (windowEnd > fromMs) {
            const windowStart = Math.max(fromMs, windowEnd - NIGHTSCOUT_CHUNK_DAYS * MS_DAY);
            windowIdx += 1;
            if (onProgress) {
              onProgress(`Pobieranie Nightscout: rok wstecz (${windowIdx}/${totalWindows})…`);
            }

            const params = new URLSearchParams();
            params.set('count', String(NIGHTSCOUT_PAGE_COUNT));
            params.set('find[date][$gte]', String(windowStart));
            params.set('find[date][$lte]', String(windowEnd));
            if (secret) params.set('token', secret);
            const qs = params.toString();

            const endpoints = [
              `${base}/api/v1/entries/sgv.json?${qs}`,
              `${base}/api/v1/entries.json?${qs}`
            ];

            let chunkData = null;
            for (const ep of endpoints) {
              for (const headers of headerVariants) {
                try {
                  const resp = await fetch(ep, { method: 'GET', headers, mode: 'cors' });
                  lastStatus = resp.status;
                  if (!resp.ok) continue;
                  const json = await resp.json();
                  const arr = Array.isArray(json) ? json : (Array.isArray(json?.entries) ? json.entries : []);
                  chunkData = arr;
                  anyOk = true;
                  break;
                } catch (_) {
                  networkOrCorsError = true;
                }
              }
              if (chunkData) break;
            }

            if (chunkData) chunks.push(chunkData);
            else if (!anyOk && (lastStatus === 401 || lastStatus === 403 || lastStatus === 404)) {
              break;
            }

            windowEnd = windowStart - 1;
          }

          if (!anyOk) {
            const err = new Error('direct-nightscout-failed');
            err.lastStatus = lastStatus;
            err.networkOrCorsError = networkOrCorsError;
            throw err;
          }

          const merged = mergeNightscoutEntries(chunks);
          if (!merged.length) {
            throw new Error(`Nightscout nie zwrócił odczytów z ostatnich ${NIGHTSCOUT_DAYS_BACK} dni.`);
          }
          return parseNightscoutPayload(merged);
        }

        async function fetchNightscoutReadings(rawUrl, secret, onProgress) {
          const base = normalizeNightscoutBase(rawUrl);
          const trimmedSecret = secret ? secret.trim() : '';

          // Najpierw proxy (paginacja roku + brak CORS), potem bezpośredni fetch.
          try {
            return await fetchNightscoutViaProxy(base, trimmedSecret, onProgress);
          } catch (proxyErr) {
            try {
              return await fetchNightscoutYearDirect(base, trimmedSecret, onProgress);
            } catch (directErr) {
              const lastStatus = directErr?.lastStatus;
              const networkOrCorsError = Boolean(directErr?.networkOrCorsError);

              if (lastStatus === 401 || lastStatus === 403) {
                throw new Error(`Serwer Nightscout odrzucił dostęp (HTTP ${lastStatus}). Podaj poprawny token lub API Secret albo włącz odczyt publiczny.`);
              }
              if (lastStatus === 404) {
                throw new Error(`Nie znaleziono endpointu /api/v1/entries pod adresem ${base} (HTTP 404). Sprawdź, czy to poprawny adres głównego Nightscout.`);
              }
              if (networkOrCorsError) {
                throw new Error(
                  `CORS/Nightscout: bezpośrednie połączenie z ${base} jest zablokowane. Użyj https://wrappeddiab.pages.dev (proxy) albo wyeksportuj CSV/PDF. ${(proxyErr && proxyErr.message) ? `(${proxyErr.message})` : ''}`
                );
              }
              throw new Error(
                (proxyErr && proxyErr.message) ||
                (directErr && directErr.message && directErr.message !== 'direct-nightscout-failed'
                  ? directErr.message
                  : (lastStatus
                    ? `Nie udało się pobrać odczytów z Nightscout (status HTTP ${lastStatus}).`
                    : 'Nie udało się pobrać danych z Nightscout.'))
              );
            }
          }
        }
    
        function hideEntryGate() {
          const gate = document.getElementById('entryGate');
          if (gate) {
            gate.classList.add('hidden');
            gate.style.display = 'none';
          }
        }
    
        function showEntryGate() {
          const gate = document.getElementById('entryGate');
          if (gate) {
            gate.style.display = 'flex';
            gate.classList.remove('hidden');
          }
        }
    
        function setEntryStatus(msg, isErr = false) {
          const el = document.getElementById('entryStatus');
          if (!el) return;
          el.textContent = msg || '';
          el.classList.toggle('err', Boolean(isErr));
        }
    
        (function initEntryGate() {
          const tabNs = document.getElementById('tabNightscout');
          const tabCsv = document.getElementById('tabCsv');
          const panelNs = document.getElementById('panelNightscout');
          const panelCsv = document.getElementById('panelCsv');
          const fetchNsBtn = document.getElementById('fetchNsBtn');
          const useDemoBtn = document.getElementById('useDemoBtn');
          const openSourceGate = document.getElementById('openSourceGate');
          const nsUrlInput = document.getElementById('nsUrlInput');
          const nsSecretInput = document.getElementById('nsSecretInput');
          const entryCsvInput = document.getElementById('entryCsvInput');
          const entryDropzone = document.getElementById('entryDropzone');
    
          try {
            const savedNs = localStorage.getItem('dw_2026_ns_url');
            if (savedNs && nsUrlInput) nsUrlInput.value = savedNs;
          } catch (_) {}
    
          if (tabNs && tabCsv && panelNs && panelCsv) {
            tabNs.addEventListener('click', () => {
              tabNs.classList.add('active');
              tabCsv.classList.remove('active');
              tabNs.setAttribute('aria-selected', 'true');
              tabCsv.setAttribute('aria-selected', 'false');
              panelNs.classList.add('active');
              panelCsv.classList.remove('active');
              setEntryStatus('');
            });
    
            tabCsv.addEventListener('click', () => {
              tabCsv.classList.add('active');
              tabNs.classList.remove('active');
              tabCsv.setAttribute('aria-selected', 'true');
              tabNs.setAttribute('aria-selected', 'false');
              panelCsv.classList.add('active');
              panelNs.classList.remove('active');
              setEntryStatus('');
            });
          }
    
          if (fetchNsBtn) {
            fetchNsBtn.addEventListener('click', async () => {
              const urlVal = nsUrlInput ? nsUrlInput.value : '';
              const secVal = nsSecretInput ? nsSecretInput.value : '';
              setEntryStatus('Łączenie z Nightscout i pobieranie danych z ostatniego roku…', false);
              fetchNsBtn.disabled = true;
              try {
                const readings = await fetchNightscoutReadings(urlVal, secVal, (msg) => {
                  setEntryStatus(msg, false);
                });
                try {
                  localStorage.setItem('dw_2026_ns_url', urlVal.trim());
                } catch (_) {}
                applyGlucoseSeries(readings, 'Nightscout');
              } catch (err) {
                setEntryStatus(err && err.message ? err.message : 'Błąd połączenia z Nightscout.', true);
              } finally {
                fetchNsBtn.disabled = false;
              }
            });
          }
    
          const handleCsvFile = async file => {
            if (!file) return;
            const isPdf = /\.pdf$/i.test(file.name) || file.type === 'application/pdf';
            setEntryStatus(`Przetwarzanie pliku ${file.name}…`, false);
            try {
              const buf = await file.arrayBuffer();
              if (isPdf) {
                const pdfText = await extractPdfText(buf);
                parsePdfTextToData(pdfText, file.name);
                return;
              }
              const bytes = new Uint8Array(buf);
              let encoding = 'utf-8';
              if (bytes.length >= 2 && bytes[0] === 0xFF && bytes[1] === 0xFE) {
                encoding = 'utf-16le';
              } else if (bytes.length >= 2 && bytes[0] === 0xFE && bytes[1] === 0xFF) {
                encoding = 'utf-16be';
              } else {
                let zeroCount = 0;
                for (let i = 0; i < Math.min(bytes.length, 400); i++) {
                  if (bytes[i] === 0) zeroCount++;
                }
                if (zeroCount > 20) {
                  encoding = 'utf-16le';
                }
              }
              let text = '';
              try {
                text = new TextDecoder(encoding).decode(buf);
              } catch (_) {
                text = await file.text();
              }
              const readings = parseCsvTextToReadings(text);
              applyGlucoseSeries(readings, `CSV: ${file.name}`);
            } catch (err) {
              setEntryStatus(err && err.message ? err.message : 'Nie udało się przetworzyć pliku CSV.', true);
            }
          };
    
          if (entryCsvInput) {
            entryCsvInput.addEventListener('change', e => {
              const f = e.target.files && e.target.files[0];
              handleCsvFile(f);
            });
          }
    
          if (entryDropzone) {
            ['dragenter', 'dragover'].forEach(evName => {
              entryDropzone.addEventListener(evName, e => {
                e.preventDefault();
                e.stopPropagation();
                entryDropzone.classList.add('dragover');
              });
            });
            ['dragleave', 'drop'].forEach(evName => {
              entryDropzone.addEventListener(evName, e => {
                e.preventDefault();
                e.stopPropagation();
                entryDropzone.classList.remove('dragover');
              });
            });
            entryDropzone.addEventListener('drop', e => {
              const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
              handleCsvFile(f);
            });
          }
    
          if (useDemoBtn) {
            useDemoBtn.addEventListener('click', () => {
              d = { ...demo };
              idx = 0;
              tirLocked = false;
              packOpened = false;
              packRipping = false;
              deckIndex = 0;
              deckFlipped = false;
              render();
              hideEntryGate();
              showSaveToast('Uruchomiono Wrapped na danych demonstracyjnych');
            });
          }
    
          if (openSourceGate) {
            openSourceGate.addEventListener('click', e => {
              e.stopPropagation();
              setEntryStatus('');
              showEntryGate();
            });
          }
        })();
    
        render();
      
  }, []);

  return (
    <>
      <div className="sonic-backdrop" aria-hidden="true"></div>
      <div className="sonic-contours" aria-hidden="true"></div>
      <div className="rainbow-flare" aria-hidden="true"></div>
      <div className="grain" aria-hidden="true"></div>
    
      <div id="app">
        <button className="icon-btn floating-source-btn" id="openSourceGate" type="button" title="Zmień źródło danych (Nightscout / CSV / Demo)">⇅ DANE</button>
    
        <div id="entryGate" role="dialog" aria-modal="true" aria-labelledby="entryGateTitle">
          <div className="entry-card">
            <div className="eyebrow">DIABETES WRAPPED · 2026 · KROK 1</div>
            <h1 id="entryGateTitle" className="entry-title">Wybierz źródło <span className="lime">danych</span></h1>
            <p className="small" style={{margin:'0 0 12px',textAlign:'left'}}>Podłącz swój Nightscout albo wgraj plik CSV z sensora — na tej podstawie wygenerujemy Twój Wrapped. Dane są przetwarzane lokalnie w przeglądarce.</p>
    
            <div className="entry-tabs" role="tablist">
              <button className="entry-tab active" id="tabNightscout" type="button" role="tab" aria-selected="true">◉ LINK NIGHTSCOUT</button>
              <button className="entry-tab" id="tabCsv" type="button" role="tab" aria-selected="false">⇪ WGRAJ CSV SENSORA</button>
            </div>
    
            <div className="entry-panel active" id="panelNightscout" role="tabpanel">
              <label className="entry-label" htmlFor="nsUrlInput">Adres URL Nightscout</label>
              <input className="entry-input" id="nsUrlInput" type="url" placeholder="https://moj-nightscout.herokuapp.com" autoComplete="url" />
    
              <label className="entry-label" htmlFor="nsSecretInput">Token / API Secret (opcjonalnie, jeśli serwer wymaga)</label>
              <input className="entry-input" id="nsSecretInput" type="password" placeholder="np. token-123 lub pusty dla publicznego API" autoComplete="off" />
    
              <button className="cta" id="fetchNsBtn" type="button" style={{width:'100%',marginTop:'4px'}}>POBIERZ Z NIGHTSCOUT I GENERUJ WRAPPED</button>
            </div>
    
            <div className="entry-panel" id="panelCsv" role="tabpanel">
              <label className="entry-dropzone" id="entryDropzone" htmlFor="entryCsvInput">
                <div style={{fontFamily:"'Unbounded', sans-serif", fontWeight: 700, fontSize: '14px', color: 'var(--lime)'}}>Kliknij lub upuść plik CSV lub PDF</div>
                <div className="small" style={{margin:'6px 0 0'}}>Obsługuje eksporty CSV z sensorów CGM, Nightscout oraz raporty PDF mylife Software</div>
              </label>
              <input type="file" id="entryCsvInput" accept=".csv,text/csv,.pdf,application/pdf" style={{display:'none'}} />
            </div>
    
            <div className="entry-status" id="entryStatus"></div>
    
            <div className="entry-actions">
              <button className="entry-secondary" id="useDemoBtn" type="button">URUCHOM DANE DEMO</button>
              <span className="small" style={{margin:0,fontSize:'11px'}}>Nie stanowi porady medycznej</span>
            </div>
          </div>
        </div>
    
        <button className="icon-btn floating-sound-btn" id="sound" type="button" aria-label="Włącz lub wyłącz muzykę">♫</button>
    
        <main id="story"></main>
    
        <button className="save-social-btn floating-social-btn" id="saveSocial" type="button">ZAPISZ NA SOCIAL MEDIA</button>
      </div>
    
      <div className="save-toast" id="saveToast" role="status" aria-live="polite"></div>
    
      <div id="upload" role="dialog" aria-modal="true" aria-labelledby="uploadTitle">
        <div className="uploadbox">
          <div className="eyebrow">YOUR DATA, YOUR STORY</div>
          <h2 id="uploadTitle" className="upload-title">Dodaj własny CSV</h2>
          <p className="small">Plik jest przetwarzany lokalnie w przeglądarce. To podsumowanie statystyczne danych z pliku lub zbioru demonstracyjnego — nie jest poradą medyczną.</p>
          <input type="file" id="csvfile" accept=".csv,text/csv" className="upload-file-input" />
          <p id="filemsg" className="small"></p>
          <button className="cta" id="closeUpload" type="button">ZAMKNIJ</button>
        </div>
      </div>
    
      
    </>
  );
}
