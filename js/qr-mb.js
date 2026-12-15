document.addEventListener('DOMContentLoaded', function () {

    const tabs = document.querySelectorAll('.qr-tab');

    const toast = document.getElementById('toast');

    const backButton = document.getElementById('backButton');

    let toastTimer;


    function showToast(message) {

        clearTimeout(toastTimer);

        toast.textContent = message;

        toast.hidden = false;

        toastTimer = setTimeout(function () {

            toast.hidden = true;

        }, 1500);

    }


    /* CHUYỂN TAB */

    tabs.forEach(function (tab) {

        tab.addEventListener('click', function () {

            if (tab.dataset.tab === 'payment') {

                showToast('QR thanh toán - chức năng demo');

                return;

            }

            tabs.forEach(function (item) {

                item.classList.remove('active');

            });

            tab.classList.add('active');

        });

    });


    /* QUAY LẠI */

    backButton.addEventListener('click', function () {

        window.history.back();

    });


    /* CÁC CHỨC NĂNG DEMO */

    document.querySelectorAll('.demo-action').forEach(function (button) {

        button.addEventListener('click', function () {

            showToast('Chức năng minh họa');

        });

    });

});