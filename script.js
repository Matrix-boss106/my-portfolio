// for navabar
let manu = document.querySelector('.manubtn');
let close = document.querySelector('.closebtn')
let sidebar = document.querySelector('#sidebar');

manu.addEventListener('click', () => {
  sidebar.classList.add('active');
})
close.addEventListener('click', () => {
  sidebar.classList.remove('active');
})

// for color themes
function colorSelector(input) {
  const lightness = getLightnessFromHex(input.value);

  document.body.setAttribute('style',
    `--baseclr: ${input.value};
     --textclr: ${lightness > 70 ? "black" : "white"};`
  );

  // Save theme to localStorage
  localStorage.setItem("colorTheme", JSON.stringify({
    baseclr: input.value,
    textclr: lightness > 70 ? "black" : "white"
  }));
}

// Load saved theme
window.addEventListener("DOMContentLoaded", () => {
  const savedTheme = localStorage.getItem("colorTheme");
  if (savedTheme) {
    const { baseclr, textclr } = JSON.parse(savedTheme);
    document.body.setAttribute('style',
      `--baseclr: ${baseclr};
       --textclr: ${textclr};`
    );
  }
});

function getLightnessFromHex(hex) {
  hex = hex.replace(/^#/, '');

  const r = parseInt(hex.substr(0, 2), 16);
  const g = parseInt(hex.substr(2, 2), 16);
  const b = parseInt(hex.substr(4, 2), 16);

  // Weighted brightness calculation (human-perception-based)
  const brightness = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;

  return +(brightness * 100).toFixed(2);
}

// ✅ FIXED Reset theme button
document.getElementById('resetTheme').addEventListener('click', () => {
  // Default color
  const defaultBase = "#2c2c54";
  const lightness = getLightnessFromHex(defaultBase);
  const textColor = lightness > 70 ? "black" : "white";

  // Apply defaults
  document.body.setAttribute('style', `
    --baseclr: ${defaultBase};
    --textclr: ${textColor};
  `);

  // Remove saved theme from localStorage
  localStorage.removeItem("colorTheme");
});


// for skill cards

fetch('skills.json')
  .then(res => res.json())
  .then(data => {
    const container = document.getElementById("card-container");

//3333333333333333333333333333333333333333333333334333333

    const dialog = document.getElementById("skill-dialog");

    const dialogIcon = document.getElementById("dialog-icon");
    const dialogName = document.getElementById("dialog-name");
    const dialogSkill = document.getElementById("dialog-skill");
    const dialogCategory = document.getElementById("dialog-category");
    const dialogDescription = document.getElementById("dialog-description");
    const closeBtn = document.getElementById("close-dialog");
//33333333333333333333333333333333333333333333333333333333333333
    data.skills.forEach(skill => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
<img src="${skill.icon}" alt="${skill.name}">
<h3>${skill.name}</h3>
<p>${skill.level}</p>
<p>${skill.category}</p>
`;

// 33333333333333333333333333333333333333333333333333333333333
      card.addEventListener("click", () => {
        dialogIcon.src = skill.icon;
        dialogName.textContent = skill.name;
        dialogSkill.textContent = `Skill Level: ${skill.level} `;
        dialogCategory.textContent = `Category: ${skill.category} `;
        dialogDescription.textContent = skill.description;

        dialog.showModal();
      });
//33333333333333333333333333333333333333333333333333333333333333
      container.appendChild(card);
    });

    closeBtn.addEventListener("click", () => dialog.close());

    dialog.addEventListener("click", (e) => {
      const rect = dialog.getBoundingClientRect();
      const inside = (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      );
      if (!inside) dialog.close();
    });
//333333333333333333333333333333333333333333333333333333333333
  });




// for comments saving 
const feedbackForm = document.getElementById('feedbackForm');
const commentList = document.getElementById('commentList');

// Load comments from localStorage on page load
window.addEventListener('DOMContentLoaded', () => {
  const savedComments = JSON.parse(localStorage.getItem('comments')) || [];
  savedComments.forEach(({ name, feedback }) => addComment(name, feedback, false));
});

// Handle form submission
feedbackForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const nameInput = document.getElementById('userName');
  const feedbackInput = document.getElementById('userComment');

  const name = nameInput.value.trim();
  const feedback = feedbackInput.value.trim();

  if (!name || !feedback) {
    alert("Please fill in both name and feedback before submitting.");
    return;
  }

  addComment(name, feedback, true);
  saveComment(name, feedback);
  feedbackForm.reset();
});

// Add comment to the list (with animation)
function addComment(name, feedback, animate = true) {
  const li = document.createElement('li');
  li.innerHTML = `<strong> ${name}</strong>: <p>${feedback}</p> `;
  li.classList.add('comment-item');

  if (animate) {
    li.style.opacity = "0";
    li.style.transform = "translateY(10px)";
    commentList.prepend(li);

    requestAnimationFrame(() => {
      li.style.transition = "opacity 0.3s ease, transform 0.3s ease";
      li.style.opacity = "1";
      li.style.transform = "translateY(0)";
    });
  } else {
    commentList.prepend(li);
  }
}

// Save comments to localStorage
function saveComment(name, feedback) {
  const savedComments = JSON.parse(localStorage.getItem('comments')) || [];
  savedComments.unshift({ name, feedback }); // newest first
  localStorage.setItem('comments', JSON.stringify(savedComments.slice(0, 10))); // keep only 10 latest
}
