function setupScrollButton() {
    const scrollContainer = document.querySelector('infinite-scroller[data-test-id="chat-history-container"]');
    const inputContainer = document.querySelector('input-container');

    if (!scrollContainer || !inputContainer) {
        setTimeout(setupScrollButton, 500);
        return;
    }

    const scrollButton = document.createElement('button');
    scrollButton.id = 'scrollToBottomBtn';
    scrollButton.innerHTML = '&#8595;';
    document.body.appendChild(scrollButton);

    function scrollToBottom() {
        scrollContainer.scrollTo({
            top: scrollContainer.scrollHeight,
            behavior: 'smooth'
        });
    }

    function updateButtonState() {
        if (!scrollContainer || !inputContainer) {
            scrollButton.style.display = 'none';
            return;
        }

        const scrollPosition = scrollContainer.scrollTop + scrollContainer.clientHeight;
        const pageHeight = scrollContainer.scrollHeight;
        const threshold = 150;

        if (pageHeight - scrollPosition > threshold) {
            scrollButton.style.display = 'block';
        } else {
            scrollButton.style.display = 'none';
        }

        const inputRect = inputContainer.getBoundingClientRect();

        const buttonTopPosition = inputRect.top - 70;
        const containerCenterX = inputRect.left + inputRect.width / 2;

        scrollButton.style.top = buttonTopPosition + 'px';
        scrollButton.style.left = containerCenterX + 'px';
    }

    scrollButton.addEventListener('click', scrollToBottom);
    scrollContainer.addEventListener('scroll', updateButtonState);
    window.addEventListener('resize', updateButtonState);

    const observer = new MutationObserver(updateButtonState);
    observer.observe(document.body, { childList: true, subtree: true, attributes: true, characterData: true });

    updateButtonState();
}

setTimeout(setupScrollButton, 1500);
