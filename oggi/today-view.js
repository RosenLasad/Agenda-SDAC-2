(function(){
  "use strict";

  function byId(id){ return document.getElementById(id); }
  function setText(id, value){
    var el = byId(id);
    if(el) el.textContent = value == null || value === "" ? "—" : value;
  }
  function fillChips(id, items, emptyText){
    var el = byId(id);
    if(!el) return;
    el.innerHTML = "";
    if(!items || !items.length){
      var chip = document.createElement("span");
      chip.className = "todayFoodChip";
      chip.textContent = emptyText || "Sezione pronta";
      el.appendChild(chip);
      return;
    }
    items.forEach(function(item){
      var chip = document.createElement("span");
      chip.className = "todayFoodChip";
      chip.textContent = item;
      el.appendChild(chip);
    });
  }
  function getRelativeLabel(offset){
    if(offset === 0) return "Oggi";
    if(offset === -1) return "Ieri";
    if(offset === 1) return "Domani";
    if(offset < 0) return Math.abs(offset) + " giorni fa";
    return "Tra " + offset + " giorni";
  }

  window.renderTodayView = function(date, options){
    var d = date || new Date();
    var opts = options || {};
    var utils = window.AGENDA_TODAY_UTILS;
    if(!utils) return;
    var editorial = utils.getEditorial(d);
    var person = editorial.person || {};
    var history = editorial.history || {};
    var film = editorial.film || {};
    var craft = editorial.craft || {};
    var quote = editorial.quote || {};

    setText("todayHeroKicker", getRelativeLabel(Number(opts.offset) || 0));
    setText("todayHeroDate", utils.formatFullDate(d));
    setText("todayHeroSubline", editorial.heroSubline || "SDAC · cinema, memoria, visione");

    setText("todayPersonName", person.name);
    setText("todayPersonRole", person.role);
    setText("todayPersonWork", person.work);
    setText("todayPersonCountry", person.country);
    setText("todayPersonYears", person.years);
    setText("todayPersonNote", person.note);

    setText("todayHistoryTitle", history.title);
    setText("todayHistorySubtitle", history.year ? String(history.year) : "Memoria del cinema");
    setText("todayHistoryText", history.text);

    setText("todayFilmTitle", film.title);
    setText("todayFilmSubtitle", film.subtitle);
    setText("todayFilmText", film.text);
    setText("todayFilmWhy", film.why);

    fillChips("todayCraftList", craft.chips, "Tecnica del giorno");
    setText("todayCraftNote", craft.note);

    setText("todayQuoteText", quote.text);
    setText("todayQuoteAuthor", quote.author);
    setText("todayQuoteNote", quote.note);
  };
})();
