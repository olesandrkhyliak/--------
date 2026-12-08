(function () {
    var burger = document.getElementById('burger'), menu = document.getElementById('menu');
    burger.addEventListener('click', function () {
        var open = menu.classList.toggle('open');
        burger.classList.toggle('open', open);
        burger.setAttribute('aria-expanded', open);
    });
    menu.addEventListener('click', function (e) {
        if (e.target.tagName === 'A') { menu.classList.remove('open'); burger.classList.remove('open'); }
    });

    // Підсвітка активного пункту меню + кнопка "нагору"
    var links = menu.querySelectorAll('a'), toTop = document.getElementById('toTop');
    function onScroll() {
        var y = window.pageYOffset + 120, current = '';
        for (var k = 0; k < links.length; k++) {
            var sec = document.querySelector(links[k].getAttribute('href'));
            if (sec && sec.offsetTop <= y) current = links[k].getAttribute('href');
        }
        for (k = 0; k < links.length; k++) links[k].classList.toggle('active', links[k].getAttribute('href') === current);
        toTop.classList.toggle('show', window.pageYOffset > 400);
    }
    window.addEventListener('scroll', onScroll); onScroll();
    toTop.addEventListener('click', function () { window.scrollTo(0, 0); });

    // Валідація форми та відправка через поштовий клієнт
    var form = document.getElementById('feedbackForm'), status = document.getElementById('form-status');
    var rules = {
        name: function (v) { return v.length >= 2 ? '' : "Введіть ім'я (мінімум 2 символи)"; },
        email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Введіть коректний email'; },
        message: function (v) { return v.length >= 10 ? '' : 'Повідомлення має містити мінімум 10 символів'; }
    };
    function check(field) {
        var msg = rules[field.name](field.value.trim());
        field.classList.toggle('invalid', !!msg);
        field.nextElementSibling.textContent = msg;
        return !msg;
    }
    form.addEventListener('input', function (e) { if (rules[e.target.name]) check(e.target); });
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        var ok = true;
        for (var n in rules) ok = check(form.elements[n]) && ok;
        if (!ok) return;
        var body = 'Ім\'я: ' + form.elements.name.value.trim() + '\nEmail: ' + form.elements.email.value.trim() + '\n\n' + form.elements.message.value.trim();
        window.location.href = 'mailto:office@pnu.edu.ua?subject=' + encodeURIComponent('Звернення з сайту') + '&body=' + encodeURIComponent(body);
        status.style.display = 'block';
        form.reset();
        setTimeout(function () { status.style.display = 'none'; }, 4000);
    });
    // Анімація лічильників статистики
    function countUp(el) {
        var target = parseInt(el.textContent, 10), suffix = el.textContent.replace(/\d+/, ''), cur = 0;
        if (isNaN(target) || target === 1940) return;
        var step = Math.max(1, Math.round(target / 40));
        var t = setInterval(function () {
            cur = Math.min(target, cur + step);
            el.textContent = cur + suffix;
            if (cur === target) clearInterval(t);
        }, 30);
    }

    // Поява секцій при прокрутці (з запасним варіантом для старих браузерів)
    var items = document.querySelectorAll('section:not(.hero) .container');
    if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (en) {
                if (!en.isIntersecting) return;
                en.target.classList.add('visible');
                var nums = en.target.querySelectorAll('.stat-number');
                for (var i = 0; i < nums.length; i++) countUp(nums[i]);
                io.unobserve(en.target);
            });
        }, { threshold: 0.15 });
        for (var i = 0; i < items.length; i++) { items[i].classList.add('reveal'); io.observe(items[i]); }
    }
})();
