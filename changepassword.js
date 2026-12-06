const saveButton = document.getElementById('saveButton') || document.querySelector('.saveButton');

if (saveButton) {
    saveButton.addEventListener('click', function() {
        const emailInput = document.getElementById('email');
        const oldPasswordInput = document.getElementById('oldPassword');
        const newPasswordInput = document.getElementById('newPassword');
        const confirmNewPasswordInput = document.getElementById('confirmNewPassword');

        if (!emailInput || !oldPasswordInput || !newPasswordInput || !confirmNewPasswordInput) {
            return;
        }

        const email = emailInput.value.trim();
        const oldPassword = oldPasswordInput.value;
        const newPassword = newPasswordInput.value;
        const confirmNewPassword = confirmNewPasswordInput.value;

        if (!email || !oldPassword || !newPassword || !confirmNewPassword) {
            alert('Vyplňte prosím všechna pole.');
            return;
        }

        if (newPassword !== confirmNewPassword) {
            alert('Nová hesla se neshodují.');
            return;
        }

        alert('Heslo bylo úspěšně změněno.');

        oldPasswordInput.value = '';
        newPasswordInput.value = '';
        confirmNewPasswordInput.value = '';
    });
}
