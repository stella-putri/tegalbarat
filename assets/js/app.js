(function(){
  const villages = [
    'Muaraareja','Tegalsari','Kraton','Pekauman','Kemandungan','Pesurungan Kidul','Debong Lor'
  ];
  

const descriptions = {
  'Muaraareja':
    'Kelurahan Muaraareja memiliki luas wilayah sebesar 5,44 km² atau sekitar 45,04% dari luas Kecamatan Tegal Barat.',

  'Tegalsari':
    'Kelurahan Tegalsari memiliki luas wilayah sebesar 2,36 km² atau sekitar 19,59% dari luas Kecamatan Tegal Barat.',

  'Kraton':
    'Kelurahan Kraton memiliki luas wilayah sebesar 1,20 km² atau sekitar 9,92% dari luas Kecamatan Tegal Barat.',

  'Pekauman':
    'Kelurahan Pekauman memiliki luas wilayah sebesar 1,02 km² atau sekitar 8,48% dari luas Kecamatan Tegal Barat.',

  'Kemandungan':
    'Kelurahan Kemandungan memiliki luas wilayah sebesar 0,52 km² atau sekitar 4,27% dari luas Kecamatan Tegal Barat.',

  'Pesurungan Kidul':
    'Kelurahan Pesurungan Kidul memiliki luas wilayah sebesar 1,04 km² atau sekitar 8,62% dari luas Kecamatan Tegal Barat.',

  'Debong Lor':
    'Kelurahan Debong Lor memiliki luas wilayah sebesar 0,49 km² atau sekitar 4,09% dari luas Kecamatan Tegal Barat.'
};


  const year = document.getElementById('year');
  if(year) year.textContent = new Date().getFullYear();

  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.main-nav');
  if(navToggle && nav){
    navToggle.addEventListener('click', function(){
      const opened = nav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(opened));
    });
  }

  const villageCards = document.getElementById('villageCards');
  if(villageCards){
    villageCards.innerHTML = villages.map((name,index)=>
      `<a class="village-card" href="profil-kelurahan.html?v=${encodeURIComponent(name)}">
        <span class="village-number">KELURAHAN 0${index+1}</span>
        <strong>${name}</strong>
        <small>Kecamatan Tegal Barat · Kota Tegal</small>
      </a>`
    ).join('');
  }

  const profileSelect = document.getElementById('villageSelect');
  if(profileSelect){
    const params = new URLSearchParams(window.location.search);
    const requested = params.get('v');
    if(requested && villages.includes(requested)) profileSelect.value = requested;
    const updateProfile = ()=>{
      const name = profileSelect.value;
      const nameEl = document.getElementById('profileName');
      const descEl = document.getElementById('profileDescription');
      const mapLink = document.getElementById('mapLink');
      if(nameEl) nameEl.textContent = name;
      if(descEl) descEl.textContent = descriptions[name] || 'Informasi profil belum tersedia.';
      if(mapLink) mapLink.href = `peta.html?v=${encodeURIComponent(name)}`;
      const url = new URL(window.location.href);
      url.searchParams.set('v',name);
      window.history.replaceState({},'',url);
    };
    profileSelect.addEventListener('change',updateProfile);
    updateProfile();
  }

  const mapFrame = document.querySelector('.map-frame');
  const mapMissing = document.getElementById('mapMissing');
  if(mapFrame && mapMissing){
    mapFrame.addEventListener('load',()=>{ mapMissing.style.display='none'; });
    mapFrame.addEventListener('error',()=>{ mapMissing.style.display='block'; });
  }
})();
