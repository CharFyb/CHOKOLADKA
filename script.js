const menuBtn = document.querySelector('.box_social--menu');
const modal = document.getElementById('menuModal');
const closeBtn = document.getElementById('modalClose');
const menuNavLinks = document.querySelectorAll('.modal__nav-link');
const scrollToProductsBtn = document.querySelector('.treat_box--cont--down--button');
const scrollToHowBtn = document.querySelector('.treat_box--cont--texts--buttons--how');
const productsSection = document.querySelector('.products');
const howSection = document.getElementById('how');

const setBodyLocked = (isLocked) => {
  document.body.classList.toggle('body--locked', isLocked);
};

if (menuBtn && modal && closeBtn) {
  menuBtn.addEventListener('click', () => {
    modal.classList.add('active');
    setBodyLocked(true);
  });

  closeBtn.addEventListener('click', () => {
    modal.classList.remove('active');
    setBodyLocked(false);
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('active');
      setBodyLocked(false);
    }
  });

  menuNavLinks.forEach((link) => {
    link.addEventListener('click', () => {
      modal.classList.remove('active');
      setBodyLocked(false);
    });
  });
}

const sellersModalTriggers = document.querySelectorAll('.sellers_box--bottom--button, .treat_box--cont--texts--buttons--buy');
const sellersModal = document.getElementById('sellersModal');
const sellersModalClose = document.getElementById('sellersModalClose');
const sellersForm = document.querySelector('.sellers_box--modal--body');
const sellersInnerModal = document.getElementById('sellersInnerModal');
const sellersInnerModalClose = document.getElementById('sellersInnerModalClose');
let phoneIti = null;

const exploreModalTrigger = document.querySelector('.explore_box--button');
const exploreModal = document.getElementById('exploreModal');
const exploreModalClose = document.getElementById('exploreModalClose');
const lovedReviewModalTrigger = document.querySelector('.loved_button');
const lovedReviewModal = document.getElementById('lovedReviewModal');
const lovedReviewModalClose = document.getElementById('lovedReviewModalClose');
const lovedReviewForm = document.querySelector('.loved_review--modal--body');
const lovedReviewEmailInput = document.querySelector('.loved_review--modal--body--email--input');
const lovedReviewInnerModal = document.getElementById('lovedReviewInnerModal');
const lovedReviewInnerModalClose = document.getElementById('lovedReviewInnerModalClose');
let lovedReviewPhoneIti = null;

const updateLovedReviewEmailPlaceholder = () => {
  if (!lovedReviewEmailInput) {
    return;
  }

  const isMobile717 = window.matchMedia('(max-width: 717px)').matches;
  lovedReviewEmailInput.placeholder = isMobile717 ? 'Enter your email' : 'Email';
};

updateLovedReviewEmailPlaceholder();
window.addEventListener('resize', updateLovedReviewEmailPlaceholder);

const clearPhoneInputState = () => {
  const phoneInput = document.querySelector(
    ".sellers_box--modal--body--phone--input"
  );
  if (!phoneInput) {
    return;
  }

  phoneInput.classList.remove("error");
  const itiContainer = phoneInput.closest(".iti");
  if (itiContainer) {
    itiContainer.classList.remove("iti--has-value");
  }
};

const clearLovedReviewPhoneInputState = () => {
  const phoneInput = document.querySelector(
    ".loved_review--modal--body--phone--input"
  );
  if (!phoneInput) {
    return;
  }

  phoneInput.classList.remove("error");
  const itiContainer = phoneInput.closest(".iti");
  if (itiContainer) {
    itiContainer.classList.remove("iti--has-value");
  }
};

if (sellersModalTriggers.length && sellersModal && sellersModalClose) {
  sellersModalTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      sellersModal.classList.add('active');
      setBodyLocked(true);
    });
  });

  sellersModalClose.addEventListener('click', () => {
    sellersModal.classList.remove('active');
    setBodyLocked(false);
  });

  sellersModal.addEventListener('click', (e) => {
    if (e.target === sellersModal) {
      sellersModal.classList.remove('active');
      setBodyLocked(false);
    }
  });
}

if (exploreModalTrigger && exploreModal) {
  exploreModalTrigger.addEventListener('click', () => {
    exploreModal.classList.add('active');
    setBodyLocked(true);
  });

  if (exploreModalClose) {
    exploreModalClose.addEventListener('click', () => {
      exploreModal.classList.remove('active');
      setBodyLocked(false);
    });
  }

  exploreModal.addEventListener('click', (e) => {
    if (e.target === exploreModal) {
      exploreModal.classList.remove('active');
      setBodyLocked(false);
    }
  });
}

if (lovedReviewModalTrigger && lovedReviewModal) {
  lovedReviewModalTrigger.addEventListener('click', (e) => {
    e.preventDefault();
    lovedReviewModal.classList.add('active');
    setBodyLocked(true);
  });

  if (lovedReviewModalClose) {
    lovedReviewModalClose.addEventListener('click', () => {
      lovedReviewModal.classList.remove('active');
      setBodyLocked(false);
    });
  }

  lovedReviewModal.addEventListener('click', (e) => {
    if (e.target === lovedReviewModal) {
      lovedReviewModal.classList.remove('active');
      setBodyLocked(false);
    }
  });
}

if (sellersForm && sellersModal) {
  sellersForm.addEventListener('submit', (e) => {
    if (!sellersForm.checkValidity()) {
      e.preventDefault();
      sellersForm.reportValidity();
      return;
    }

    e.preventDefault();
    if (sellersInnerModal) {
      sellersInnerModal.classList.add('active');
      setBodyLocked(true);
    }

    sellersForm.reset();
    if (phoneIti) {
      phoneIti.setNumber("");
    }
    clearPhoneInputState();
  });
}

if (lovedReviewForm && lovedReviewModal) {
  lovedReviewForm.addEventListener('submit', (e) => {
    if (!lovedReviewForm.checkValidity()) {
      e.preventDefault();
      lovedReviewForm.reportValidity();
      return;
    }

    e.preventDefault();
    if (lovedReviewInnerModal) {
      lovedReviewInnerModal.classList.add('active');
      setBodyLocked(true);
    }

    lovedReviewForm.reset();
    if (lovedReviewPhoneIti) {
      lovedReviewPhoneIti.setNumber("");
    }
    clearLovedReviewPhoneInputState();
  });
}

if (sellersInnerModal && sellersInnerModalClose) {
  sellersInnerModalClose.addEventListener('click', () => {
    sellersInnerModal.classList.remove('active');
    if (sellersModal) {
      sellersModal.classList.remove('active');
    }
    setBodyLocked(false);
  });

  sellersInnerModal.addEventListener('click', (e) => {
    if (e.target === sellersInnerModal) {
      sellersInnerModal.classList.remove('active');
      if (sellersModal) {
        sellersModal.classList.remove('active');
      }
      setBodyLocked(false);
    }
  });
}

if (lovedReviewInnerModal && lovedReviewInnerModalClose) {
  lovedReviewInnerModalClose.addEventListener('click', () => {
    lovedReviewInnerModal.classList.remove('active');
    if (lovedReviewModal) {
      lovedReviewModal.classList.remove('active');
    }
    setBodyLocked(false);
  });

  lovedReviewInnerModal.addEventListener('click', (e) => {
    if (e.target === lovedReviewInnerModal) {
      lovedReviewInnerModal.classList.remove('active');
      if (lovedReviewModal) {
        lovedReviewModal.classList.remove('active');
      }
      setBodyLocked(false);
    }
  });
}

const viewport = document.getElementById("sliderViewport");
const track = document.getElementById("sliderTrack");
const dotsContainer = document.getElementById("sliderDots");
const productsSingleCardMediaQuery = window.matchMedia("(max-width: 717px)");

const originalCards = Array.from(track.children);
const cardsCount = originalCards.length;
let allCards = [];

const getCardWidth = (card) => {
  return card ? card.getBoundingClientRect().width : 0;
};

const getGap = () => {
  const styles = window.getComputedStyle(track);
  const gapValue = parseFloat(styles.columnGap || styles.gap || "0");
  return Number.isFinite(gapValue) ? gapValue : 0;
};

const syncProductsViewportToSingleCard = () => {
  if (!viewport) {
    return;
  }

  if (!productsSingleCardMediaQuery.matches) {
    viewport.style.maxWidth = "";
    return;
  }

  const firstRealCard = allCards[1] || track.querySelector(".products_viewport--track--card");
  const cardWidth = getCardWidth(firstRealCard);
  if (!cardWidth) {
    return;
  }

  viewport.style.maxWidth = `${Math.round(cardWidth)}px`;
};

const dots = [];
let currentIndex = cardsCount ? 1 : 0;
let currentDot = 0;
let hasInteracted = false;

const setActiveDot = (index) => {
  dots.forEach((dot, i) => {
    const isActive = i === index;
    dot.setAttribute("aria-current", isActive ? "true" : "false");
    dot.classList.toggle("products_slider__dot--active", isActive);
  });
};

const highlightCard = (card) => {
  if (!card) {
    return;
  }

  card.classList.add("card--lift");
  window.setTimeout(() => {
    card.classList.remove("card--lift");
  }, 500);
};

const positionCardByIndex = (index, withTransition = true, align = "center") => {
  const card = allCards[index];
  const cardWidth = getCardWidth(card);
  if (!cardWidth) {
    return;
  }

  const cardLeft = card.offsetLeft;
  const targetLeft = align === "left"
    ? cardLeft
    : cardLeft - (viewport.clientWidth - cardWidth) / 2;
  const roundedTargetLeft = Math.round(targetLeft);

  track.style.transition = withTransition ? "transform 0.45s ease" : "none";
  track.style.transform = `translateX(${-roundedTargetLeft}px)`;
};

const goToRealIndex = (realIndex, withTransition = true, align = null) => {
  if (!cardsCount) {
    return;
  }

  const maxIndex = cardsCount - 1;
  const safeIndex = Math.min(Math.max(realIndex, 0), maxIndex);
  currentDot = safeIndex;
  currentIndex = safeIndex + 1;
  const finalAlign = align || (hasInteracted ? "center" : "left");
  positionCardByIndex(currentIndex, withTransition, finalAlign);
  setActiveDot(currentDot);
  if (hasInteracted) {
    highlightCard(allCards[currentIndex]);
  }
};

const createDots = () => {
  dotsContainer.innerHTML = "";
  dots.length = 0;
  for (let i = 0; i < cardsCount; i += 1) {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "products_slider__dot";
    dot.setAttribute("aria-label", `Карточка ${i + 1}`);
    dot.addEventListener("click", () => {
      hasInteracted = true;
      goToRealIndex(i, true, "center");
    });
    dotsContainer.appendChild(dot);
    dots.push(dot);
  }
};
const setupClones = () => {
  if (!cardsCount) {
    return;
  }

  const firstClone = originalCards[0].cloneNode(true);
  const lastClone = originalCards[cardsCount - 1].cloneNode(true);
  track.insertBefore(lastClone, originalCards[0]);
  track.appendChild(firstClone);
  allCards = Array.from(track.children);
};

setupClones();
createDots();
syncProductsViewportToSingleCard();
goToRealIndex(0, false, "left");

track.addEventListener("transitionend", () => {
  if (!cardsCount) {
    return;
  }

  const lastCloneIndex = cardsCount + 1;
  if (currentIndex === 0) {
    currentIndex = cardsCount;
    positionCardByIndex(currentIndex, false, hasInteracted ? "center" : "left");
  } else if (currentIndex === lastCloneIndex) {
    currentIndex = 1;
    positionCardByIndex(currentIndex, false, hasInteracted ? "center" : "left");
  }
});

window.addEventListener("resize", () => {
  syncProductsViewportToSingleCard();
  goToRealIndex(currentDot, false, hasInteracted ? "center" : "left");
});

const lovedViewport = document.getElementById("lovedSliderViewport");
const lovedTrack = document.getElementById("lovedSliderTrack");
const lovedDotsContainer = document.getElementById("lovedSliderDots");
if (lovedViewport && lovedTrack && lovedDotsContainer) {
  const lovedOriginalCards = Array.from(lovedTrack.children);
  const lovedCardsCount = lovedOriginalCards.length;
  let lovedAllCards = [];

  const getLovedCardWidth = (card) => {
    return card ? card.getBoundingClientRect().width : 0;
  };

  const getLovedGap = () => {
    const styles = window.getComputedStyle(lovedTrack);
    const gapValue = parseFloat(styles.columnGap || styles.gap || "0");
    return Number.isFinite(gapValue) ? gapValue : 0;
  };

  const lovedDots = [];
  let lovedCurrentIndex = lovedCardsCount ? 1 : 0;
  let lovedCurrentDot = 0;

  const setLovedActiveDot = (index) => {
    lovedDots.forEach((dot, i) => {
      const isActive = i === index;
      dot.setAttribute("aria-current", isActive ? "true" : "false");
      dot.classList.toggle("products_slider__dot--active", isActive);
    });
  };

  const positionLovedCardByIndex = (index, withTransition = true, align = "center") => {
    const card = lovedAllCards[index];
    const cardWidth = getLovedCardWidth(card);
    if (!cardWidth) {
      return;
    }

    const cardLeft = card.offsetLeft;
    const targetLeft = align === "left"
      ? cardLeft
      : cardLeft - (lovedViewport.clientWidth - cardWidth) / 2;
    const roundedTargetLeft = Math.round(targetLeft);

    lovedTrack.style.transition = withTransition ? "transform 0.45s ease" : "none";
    lovedTrack.style.transform = `translateX(${-roundedTargetLeft}px)`;
  };

  const goToLovedRealIndex = (realIndex, withTransition = true) => {
    if (!lovedCardsCount) {
      return;
    }

    const maxIndex = lovedCardsCount - 1;
    const safeIndex = Math.min(Math.max(realIndex, 0), maxIndex);
    lovedCurrentDot = safeIndex;
    lovedCurrentIndex = safeIndex + 1;
    const align = "left";
    positionLovedCardByIndex(lovedCurrentIndex, withTransition, align);
    setLovedActiveDot(lovedCurrentDot);
  };

  const createLovedDots = () => {
    lovedDotsContainer.innerHTML = "";
    lovedDots.length = 0;
    for (let i = 0; i < lovedCardsCount; i += 1) {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "products_slider__dot";
      dot.setAttribute("aria-label", `Карточка ${i + 1}`);
      dot.addEventListener("click", () => {
        goToLovedRealIndex(i, true);
      });
      lovedDotsContainer.appendChild(dot);
      lovedDots.push(dot);
    }
  };

  const setupLovedClones = () => {
    if (!lovedCardsCount) {
      return;
    }

    const firstClone = lovedOriginalCards[0].cloneNode(true);
    const lastClone = lovedOriginalCards[lovedCardsCount - 1].cloneNode(true);
    lovedTrack.insertBefore(lastClone, lovedOriginalCards[0]);
    lovedTrack.appendChild(firstClone);
    lovedAllCards = Array.from(lovedTrack.children);
  };

  setupLovedClones();
  createLovedDots();
  goToLovedRealIndex(0, false);

  lovedTrack.addEventListener("transitionend", () => {
    if (!lovedCardsCount) {
      return;
    }

    const lastCloneIndex = lovedCardsCount + 1;
    if (lovedCurrentIndex === 0) {
      lovedCurrentIndex = lovedCardsCount;
      const align = "left";
      positionLovedCardByIndex(lovedCurrentIndex, false, align);
    } else if (lovedCurrentIndex === lastCloneIndex) {
      lovedCurrentIndex = 1;
      const align = "left";
      positionLovedCardByIndex(lovedCurrentIndex, false, align);
    }
  });

  window.addEventListener("resize", () => {
    goToLovedRealIndex(lovedCurrentDot, false);
  });
}

const sellersViewport = document.getElementById("sellersSliderViewport");
const sellersTrack = document.getElementById("sellersSliderTrack");
const sellersDotsContainer = document.getElementById("sellersSliderDots");
const sellersMediaQuery = window.matchMedia("(max-width: 780px)");
let sellersSliderCleanup = null;
const sellersOriginalMarkup = sellersTrack ? sellersTrack.innerHTML : "";

const initSellersSlider = () => {
  if (!sellersViewport || !sellersTrack || !sellersDotsContainer || sellersSliderCleanup) {
    return;
  }

  if (sellersTrack.innerHTML !== sellersOriginalMarkup) {
    sellersTrack.innerHTML = sellersOriginalMarkup;
  }

  const sellersOriginalCards = Array.from(sellersTrack.children);
  const sellersCardsCount = sellersOriginalCards.length;
  let sellersAllCards = [];

  const getSellersCardWidth = (card) => {
    return card ? card.getBoundingClientRect().width : 0;
  };

  const getSellersGap = () => {
    const styles = window.getComputedStyle(sellersTrack);
    const gapValue = parseFloat(styles.columnGap || styles.gap || "0");
    return Number.isFinite(gapValue) ? gapValue : 0;
  };

  const sellersDots = [];
  let sellersCurrentIndex = sellersCardsCount ? 1 : 0;
  let sellersCurrentDot = 0;
  let sellersHasInteracted = false;

  const setSellersActiveDot = (index) => {
    sellersDots.forEach((dot, i) => {
      const isActive = i === index;
      dot.setAttribute("aria-current", isActive ? "true" : "false");
      dot.classList.toggle("sellers_slider__dot--active", isActive);
    });
  };

  const highlightSellersCard = (card) => {
    if (!card) {
      return;
    }

    card.classList.add("card--lift");
    window.setTimeout(() => {
      card.classList.remove("card--lift");
    }, 500);
  };

  const positionSellersCardByIndex = (index, withTransition = true, align = "center") => {
    const card = sellersAllCards[index];
    const cardWidth = getSellersCardWidth(card);
    if (!cardWidth) {
      return;
    }

    const step = cardWidth + getSellersGap();
    const targetLeft = align === "left"
      ? index * step
      : index * step - (sellersViewport.clientWidth - cardWidth) / 2;

    sellersTrack.style.transition = withTransition ? "transform 0.45s ease" : "none";
    sellersTrack.style.transform = `translateX(${-targetLeft}px)`;
  };

  const goToSellersRealIndex = (realIndex, withTransition = true, align = null) => {
    if (!sellersCardsCount) {
      return;
    }

    const maxIndex = sellersCardsCount - 1;
    const safeIndex = Math.min(Math.max(realIndex, 0), maxIndex);
    sellersCurrentDot = safeIndex;
    sellersCurrentIndex = safeIndex + 1;
    const finalAlign = align || (sellersHasInteracted ? "center" : "left");
    positionSellersCardByIndex(sellersCurrentIndex, withTransition, finalAlign);
    setSellersActiveDot(sellersCurrentDot);
    if (sellersHasInteracted) {
      highlightSellersCard(sellersAllCards[sellersCurrentIndex]);
    }
  };

  const createSellersDots = () => {
    sellersDotsContainer.innerHTML = "";
    sellersDots.length = 0;
    for (let i = 0; i < sellersCardsCount; i += 1) {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "sellers_slider__dot";
      dot.setAttribute("aria-label", `Карточка ${i + 1}`);
      dot.addEventListener("click", () => {
        sellersHasInteracted = true;
        goToSellersRealIndex(i, true, "center");
      });
      sellersDotsContainer.appendChild(dot);
      sellersDots.push(dot);
    }
  };

  const setupSellersClones = () => {
    if (!sellersCardsCount) {
      return;
    }

    const firstClone = sellersOriginalCards[0].cloneNode(true);
    const lastClone = sellersOriginalCards[sellersCardsCount - 1].cloneNode(true);
    sellersTrack.insertBefore(lastClone, sellersOriginalCards[0]);
    sellersTrack.appendChild(firstClone);
    sellersAllCards = Array.from(sellersTrack.children);
  };

  const handleSellersTransitionEnd = () => {
    if (!sellersCardsCount) {
      return;
    }

    const lastCloneIndex = sellersCardsCount + 1;
    if (sellersCurrentIndex === 0) {
      sellersCurrentIndex = sellersCardsCount;
      positionSellersCardByIndex(sellersCurrentIndex, false, sellersHasInteracted ? "center" : "left");
    } else if (sellersCurrentIndex === lastCloneIndex) {
      sellersCurrentIndex = 1;
      positionSellersCardByIndex(sellersCurrentIndex, false, sellersHasInteracted ? "center" : "left");
    }
  };

  const handleSellersResize = () => {
    goToSellersRealIndex(sellersCurrentDot, false, sellersHasInteracted ? "center" : "left");
  };

  setupSellersClones();
  createSellersDots();
  goToSellersRealIndex(0, false, "left");

  sellersTrack.addEventListener("transitionend", handleSellersTransitionEnd);
  window.addEventListener("resize", handleSellersResize);

  sellersSliderCleanup = () => {
    sellersTrack.removeEventListener("transitionend", handleSellersTransitionEnd);
    window.removeEventListener("resize", handleSellersResize);
    sellersTrack.style.transform = "";
    sellersTrack.style.transition = "";
    sellersDotsContainer.innerHTML = "";
    sellersTrack.innerHTML = sellersOriginalMarkup;
    sellersSliderCleanup = null;
  };
};

const destroySellersSlider = () => {
  if (sellersSliderCleanup) {
    sellersSliderCleanup();
  }
};

const handleSellersMediaChange = (event) => {
  if (event.matches) {
    initSellersSlider();
  } else {
    destroySellersSlider();
  }
};

if (sellersViewport && sellersTrack && sellersDotsContainer) {
  handleSellersMediaChange(sellersMediaQuery);
  if (sellersMediaQuery.addEventListener) {
    sellersMediaQuery.addEventListener("change", handleSellersMediaChange);
  } else {
    sellersMediaQuery.addListener(handleSellersMediaChange);
  }
}

const phoneInput = document.querySelector(
  ".sellers_box--modal--body--phone--input"
);
const phoneForm = document.querySelector(
  ".sellers_box--modal--body--phone"
);

if (phoneInput && phoneForm && window.intlTelInput) {
  const iti = intlTelInput(phoneInput, {
    initialCountry: "ua",
    separateDialCode: true,
    utilsScript:
      "https://cdn.jsdelivr.net/npm/intl-tel-input/build/js/utils.js",
  });
  phoneIti = iti;

  const updatePhoneSpacing = () => {
    const itiContainer = phoneInput.closest(".iti");
    if (!itiContainer) {
      return;
    }

    const selected = itiContainer.querySelector(".iti__selected-country-primary");
    if (!selected) {
      return;
    }

    const width = selected.getBoundingClientRect().width;
    itiContainer.style.setProperty("--iti-selected-width", `${width}px`);
  };

  const updatePhoneHasValue = () => {
    const itiContainer = phoneInput.closest(".iti");
    if (!itiContainer) {
      return;
    }

    const hasValue = phoneInput.value.trim().length > 0;
    itiContainer.classList.toggle("iti--has-value", hasValue);
  };

  window.requestAnimationFrame(updatePhoneSpacing);
  window.requestAnimationFrame(updatePhoneHasValue);
  phoneInput.addEventListener("countrychange", () => {
    window.requestAnimationFrame(updatePhoneSpacing);
  });
  phoneInput.addEventListener("input", updatePhoneHasValue);
  phoneInput.addEventListener("blur", updatePhoneHasValue);
  window.addEventListener("resize", updatePhoneSpacing);

  phoneForm.addEventListener("submit", (e) => {
    e.preventDefault();

    if (!iti.isValidNumber()) {
      phoneInput.classList.add("error");
      alert("Введите корректный номер телефона");
      return;
    }

    phoneInput.classList.remove("error");

    phoneInput.value = iti.getNumber();

    console.log("Phone:", phoneInput.value);

  });
}

const lovedReviewPhoneInput = document.querySelector(
  ".loved_review--modal--body--phone--input"
);

if (lovedReviewPhoneInput && window.intlTelInput) {
  const iti = intlTelInput(lovedReviewPhoneInput, {
    initialCountry: "ua",
    separateDialCode: true,
    utilsScript:
      "https://cdn.jsdelivr.net/npm/intl-tel-input/build/js/utils.js",
  });
  lovedReviewPhoneIti = iti;

  const updatePhoneSpacing = () => {
    const itiContainer = lovedReviewPhoneInput.closest(".iti");
    if (!itiContainer) {
      return;
    }

    const selected = itiContainer.querySelector(".iti__selected-country-primary");
    if (!selected) {
      return;
    }

    const width = selected.getBoundingClientRect().width;
    itiContainer.style.setProperty("--iti-selected-width", `${width}px`);
  };

  const updatePhoneHasValue = () => {
    const itiContainer = lovedReviewPhoneInput.closest(".iti");
    if (!itiContainer) {
      return;
    }

    const hasValue = lovedReviewPhoneInput.value.trim().length > 0;
    itiContainer.classList.toggle("iti--has-value", hasValue);
  };

  window.requestAnimationFrame(updatePhoneSpacing);
  window.requestAnimationFrame(updatePhoneHasValue);
  lovedReviewPhoneInput.addEventListener("countrychange", () => {
    window.requestAnimationFrame(updatePhoneSpacing);
  });
  lovedReviewPhoneInput.addEventListener("input", updatePhoneHasValue);
  lovedReviewPhoneInput.addEventListener("blur", updatePhoneHasValue);
  window.addEventListener("resize", updatePhoneSpacing);

}

if (scrollToProductsBtn && productsSection) {
  scrollToProductsBtn.addEventListener('click', () => {
    productsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

if (scrollToHowBtn && howSection) {
  scrollToHowBtn.addEventListener('click', () => {
    howSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}