/* LocalConnect - front-end interactions
   Replace sample directory records with accurate provider details before publishing. */
const PROVIDERS = [
  // Plumbing (6 workers across different areas)
  { id: "plumb-01", name: "Rohan Desai", category: "plumbing", categoryLabel: "Plumbing", location: "Navrangpura, Ahmedabad", phone: "+91 90000 11111", description: "Experienced local plumber for household pipe fittings, tap repairs, bathroom fixtures and water-supply maintenance.", serviceType: "Home maintenance", initials: "RD" },
  { id: "plumb-02", name: "Karan Trivedi", category: "plumbing", categoryLabel: "Plumbing", location: "Bopal, Ahmedabad", phone: "+91 90000 11112", description: "Specialist in concealed pipeline leak fixes, geyser connection fittings and drainage line cleaning.", serviceType: "Home maintenance", initials: "KT" },
  { id: "plumb-03", name: "Farhan Shaikh", category: "plumbing", categoryLabel: "Plumbing", location: "Maninagar, Ahmedabad", phone: "+91 90000 11113", description: "Quick-response plumber for water tank installation, mixer tap replacement and washbasin repairs.", serviceType: "Home maintenance", initials: "FS" },
  { id: "plumb-04", name: "Jignesh Patel", category: "plumbing", categoryLabel: "Plumbing", location: "Vastrapur, Ahmedabad", phone: "+91 90000 11114", description: "Residential plumbing specialist for overhead tank overflow valves, motor pump fittings and kitchen sink lines.", serviceType: "Home maintenance", initials: "JP" },
  { id: "plumb-05", name: "Pratik Shah", category: "plumbing", categoryLabel: "Plumbing", location: "Sindhu Bhavan Road, Ahmedabad", phone: "+91 90000 11115", description: "Modern bath fitting installation, pressure pump servicing and concealed valve leak repairs.", serviceType: "Home maintenance", initials: "PS" },
  { id: "plumb-06", name: "Salman Mansuri", category: "plumbing", categoryLabel: "Plumbing", location: "Shahibaug, Ahmedabad", phone: "+91 90000 11116", description: "Dependable plumbing support for washroom drain unblocking, cistern repair and garden tap lines.", serviceType: "Home maintenance", initials: "SM" },

  // Home cleaning (6 workers across different areas)
  { id: "clean-01", name: "Priya Patel", category: "cleaning", categoryLabel: "Home cleaning", location: "Satellite, Ahmedabad", phone: "+91 90000 22222", description: "Reliable home cleaning specialist for deep sanitizing, kitchen & sofa cleaning and routine household upkeep.", serviceType: "Home care", initials: "PP" },
  { id: "clean-02", name: "Meera Shah", category: "cleaning", categoryLabel: "Home cleaning", location: "Thaltej, Ahmedabad", phone: "+91 90000 22223", description: "Detailed apartment and bungalow cleaning service covering bedrooms, balconies, glass and floor polishing.", serviceType: "Home care", initials: "MS" },
  { id: "clean-03", name: "Pooja Parmar", category: "cleaning", categoryLabel: "Home cleaning", location: "Gota, Ahmedabad", phone: "+91 90000 22224", description: "Eco-friendly household cleaning, move-in/move-out sanitizing and bathroom descaling services.", serviceType: "Home care", initials: "PP" },
  { id: "clean-04", name: "Kavita Nair", category: "cleaning", categoryLabel: "Home cleaning", location: "Bodakdev, Ahmedabad", phone: "+91 90000 22225", description: "Complete flat deep-cleaning, mattress vacuuming, kitchen chimney degreasing and festive home prep.", serviceType: "Home care", initials: "KN" },
  { id: "clean-05", name: "Hetal Modi", category: "cleaning", categoryLabel: "Home cleaning", location: "South Bopal, Ahmedabad", phone: "+91 90000 22226", description: "Thorough room sanitization, window track cleaning, tile scrubbing and post-renovation dust removal.", serviceType: "Home care", initials: "HM" },
  { id: "clean-06", name: "Nidhi Trivedi", category: "cleaning", categoryLabel: "Home cleaning", location: "Nikol, Ahmedabad", phone: "+91 90000 22227", description: "Flexible home and office cleaning packages including sofa shampooing, fans and wardrobe dusting.", serviceType: "Home care", initials: "NT" },

  // Electrical (6 workers across different areas)
  { id: "electric-01", name: "Vikram Rathore", category: "electrical", categoryLabel: "Electrical", location: "Bodakdev, Ahmedabad", phone: "+91 90000 33333", description: "Certified technician for home wiring, lighting installation, inverter setup and general electrical repairs.", serviceType: "Electrical services", initials: "VR" },
  { id: "electric-02", name: "Devang Patel", category: "electrical", categoryLabel: "Electrical", location: "Chandkheda, Ahmedabad", phone: "+91 90000 33334", description: "Expert in MCB panel upgrades, ceiling fan & light fittings, socket replacement and fault troubleshooting.", serviceType: "Electrical services", initials: "DP" },
  { id: "electric-03", name: "Harshvardhan Solanki", category: "electrical", categoryLabel: "Electrical", location: "Naranpura, Ahmedabad", phone: "+91 90000 33335", description: "Residential electrical maintenance for appliance power lines, surge protection and chandelier mounting.", serviceType: "Electrical services", initials: "HS" },
  { id: "electric-04", name: "Manish Gajjar", category: "electrical", categoryLabel: "Electrical", location: "Bopal, Ahmedabad", phone: "+91 90000 33336", description: "Home electrical inspection, earthing setup, smart switch installation and short-circuit repair.", serviceType: "Electrical services", initials: "MG" },
  { id: "electric-05", name: "Chirag Panchal", category: "electrical", categoryLabel: "Electrical", location: "Memnagar, Ahmedabad", phone: "+91 90000 33337", description: "Fast repair for tripping breakers, doorbell/intercom wiring, exhaust fans and AC power points.", serviceType: "Electrical services", initials: "CP" },
  { id: "electric-06", name: "Rakesh Vaghela", category: "electrical", categoryLabel: "Electrical", location: "Isanpur, Ahmedabad", phone: "+91 90000 33338", description: "Practical wiring fixes, LED panel fitting, stabilizer checks and household electrical safety checks.", serviceType: "Electrical services", initials: "RV" },

  // Tutoring (6 workers across different areas)
  { id: "tutor-01", name: "Ananya Sharma", category: "tutoring", categoryLabel: "Tutoring", location: "Vastrapur, Ahmedabad", phone: "+91 90000 44444", description: "Dedicated home tutor offering personalized Mathematics and Science coaching for school students.", serviceType: "Education", initials: "AS" },
  { id: "tutor-02", name: "Ritika Iyer", category: "tutoring", categoryLabel: "Tutoring", location: "Ambawadi, Ahmedabad", phone: "+91 90000 44445", description: "Experienced tutor for English grammar, reading comprehension and social studies for primary & middle grades.", serviceType: "Education", initials: "RI" },
  { id: "tutor-03", name: "Nikhil Verma", category: "tutoring", categoryLabel: "Tutoring", location: "Gurukul, Ahmedabad", phone: "+91 90000 44446", description: "One-on-one Physics and Mathematics mentoring with exam practice tests and concept clarity sessions.", serviceType: "Education", initials: "NV" },
  { id: "tutor-04", name: "Sneha Kulkarni", category: "tutoring", categoryLabel: "Tutoring", location: "Navrangpura, Ahmedabad", phone: "+91 90000 44447", description: "Home tuition for Accounts, Economics and Commerce subjects with weekly board-exam test series.", serviceType: "Education", initials: "SK" },
  { id: "tutor-05", name: "Komal Joshi", category: "tutoring", categoryLabel: "Tutoring", location: "Prahlad Nagar, Ahmedabad", phone: "+91 90000 44448", description: "Foundation support in English speaking, writing skills, and elementary math with homework guidance.", serviceType: "Education", initials: "KJ" },
  { id: "tutor-06", name: "Dhruv Bhatt", category: "tutoring", categoryLabel: "Tutoring", location: "Motera, Ahmedabad", phone: "+91 90000 44449", description: "Focused coaching in Computer fundamentals, coding basics, and secondary-school Science & Math.", serviceType: "Education", initials: "DB" },

  // Painting (6 workers across different areas)
  { id: "paint-01", name: "Siddharaj Mehta", category: "painting", categoryLabel: "Painting", location: "Prahlad Nagar, Ahmedabad", phone: "+91 90000 55555", description: "Professional interior and exterior house painting, wall texture work and waterproof surface coating.", serviceType: "Home improvement", initials: "SM" },
  { id: "paint-02", name: "Deepak Makwana", category: "painting", categoryLabel: "Painting", location: "Paldi, Ahmedabad", phone: "+91 90000 55556", description: "Clean putty finishing, emulsion wall painting, wood polish and dampness treatment for homes.", serviceType: "Home improvement", initials: "DM" },
  { id: "paint-03", name: "Tanvi Dave", category: "painting", categoryLabel: "Painting", location: "Science City, Ahmedabad", phone: "+91 90000 55557", description: "Accent wall design, stencil/texture finishes and low-odour interior room painting.", serviceType: "Home improvement", initials: "TD" },
  { id: "paint-04", name: "Rajesh Chauhan", category: "painting", categoryLabel: "Painting", location: "Maninagar, Ahmedabad", phone: "+91 90000 55558", description: "Exterior weatherproof coating, balcony grill enamel painting and full-home repainting packages.", serviceType: "Home improvement", initials: "RC" },
  { id: "paint-05", name: "Viral Thakor", category: "painting", categoryLabel: "Painting", location: "Ranip, Ahmedabad", phone: "+91 90000 55559", description: "Budget-friendly room touch-ups, POP repair, washable interior coats and main-door polishing.", serviceType: "Home improvement", initials: "VT" },
  { id: "paint-06", name: "Ketan Barot", category: "painting", categoryLabel: "Painting", location: "Jodhpur, Ahmedabad", phone: "+91 90000 55560", description: "Neat residential painting, damp-wall primer treatment, satin finishes and clean post-paint handover.", serviceType: "Home improvement", initials: "KB" },

  // General repairs (6 workers across different areas)
  { id: "repair-01", name: "Neha Joshi", category: "repairs", categoryLabel: "General repairs", location: "SG Highway, Ahmedabad", phone: "+91 90000 66666", description: "All-in-one household repair and maintenance support including carpentry fixes, door locks and appliance setup.", serviceType: "General maintenance", initials: "NJ" },
  { id: "repair-02", name: "Imran Qureshi", category: "repairs", categoryLabel: "General repairs", location: "Sabarmati, Ahmedabad", phone: "+91 90000 66667", description: "Handyman for cabinet hinges, sliding door alignment, curtain rod installation and minor furniture fixes.", serviceType: "General maintenance", initials: "IQ" },
  { id: "repair-03", name: "Suresh Prajapati", category: "repairs", categoryLabel: "General repairs", location: "Vejalpur, Ahmedabad", phone: "+91 90000 66668", description: "Everyday home maintenance covering smart lock setup, TV wall mounting and general fixture repairs.", serviceType: "General maintenance", initials: "SP" },
  { id: "repair-04", name: "Aakash Mistry", category: "repairs", categoryLabel: "General repairs", location: "Naranpura, Ahmedabad", phone: "+91 90000 66669", description: "Quick home carpentry, modular kitchen drawer channel repair, mosquito mesh fitting and door closers.", serviceType: "General maintenance", initials: "AM" },
  { id: "repair-05", name: "Mahesh Suthar", category: "repairs", categoryLabel: "General repairs", location: "Ghatlodia, Ahmedabad", phone: "+91 90000 66670", description: "Woodwork repairs, bed/wardrobe alignment, mirror & shelf mounting and latch replacements.", serviceType: "General maintenance", initials: "MS" },
  { id: "repair-06", name: "Yashwant Rathod", category: "repairs", categoryLabel: "General repairs", location: "Naroda, Ahmedabad", phone: "+91 90000 66671", description: "Practical home handyman for window hardware, blind installation, shoe-rack fixes and general upkeep.", serviceType: "General maintenance", initials: "YR" }
];

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

function renderSharedLayout() {
  const header = $("[data-site-header]");
  const footer = $("[data-site-footer]");
  const current = location.pathname.split("/").pop() || "index.html";
  const navItems = [
    ["index.html", "Home"], ["services.html", "Services"],
    ["about.html", "About Us"], ["contact.html", "Contact"]
  ];
  if (header) {
    header.innerHTML = `
      <header class="site-header">
        <nav class="nav container" aria-label="Main navigation">
          <a class="brand" href="index.html" aria-label="LocalConnect home"><span class="brand-symbol">⌂</span><span>LocalConnect<span class="brand-dot">.</span></span></a>
          <button class="menu-toggle" id="menuToggle" type="button" aria-expanded="false" aria-controls="navLinks"><span></span><span></span><span></span><b>Menu</b></button>
          <div class="nav-links" id="navLinks">
            ${navItems.map(([href, label]) => `<a href="${href}" ${current === href ? 'aria-current="page"' : ""}>${label}</a>`).join("")}
            <a class="nav-login" href="login.html" ${current === "login.html" ? 'aria-current="page"' : ""}>Log in</a>
            <a class="nav-signup" href="signup.html">Sign up <span>↗</span></a>
          </div>
        </nav>
      </header>`;
  }
  if (footer) {
    footer.innerHTML = `
      <footer class="site-footer">
        <div class="container footer-main">
          <div class="footer-brand"><a class="brand brand-light" href="index.html"><span class="brand-symbol">⌂</span><span>LocalConnect<span class="brand-dot">.</span></span></a><p>Your local needs, one useful place to start.</p></div>
          <div class="footer-column"><small>EXPLORE</small><a href="services.html">Services</a><a href="about.html">About Us</a><a href="contact.html">Contact</a></div>
          <div class="footer-column"><small>INFORMATION</small><a href="privacy.html">Privacy Policy</a><a href="terms.html">Terms of Service</a><a href="login.html">Member login</a></div>
          <div class="footer-note"><span>MADE FOR EVERYDAY CONNECTIONS</span><strong>Local help.<br>Closer by.</strong></div>
        </div>
        <div class="container footer-bottom"><span>© <span data-year></span> LocalConnect. Student project.</span><span>Developed by Krishna Sharma &amp; Vaghela Maulik</span></div>
      </footer>`;
  }
  $$("[data-year]").forEach(el => el.textContent = new Date().getFullYear());
}

function setupMenu() {
  const toggle = $("#menuToggle");
  const links = $("#navLinks");
  if (!toggle || !links) return;
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.classList.toggle("is-active", open);
  });
  links.addEventListener("click", event => {
    if (event.target.closest("a")) {
      links.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.classList.remove("is-active");
    }
  });
}

function setupReveal() {
  const items = $$(".reveal, .category-card, .how-step, .testimonial-grid article");
  if (!("IntersectionObserver" in window)) {
    items.forEach(item => item.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach(item => {
    item.classList.add("will-reveal");
    observer.observe(item);
  });
}

function setupHomeSearch() {
  const form = $("#homeSearch");
  const input = $("#homeSearchInput");
  if (!form || !input) return;
  form.addEventListener("submit", event => {
    event.preventDefault();
    const query = input.value.trim();
    location.href = `services.html${query ? `?q=${encodeURIComponent(query)}` : ""}`;
  });
}

function providerCard(provider) {
  return `<article class="provider-card">
    <div class="provider-card-top"><span class="provider-avatar">${provider.initials}</span><span class="provider-card-number">${provider.id.toUpperCase()}</span></div>
    <p class="provider-card-category">${provider.categoryLabel}</p>
    <h3>${provider.name}</h3>
    <p class="provider-card-description">${provider.description}</p>
    <div class="provider-card-meta"><span>⌖ ${provider.location}</span><span>${provider.phone ? "Contact available" : "Contact details pending"}</span></div>
    <a class="provider-card-link" href="provider.html?id=${encodeURIComponent(provider.id)}">View profile <span>↗</span></a>
  </article>`;
}

function setupDirectory() {
  const grid = $("#providerGrid");
  if (!grid) return;
  const search = $("#directorySearch");
  const filter = $("#categoryFilter");
  const count = $("#resultCount");
  const empty = $("#directoryEmpty");
  const params = new URLSearchParams(location.search);
  const initialCategory = params.get("category");
  const initialQuery = params.get("q");
  if (initialCategory && [...filter.options].some(option => option.value === initialCategory)) filter.value = initialCategory;
  if (initialQuery) search.value = initialQuery;

  const update = () => {
    const term = search.value.trim().toLowerCase();
    const category = filter.value;
    const results = PROVIDERS.filter(provider => {
      const matchesCategory = category === "all" || provider.category === category;
      const haystack = `${provider.name} ${provider.categoryLabel} ${provider.description} ${provider.location}`.toLowerCase();
      return matchesCategory && haystack.includes(term);
    });
    grid.innerHTML = results.map(providerCard).join("");
    count.textContent = `${results.length} ${results.length === 1 ? "listing" : "listings"} shown`;
    empty.hidden = results.length !== 0;
  };
  search.addEventListener("input", update);
  filter.addEventListener("change", update);
  $("#clearFilters")?.addEventListener("click", () => { search.value = ""; filter.value = "all"; update(); });
  update();
}

function setupProviderProfile() {
  const profile = $("#providerProfile");
  if (!profile) return;
  const id = new URLSearchParams(location.search).get("id");
  const provider = PROVIDERS.find(item => item.id === id);
  if (!provider) {
    profile.hidden = true;
    $("#providerNotFound").hidden = false;
    return;
  }
  $("#providerName").textContent = provider.name;
  $("#providerCategory").textContent = provider.categoryLabel;
  $("#providerDescription").textContent = provider.description;
  $("#providerLocation").textContent = provider.location;
  $("#providerPhone").textContent = provider.phone || "Not added yet";
  $("#providerServiceType").textContent = provider.serviceType;
  const call = $("#callProvider");
  if (provider.phone) {
    call.href = `tel:${provider.phone.replace(/[^\d+]/g, "")}`;
  } else {
    call.href = "contact.html";
    call.innerHTML = "Request contact details <span>↗</span>";
  }
  $("#shareProvider")?.addEventListener("click", async () => {
    const shareData = { title: `${provider.name} | LocalConnect`, text: `View ${provider.name} on LocalConnect`, url: location.href };
    try {
      if (navigator.share) await navigator.share(shareData);
      else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(location.href);
        $("#shareProvider").textContent = "Link copied ✓";
      } else window.prompt("Copy this profile link:", location.href);
    } catch (error) {
      if (error.name !== "AbortError") $("#shareProvider").textContent = "Unable to share";
    }
  });
}

function setupContactForm() {
  const form = $("#contactForm");
  if (!form) return;
  form.addEventListener("submit", event => {
    event.preventDefault();
    const message = $("#contactFormMessage");
    if (!form.reportValidity()) return;
    message.textContent = "Your form looks complete. This demo is not connected to a message server, so nothing has been sent.";
    message.classList.add("is-success");
    form.reset();
  });
}

function setupPasswordToggles() {
  $$("[data-password-target]").forEach(button => {
    button.addEventListener("click", () => {
      const input = document.getElementById(button.dataset.passwordTarget);
      if (!input) return;
      const showing = input.type === "text";
      input.type = showing ? "password" : "text";
      button.textContent = showing ? "Show" : "Hide";
      button.setAttribute("aria-label", showing ? "Show password" : "Hide password");
    });
  });
}

function setupAuthForms() {
  const login = $("#loginForm");
  if (login) login.addEventListener("submit", event => {
    event.preventDefault();
    const email = $("#loginEmail").value.trim();
    const password = $("#loginPassword").value;
    const message = $("#loginMessage");
    if (!email || !$("#loginEmail").checkValidity()) {
      message.textContent = "Please enter a valid email address.";
      message.className = "auth-message is-error";
    } else if (password.length < 8) {
      message.textContent = "Please enter a password with at least 8 characters.";
      message.className = "auth-message is-error";
    } else {
      message.textContent = "Your details passed the front-end demo check. Real login requires a secure backend.";
      message.className = "auth-message is-success";
    }
  });

  const signup = $("#signupForm");
  if (signup) signup.addEventListener("submit", event => {
    event.preventDefault();
    const name = $("#signupName").value.trim();
    const email = $("#signupEmail").value.trim();
    const password = $("#signupPassword").value;
    const terms = $("#acceptTerms").checked;
    const message = $("#signupMessage");
    if (name.length < 2) message.textContent = "Please enter your full name.";
    else if (!$("#signupEmail").checkValidity() || !email) message.textContent = "Please enter a valid email address.";
    else if (password.length < 8) message.textContent = "Use at least 8 characters for the password.";
    else if (!terms) message.textContent = "Please accept the Terms and Privacy Policy.";
    else {
      message.textContent = "Your details passed the front-end demo check. No account or password has been saved.";
      message.className = "auth-message is-success";
      return;
    }
    message.className = "auth-message is-error";
  });
}


function setupQuickCategoryPills() {
  const pillsWrap = $("#categoryPills");
  const select = $("#categoryFilter");
  if (!pillsWrap || !select) return;
  const syncPills = () => {
    $$(".pill-btn", pillsWrap).forEach(btn => {
      btn.classList.toggle("is-active", btn.dataset.category === select.value);
    });
  };
  pillsWrap.addEventListener("click", e => {
    const btn = e.target.closest(".pill-btn");
    if (!btn) return;
    select.value = btn.dataset.category;
    select.dispatchEvent(new Event("change"));
    syncPills();
  });
  select.addEventListener("change", syncPills);
  syncPills();
}

document.addEventListener("DOMContentLoaded", () => {
  renderSharedLayout();
  setupMenu();
  setupReveal();
  setupHomeSearch();
  setupDirectory();
  setupQuickCategoryPills();
  setupProviderProfile();
  setupContactForm();
  setupPasswordToggles();
  setupAuthForms();
});
