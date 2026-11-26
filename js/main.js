document.documentElement.classList.add('js');

var menuButton = document.querySelector('.menu-toggle');
var menu = document.querySelector('.menu');

menuButton.addEventListener('click', function () {
  menu.classList.toggle('open');
});

function fillBars(block) {
  var bars = block.querySelectorAll('.bar-fill');
  for (var i = 0; i < bars.length; i++) {
    bars[i].style.width = bars[i].getAttribute('data-width') + '%';
  }
}

function countUp(block) {
  var numbers = block.querySelectorAll('[data-count]');
  for (var i = 0; i < numbers.length; i++) {
    startCounter(numbers[i]);
  }
}

function startCounter(element) {
  var finalValue = parseFloat(element.getAttribute('data-count'));
  var decimals = element.getAttribute('data-count').indexOf('.') === -1 ? 0 : 1;
  var step = 0;
  var steps = 40;
  var timer = setInterval(function () {
    step++;
    var value = finalValue * step / steps;
    element.textContent = value.toFixed(decimals).replace('.', ',');
    if (step === steps) {
      clearInterval(timer);
    }
  }, 30);
}

function showBlock(block) {
  block.classList.add('in');
  fillBars(block);
  countUp(block);
}

var blocks = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        showBlock(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  blocks.forEach(function (block) {
    observer.observe(block);
  });
} else {
  blocks.forEach(showBlock);
}

var lightbox = document.createElement('div');
lightbox.className = 'lightbox';
lightbox.innerHTML = '<button type="button">×</button><img src="" alt=""><p></p>';
document.body.appendChild(lightbox);

var bigPhoto = lightbox.querySelector('img');
var photoText = lightbox.querySelector('p');

document.addEventListener('click', function (event) {
  var photo = event.target.closest('.photo-card img, .figure img');
  if (photo) {
    bigPhoto.src = photo.src;
    photoText.textContent = photo.alt;
    lightbox.classList.add('open');
  } else if (event.target === lightbox || event.target.tagName === 'BUTTON') {
    lightbox.classList.remove('open');
  }
});

document.addEventListener('keydown', function (event) {
  if (event.key === 'Escape') {
    lightbox.classList.remove('open');
  }
});

var upButton = document.createElement('button');
upButton.className = 'to-top';
upButton.type = 'button';
upButton.textContent = '↑';
document.body.appendChild(upButton);

upButton.addEventListener('click', function () {
  window.scrollTo(0, 0);
});

window.addEventListener('scroll', function () {
  if (window.scrollY > 600) {
    upButton.classList.add('show');
  } else {
    upButton.classList.remove('show');
  }
});
