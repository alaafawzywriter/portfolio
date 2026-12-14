(function () {
    var buttons = document.querySelectorAll('.pf-post-toggle');
    for (var i = 0; i < buttons.length; i++) {
        buttons[i].addEventListener('click', function () {
            var button = this;
            var body = document.getElementById(button.getAttribute('aria-controls'));
            var isOpen = button.getAttribute('aria-expanded') === 'true';
            var label = button.querySelector('.pf-post-toggle-label');
            var sign = button.querySelector('.pf-post-sign');
            button.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
            if (body) body.hidden = isOpen;
            if (label) label.textContent = isOpen ? button.getAttribute('data-open-label') : button.getAttribute('data-close-label');
            if (sign) sign.textContent = isOpen ? '+' : '\u2212';
        });
    }
})();
