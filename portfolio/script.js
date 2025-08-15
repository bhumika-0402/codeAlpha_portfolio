
    const yearEl = document.getElementById('year'); yearEl.textContent = new Date().getFullYear();
    const filters = document.getElementById('filters'); const gallery = document.getElementById('gallery');
    filters.addEventListener('click', e=>{
      const btn = e.target.closest('button'); if(!btn) return; Array.from(filters.querySelectorAll('button')).forEach(b=>b.classList.remove('active')); btn.classList.add('active');
      const f = btn.dataset.filter; Array.from(gallery.children).forEach(card=>{
        if(f==='all') card.style.display = '';
        else{
          const cats = card.dataset.cat.split(' ');
          card.style.display = cats.includes(f)?'':'none';
        }
      })
    });
    document.querySelectorAll('[data-open]').forEach(b=>b.addEventListener('click',e=>{
      const key = e.currentTarget.dataset.open; openModal(key);
    }));
    const modal = document.getElementById('modal'); const modalTitle = document.getElementById('modalTitle'); const modalBody = document.getElementById('modalBody'); const closeModalBtn = document.getElementById('closeModal');
    function openModal(key){
      modal.classList.add('show'); modalTitle.textContent = key;
      const details = {
        'AlumConnect':'AlumConnect is an alumni-student connection hub with features like mentor matching, webinar hosting, and career guidance. Implemented with a focus on engagement using notifications and event calendars.',
        'Learning Path Dashboard':'Learning Path Dashboard helps learners follow curated learning paths, complete challenges, and earn rewards. Built to encourage consistent upskilling.',
        'Smart Calculator':'Smart Calculator is a responsive web calculator with real-time preview, keyboard support, and a clean UI.',
        'Image Gallery':'Responsive gallery with category filters, lightbox preview, and smooth hover effects.',
        'SketchBuilder':'SketchBuilder is a proposed AI-assisted sketch generation tool using image processing and generative models.',
        'Events Promo':'Promotional content templates and copy for college events such as Infotsav and Avatar, including AR/VR workshop promotion.'
      };
      modalBody.textContent = details[key] || 'Project details will be added soon.';
    }
    closeModalBtn.addEventListener('click', ()=>modal.classList.remove('show'));
    modal.addEventListener('click', e=>{ if(e.target===modal) modal.classList.remove('show') });
    function submitForm(e){ e.preventDefault(); const name=document.getElementById('name').value; const email=document.getElementById('email').value; const message=document.getElementById('message').value; alert('Thanks '+name+'! Message sent — please contact via email for real submissions.'); e.target.reset(); }
  