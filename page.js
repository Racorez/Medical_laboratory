
document.getElementById('mobile-menu-button').addEventListener('click', function() {
    const menu = document.getElementById('mobile-menu');
    menu.classList.toggle('hidden');
  });

  // Video Popup Functionality
document.addEventListener('DOMContentLoaded', function() {
    const youtubeButtons = document.querySelectorAll('.youtube-popup');
    
    youtubeButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const videoUrl = this.href;
            const videoId = videoUrl.split('v=')[1];
            const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1`;
            
            // Create modal for YouTube video
            const modal = document.createElement('div');
            modal.className = 'fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4';
            modal.innerHTML = `
                <div class="relative w-full max-w-4xl">
                    <button class="absolute -top-10 right-0 text-white text-3xl">&times;</button>
                    <iframe width="100%" height="500" src="${embedUrl}" 
                            frameborder="0" allow="accelerometer; autoplay; clipboard-write; 
                            encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                </div>
            `;
            
            // Add close functionality
            modal.querySelector('button').addEventListener('click', () => {
                modal.remove();
            });
            
            // Add to body
            document.body.appendChild(modal);
        });
    });
});
// Display Local Storge
document.getElementById('bookingForm').addEventListener('submit', function(e) {
  e.preventDefault();

    // Collect form data
  const formData = {
    name: document.getElementById('name').value,
    email: document.getElementById('email').value,
    phone: document.getElementById('phone').value,
    service: document.getElementById('service').value,
    message: document.getElementById('message').value,
    timestamp: new Date().toISOString()
  };
  // Get current data from Local Storage or create a new array
  let bookings = JSON.parse(localStorage.getItem('bookings')) || [];
  

  bookings.push(formData);
  
  // Save data to Local Storage
  localStorage.setItem('bookings', JSON.stringify(bookings));
  
// Notify the user of a successful save (optional)
  alert('تم حفظ بيانات الحجز بنجاح في النظام!');
  
  this.reset();
});



// Counter Animation
document.addEventListener('DOMContentLoaded', function() {
  const counters = document.querySelectorAll('.counter');
  const speed = 50; 
  
  counters.forEach(counter => {
    const target = +counter.getAttribute('data-target');
    let count = 0;
    
    const updateCount = () => {
      if (count < target) {
        count += Math.ceil(target / speed);
        if (count > target) count = target;
        counter.innerText = count;
        setTimeout(updateCount, 50);
      }
    };
    
    updateCount();
  });
});







document.addEventListener('DOMContentLoaded', function() {
  const progressItems = document.querySelectorAll('.progress-item');
  const progressPaths = document.querySelectorAll('.progress-path');
  const progressTexts = document.querySelectorAll('.progress-text');
  
  // القيم النهائية للتقدم
  const progressValues = [90, 80, 75];
  
  // Intersection Observer مع تعديل لبدء الحركة قبل 100px
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const item = entry.target;
        const index = Array.from(progressItems).indexOf(item);
        
        item.classList.add('animate');
        
        // تأخير حركة الدائرة حتى تكتمل حركة العنصر
        setTimeout(() => {
          progressPaths[index].setAttribute('stroke-dasharray', 
            `${progressValues[index]}, 100`);
            
          // تحريك النسبة المئوية تدريجياً
          let current = 0;
          const target = progressValues[index];
          const duration = 1800;
          const startTime = performance.now();
          
          const animateText = (time) => {
            const elapsed = time - startTime;
            const progress = Math.min(elapsed / duration, 1);
            current = Math.floor(progress * target);
            progressTexts[index].textContent = `${current}%`;
            
            if (progress < 1) {
              requestAnimationFrame(animateText);
            }
          };
          
          requestAnimationFrame(animateText);
        }, 300);
      }
    });
  }, { 
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px' // هنا نحدد أن الحركة تبدأ قبل 100px من الوصول للعنصر
  });
  
  progressItems.forEach(item => {
    observer.observe(item);
  });
});