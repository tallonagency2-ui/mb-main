"use strict";

document.addEventListener("DOMContentLoaded", () => {
    /* =====================================================
       1. DỮ LIỆU 20 GIAO DỊCH

       type: "income"  = tiền vào
       type: "outcome" = tiền ra
    ====================================================== */

    const transactions = [
        /* =========================
           NGÀY 04/12/2026
        ========================== */

        
{
    id: "OUT001",
    type: "outcome",
    amount: 12300000,
    date: "2026-12-05",
    time: "18:24:17",
    accountName: "NGUYEN HOANG DUY",
    accountNumber: "583729146",
    description:
        "a7kd92mx41",
    code: "FT26000000048371"
},
{
    id: "IN001",
    type: "income",
    amount: 21000000,
    date: "2026-12-05",
    time: "16:35:27",
    accountName: "HOANG MINH LONG",
    accountNumber: "739284750",
    description:
        "HOANG MINH LONG QAATXM0070 APPMB21 thanh toan",
    code: "FT26197849221026"
},
{
    id: "OUT002",
    type: "outcome",
    amount: 5800000,
    date: "2026-12-04",
    time: "15:37:29",
    accountName: "TRAN THI THAO",
    accountNumber: "72946185",
    description:
        "b8qn53lp62",
    code: "FT26000000062759"
},
{
    id: "IN002",
    type: "income",
    amount: 18600000,
    date: "2026-12-04",
    time: "09:18:52",
    accountName: "TRAN QUOC BAO",
    accountNumber: "582914637",
    description:
        "TRAN QUOC BAO HDFT2089 APPTX11 thanh toan",
    code: "FT26197849221028"
},
{
    id: "IN003",
    type: "income",
    amount: 32500000,
    date: "2026-12-03",
    time: "14:26:17",
    accountName: "LE MINH KHANG",
    accountNumber: "936148275",
    description:
        "LE MINH KHANG KHTT3901 APPMK88 thanh toan",
    code: "FT26197849221030"
},
{
    id: "OUT003",
    type: "outcome",
    amount: 21400000,
    date: "2026-12-03",
    time: "10:12:46",
    accountName: "LE QUOC HUNG",
    accountNumber: "416928573",
    description:
        "x4vm82kt19",
    code: "FT26000000035184"
},
{
    id: "IN004",
    type: "income",
    amount: 9400000,
    date: "2026-12-02",
    time: "08:42:06",
    accountName: "PHAM THU TRANG",
    accountNumber: "617350928",
    description:
        "PHAM THU TRANG DVTR5042 APPPT30 thanh toan",
    code: "FT26197849221032"
},
{
    id: "OUT004",
    type: "outcome",
    amount: 3500000,
    date: "2026-12-01",
    time: "14:58:23",
    accountName: "PHAM NGOC LINH",
    accountNumber: "82647139",
    description:
        "p6hd39qw75",
    code: "FT26000000082946"
},
{
    id: "IN005",
    type: "income",
    amount: 27800000,
    date: "2026-12-01",
    time: "10:57:39",
    accountName: "VO HOANG NAM",
    accountNumber: "493816275",
    description:
        "VO HOANG NAM HDVN6207 APPNM14 thanh toan",
    code: "FT26197849221034"
},
{
    id: "OUT005",
    type: "outcome",
    amount: 28700000,
    date: "2026-11-30",
    time: "09:46:15",
    accountName: "VO THANH TUNG",
    accountNumber: "935182764",
    description:
        "m2zr67bn48",
    code: "FT26000000019635"
},
{
    id: "IN006",
    type: "income",
    amount: 12300000,
    date: "2026-11-30",
    time: "07:54:21",
    accountName: "BUI NGOC HAN",
    accountNumber: "375194826",
    description:
        "BUI NGOC HAN TCNH4418 APPHN53 thanh toan",
    code: "FT26197849221036"
},
{
    id: "IN007",
    type: "income",
    amount: 35100000,
    date: "2026-11-29",
    time: "12:16:48",
    accountName: "DOAN QUANG HUY",
    accountNumber: "514738269",
    description:
        "DOAN QUANG HUY CNQH7721 APPHY67 thanh toan",
    code: "FT26197849221038"
},
{
    id: "OUT006",
    type: "outcome",
    amount: 9650000,
    date: "2026-11-28",
    time: "21:32:58",
    accountName: "BUI ANH TUAN",
    accountNumber: "371845926",
    description:
        "k9ta41vx83",
    code: "FT26000000057428"
},

{
    id: "OUT006",
    type: "outcome",
    amount: 25,001,000,
    date: "2026-11-28",
    time: "19:28:13",
    accountName: "VU HOANG MINH",
    accountNumber: "24619671",
    description:
        "chuyen khoan XT43202035",
    code: "FT26000000057428"
},

 {
    id: "OUT006",
    type: "outcome",
    amount: 7300000,
    date: "2026-11-28",
    time: "17:32:58",
    accountName: "BUI ANH TUAN",
    accountNumber: "371845926",
    description:
        "k9ta41vx83",
    code: "FT26000000057428"
},       
        
{
    id: "OUT007",
    type: "outcome",
    amount: 16700000,
    date: "2026-11-27",
    time: "11:08:37",
    accountName: "DO MINH TRI",
    accountNumber: "64829137",
    description:
        "w5gb72jd16",
    code: "FT26000000093817"
},
{
    id: "IN008",
    type: "income",
    amount: 15700000,
    date: "2026-11-27",
    time: "09:33:14",
    accountName: "PHAN TIEN DUNG",
    accountNumber: "806492175",
    description:
        "PHAN TIEN DUNG PDDH5182 APPDG26 thanh toan",
    code: "FT26197849221040"
},
{
    id: "OUT008",
    type: "outcome",
    amount: 4200000,
    date: "2026-11-25",
    time: "20:19:42",
    accountName: "PHAN THI YEN",
    accountNumber: "192763854",
    description:
        "n3cf85rs29",
    code: "FT26000000046283"
},
{
    id: "IN009",
    type: "income",
    amount: 8200000,
    date: "2026-11-25",
    time: "18:22:09",
    accountName: "NGO THI MAI",
    accountNumber: "639175284",
    description:
        "NGO THI MAI NTMH3024 APPMI19 thanh toan",
    code: "FT26197849221042"
},
{
    id: "OUT009",
    type: "outcome",
    amount: 33500000,
    date: "2026-11-23",
    time: "13:54:06",
    accountName: "NGO VAN HIEU",
    accountNumber: "857193462",
    description:
        "d8ql26hy51",
    code: "FT26000000071592"
},
{
    id: "IN010",
    type: "income",
    amount: 36800000,
    date: "2026-11-23",
    time: "10:56:18",
    accountName: "VU DUC ANH",
    accountNumber: "195846372",
    description:
        "VU DUC ANH TTDA8830 APPAN42 thanh toan",
    code: "FT26197849221044"
},
{
    id: "OUT010",
    type: "outcome",
    amount: 7800000,
    date: "2026-11-22",
    time: "08:36:51",
    accountName: "VU THANH SON",
    accountNumber: "29481675",
    description:
        "r7xp49mk63",
    code: "FT26000000028641"
},
{
    id: "IN011",
    type: "income",
    amount: 4700000,
    date: "2026-11-21",
    time: "15:39:07",
    accountName: "HO THI NGOC",
    accountNumber: "864203719",
    description:
        "HO THI NGOC DVNG1906 APPHC71 thanh toan",
    code: "FT26197849221046"
},
{
    id: "OUT011",
    type: "outcome",
    amount: 14200000,
    date: "2026-11-20",
    time: "16:21:39",
    accountName: "HO QUANG VINH",
    accountNumber: "763529418",
    description:
        "v4as91tn37",
    code: "FT26000000065389"
},
{
    id: "OUT012",
    type: "outcome",
    amount: 25000000,
    date: "2026-11-18",
    time: "17:15:29",
    accountName: "NGUYEN VAN BAN",
    accountNumber: "8899860730",
    description:
        "NGUYENTU3F9M1L",
    code: "FT26000000084726"
},
{
    id: "IN012",
    type: "income",
    amount: 22900000,
    date: "2026-11-18",
    time: "09:27:34",
    accountName: "DINH VAN PHUC",
    accountNumber: "671925438",
    description:
        "DINH VAN PHUC DHPF8124 APPPC59 thanh toan",
    code: "FT26197849221048"
},

    ];


    /* =====================================================
       2. LẤY CÁC ELEMENT TRONG HTML
    ====================================================== */

    const backButton =
        document.getElementById(
            "transactionBackButton"
        );

    const homeButton =
        document.getElementById(
            "transactionHomeButton"
        );

    const copyButton =
        document.getElementById(
            "copyAccountButton"
        );

    const accountNumber =
        document.getElementById(
            "accountDetailNumber"
        );

    const copyToast =
        document.getElementById(
            "copyToast"
        );

    const defaultButton =
        document.getElementById(
            "defaultAccountButton"
        );

    const fromInput =
        document.getElementById(
            "fromDateInput"
        );

    const toInput =
        document.getElementById(
            "toDateInput"
        );

    const fromText =
        document.getElementById(
            "fromDateText"
        );

    const toText =
        document.getElementById(
            "toDateText"
        );

    const queryButton =
        document.getElementById(
            "transactionQueryButton"
        );

    const history =
        document.getElementById(
            "transactionHistory"
        );


    /* Bottom sheet */

    const overlay =
        document.getElementById(
            "transactionSheetOverlay"
        );

    const sheet =
        document.getElementById(
            "transactionSheet"
        );

    const dragArea =
        document.getElementById(
            "transactionSheetDragArea"
        );

    const sheetIcon =
        document.getElementById(
            "sheetIcon"
        );

    const sheetAmount =
        document.getElementById(
            "sheetAmount"
        );

    const sheetDirectionTitle =
        document.getElementById(
            "sheetDirectionTitle"
        );
const sheetFromSection =
    document.getElementById(
        "sheetFromSection"
    );

const sheetFromAccountName =
    document.getElementById(
        "sheetFromAccountName"
    );

const sheetFromAccountNumber =
    document.getElementById(
        "sheetFromAccountNumber"
    );
    const sheetAccountName =
        document.getElementById(
            "sheetAccountName"
        );

    const sheetAccountNumber =
        document.getElementById(
            "sheetAccountNumber"
        );

    const sheetContent =
        document.getElementById(
            "sheetContent"
        );

    const sheetTime =
        document.getElementById(
            "sheetTime"
        );

    const sheetCode =
        document.getElementById(
            "sheetCode"
        );

    const traceButton =
        document.getElementById(
            "traceButton"
        );


    /* =====================================================
       3. BIẾN TRẠNG THÁI
    ====================================================== */

    let copyToastTimer = null;

    let isDefaultAccount = true;

    let sheetStartY = 0;
    let sheetCurrentY = 0;
    let isSheetDragging = false;

    const sheetCloseThreshold = 110;


    /* =====================================================
       4. HÀM ĐỊNH DẠNG TIỀN VÀ NGÀY
    ====================================================== */

   const moneyFormatter =
    new Intl.NumberFormat("en-US");

function formatMoney(value) {
    return `${moneyFormatter.format(value)} VND`;
}

    function formatDate(dateString) {
        if (!dateString) {
            return "";
        }

        const [year, month, day] =
            dateString.split("-");

        return `${day}/${month}/${year}`;
    }

    function formatDateTime(item) {
        return `${formatDate(item.date)} ${item.time}`;
    }

    function getTransactionSign(item) {
        return item.type === "income"
            ? "+"
            : "-";
    }


    /* =====================================================
       5. NHÓM GIAO DỊCH THEO NGÀY
    ====================================================== */

    function groupTransactionsByDate(items) {
        return items.reduce(
            (groups, transaction) => {
                if (!groups[transaction.date]) {
                    groups[transaction.date] = [];
                }

                groups[transaction.date].push(
                    transaction
                );

                return groups;
            },
            {}
        );
    }


    /* =====================================================
       6. TẠO MỘT DÒNG GIAO DỊCH
    ====================================================== */

    function createTransactionItem(item) {
        const isIncome =
            item.type === "income";

        const transactionItem =
            document.createElement("article");

        transactionItem.className =
            "transaction-item";

        transactionItem.tabIndex = 0;

        transactionItem.setAttribute(
            "role",
            "button"
        );

        transactionItem.setAttribute(
            "aria-label",
            isIncome
                ? `Xem giao dịch nhận ${formatMoney(item.amount)}`
                : `Xem giao dịch trừ ${formatMoney(item.amount)}`
        );

        transactionItem.dataset.transactionId =
            item.id;

        transactionItem.innerHTML = `
            <span
                   class="transaction-type-icon ${
        isIncome ? "income-icon" : "outcome-icon"
    }"
>

    <img
        src="${
            isIncome
                ? "./img/icon-income.png"
                : "./img/icon-outcome.png"
        }"
        class="${
            isIncome
                ? "transaction-income-icon-img"
                : "transaction-outcome-icon-img"
        }"
        alt=""
        draggable="false"
    >
            </span>

            <div class="transaction-information">

                <div class="transaction-primary-row">

                    <span class="transaction-type">
                        ${
                            isIncome
                                ? "TIỀN VÀO"
                                : "TIỀN RA"
                        }
                    </span>

                    <strong
                        class="transaction-amount ${
                            isIncome
                                ? "income"
                                : ""
                        }"
                    >
                        ${getTransactionSign(item)}${formatMoney(item.amount)}
                    </strong>

                </div>

                <div class="transaction-secondary-row">

                    <div class="transaction-description">

                        <p>
                            ${item.accountName}
                        </p>

                      <span>
    ${cutDescription(item.description)}
    function cutDescription(text, maxLength = 38) {
    if (!text) return "";

    if (text.length <= maxLength) {
        return text;
    }

    return text.substring(0, maxLength) + ",,,";
}
</span>

                    </div>

                    <time>
                        ${item.time.slice(0, 5)}
                    </time>

                </div>

            </div>
        `;

        transactionItem.addEventListener(
            "click",
            () => {
                openTransactionSheet(item);
            }
        );

        transactionItem.addEventListener(
            "keydown",
            (event) => {
                if (
                    event.key !== "Enter" &&
                    event.key !== " "
                ) {
                    return;
                }

                event.preventDefault();

                openTransactionSheet(item);
            }
        );

        return transactionItem;
    }


    /* =====================================================
       7. HIỂN THỊ DANH SÁCH GIAO DỊCH
    ====================================================== */

    function renderTransactions(items) {
        if (!history) {
            return;
        }

        history.innerHTML = "";

        if (!items.length) {
            history.innerHTML = `
                <div class="transaction-empty">
                    <i class="bx bx-receipt"></i>

                    <p>
                        Không có giao dịch trong khoảng thời gian này
                    </p>
                </div>
            `;

            return;
        }

        const groupedTransactions =
            groupTransactionsByDate(items);

        const sortedDates =
            Object.keys(groupedTransactions)
                .sort(
                    (dateA, dateB) =>
                        dateB.localeCompare(dateA)
                );

        sortedDates.forEach((date) => {
            const dayCard =
                document.createElement("article");

            dayCard.className =
                "transaction-day-card";

            const dayHeader =
                document.createElement("header");

            dayHeader.className =
                "transaction-day-header";

            dayHeader.innerHTML = `
                <h3>${formatDate(date)}</h3>
            `;

            const transactionList =
                document.createElement("div");

            transactionList.className =
                "transaction-list";

            groupedTransactions[date]
                .sort((itemA, itemB) => {
                    return itemB.time.localeCompare(
                        itemA.time
                    );
                })
                .forEach((transaction) => {
                    transactionList.appendChild(
                        createTransactionItem(
                            transaction
                        )
                    );
                });

            dayCard.append(
                dayHeader,
                transactionList
            );

            history.appendChild(dayCard);
        });
    }


    /* =====================================================
       8. MỞ BOTTOM SHEET
    ====================================================== */

function openTransactionSheet(item) {
    if (!overlay || !sheet) {
        console.error(
            "Không tìm thấy bottom sheet giao dịch"
        );

        return;
    }

    const isIncome =
        item.type === "income";


    /* ICON */

    if (sheetIcon) {
        sheetIcon.innerHTML = `
            <img
                src="${
                    isIncome
                        ? "./img/icon-income1.png"
                        : "./img/outcome1.png"
                }"
                class="${
                    isIncome
                        ? "transaction-sheet-income-icon-img"
                        : "transaction-sheet-outcome-icon-img"
                }"
                alt=""
                draggable="false"
            >
        `;
    }


    /* SỐ TIỀN — BẠN ĐANG THIẾU ĐOẠN NÀY */

    if (sheetAmount) {
        sheetAmount.textContent =
            formatMoney(item.amount);
    }


    /* PHẦN CHUYỂN KHOẢN */

    if (isIncome) {
        if (sheetFromSection) {
            sheetFromSection.hidden = true;
        }

        if (sheetDirectionTitle) {
            sheetDirectionTitle.textContent =
                "Chuyển khoản đến";
        }

        if (sheetAccountName) {
            sheetAccountName.textContent =
                item.accountName;
        }

        if (sheetAccountNumber) {
            sheetAccountNumber.textContent =
                item.accountNumber;
        }
    } else {
        if (sheetFromSection) {
            sheetFromSection.hidden = false;
        }

        const currentAccountName =
            document.querySelector(
                ".account-owner-name"
            )?.textContent.trim() ||
            "HOANG DUY THANG";

        const currentAccountNumber =
            document.getElementById(
                "accountDetailNumber"
            )?.textContent.trim() ||
            "0051000548028";

        if (sheetFromAccountName) {
            sheetFromAccountName.textContent =
                currentAccountName;
        }

        if (sheetFromAccountNumber) {
            sheetFromAccountNumber.textContent =
                currentAccountNumber;
        }

        if (sheetDirectionTitle) {
            sheetDirectionTitle.textContent =
                "Chuyển khoản đến";
        }

        if (sheetAccountName) {
            sheetAccountName.textContent =
                item.accountName;
        }

        if (sheetAccountNumber) {
            sheetAccountNumber.textContent =
                item.accountNumber;
        }
    }

    if (sheetContent) {
        sheetContent.textContent =
            item.description;
    }

    if (sheetTime) {
        sheetTime.textContent =
            formatDateTime(item);
    }

    if (sheetCode) {
        sheetCode.textContent =
            item.code;
    }

    if (traceButton) {
        traceButton.hidden = isIncome;
    }

    sheet.style.transform = "";
    sheet.style.transition = "";
    overlay.style.opacity = "";

    document.body.classList.add(
        "transaction-sheet-open"
    );

    overlay.classList.add(
        "is-visible"
    );

    sheet.classList.add(
        "is-open"
    );

    overlay.setAttribute(
        "aria-hidden",
        "false"
    );

    sheet.setAttribute(
        "aria-hidden",
        "false"
    );
}

    /* =====================================================
       9. ĐÓNG BOTTOM SHEET
    ====================================================== */

    function closeTransactionSheet() {
        if (!overlay || !sheet) {
            return;
        }

        overlay.classList.remove(
            "is-visible"
        );

        sheet.classList.remove(
            "is-open"
        );

        overlay.setAttribute(
            "aria-hidden",
            "true"
        );

        sheet.setAttribute(
            "aria-hidden",
            "true"
        );

        document.body.classList.remove(
            "transaction-sheet-open"
        );

        overlay.style.opacity = "";

        sheet.style.transform = "";
        sheet.style.transition = "";
    }


    /* =====================================================
       10. LỌC GIAO DỊCH THEO NGÀY
    ====================================================== */

    function filterTransactionsByDate() {
        const fromDate =
            fromInput?.value;

        const toDate =
            toInput?.value;

        if (!fromDate || !toDate) {
            renderTransactions(transactions);
            return;
        }

        if (fromDate > toDate) {
            alert(
                "Ngày bắt đầu không được lớn hơn ngày kết thúc."
            );

            return;
        }

        const filteredTransactions =
            transactions.filter(
                (transaction) => {
                    return (
                        transaction.date >= fromDate &&
                        transaction.date <= toDate
                    );
                }
            );

        renderTransactions(
            filteredTransactions
        );

        window.setTimeout(() => {
            history?.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }, 50);
    }


    /* =====================================================
       11. NÚT QUAY LẠI VÀ TRANG CHỦ
    ====================================================== */

    backButton?.addEventListener(
        "click",
        () => {
            if (window.history.length > 1) {
                window.history.back();
                return;
            }

            window.location.href =
                "./account.html";
        }
    );

    homeButton?.addEventListener(
        "click",
        () => {
            window.location.href =
                "./home.html";
        }
    );


    /* =====================================================
       12. SAO CHÉP SỐ TÀI KHOẢN
    ====================================================== */

    function showCopyToast() {
        if (!copyToast) {
            return;
        }

        window.clearTimeout(
            copyToastTimer
        );

        copyToast.classList.add(
            "is-visible"
        );

        copyToastTimer =
            window.setTimeout(() => {
                copyToast.classList.remove(
                    "is-visible"
                );
            }, 1600);
    }

    async function copyAccountNumber() {
        const value =
            accountNumber?.textContent.trim();

        if (!value) {
            return;
        }

        try {
            await navigator.clipboard.writeText(
                value
            );

            showCopyToast();
        } catch (error) {
            const temporaryInput =
                document.createElement(
                    "textarea"
                );

            temporaryInput.value = value;

            temporaryInput.setAttribute(
                "readonly",
                ""
            );

            temporaryInput.style.position =
                "fixed";

            temporaryInput.style.opacity =
                "0";

            document.body.appendChild(
                temporaryInput
            );

            temporaryInput.select();

            document.execCommand("copy");

            temporaryInput.remove();

            showCopyToast();
        }
    }

    copyButton?.addEventListener(
        "click",
        copyAccountNumber
    );


    /* =====================================================
       13. CHỌN TÀI KHOẢN MẶC ĐỊNH
    ====================================================== */

    function updateDefaultAccountButton() {
        if (!defaultButton) {
            return;
        }

        defaultButton.classList.toggle(
            "is-selected",
            isDefaultAccount
        );

        defaultButton.textContent =
            isDefaultAccount
                ? "Đã chọn"
                : "Chọn";
    }

    defaultButton?.addEventListener(
        "click",
        () => {
            isDefaultAccount =
                !isDefaultAccount;

            updateDefaultAccountButton();
        }
    );


    /* =====================================================
       14. CẬP NHẬT NGÀY HIỂN THỊ
    ====================================================== */

    fromInput?.addEventListener(
        "change",
        () => {
            if (!fromText) {
                return;
            }

            fromText.textContent =
                formatDate(
                    fromInput.value
                );
        }
    );

    toInput?.addEventListener(
        "change",
        () => {
            if (!toText) {
                return;
            }

            toText.textContent =
                formatDate(
                    toInput.value
                );
        }
    );


    /* =====================================================
       15. NÚT TRUY VẤN
    ====================================================== */

    queryButton?.addEventListener(
        "click",
        filterTransactionsByDate
    );


    /* =====================================================
       16. BẤM NỀN TỐI ĐỂ ĐÓNG SHEET
    ====================================================== */

    overlay?.addEventListener(
        "click",
        closeTransactionSheet
    );


    /* =====================================================
       17. NHẤN ESC ĐỂ ĐÓNG SHEET
    ====================================================== */

    document.addEventListener(
        "keydown",
        (event) => {
            if (
                event.key === "Escape" &&
                sheet?.classList.contains(
                    "is-open"
                )
            ) {
                closeTransactionSheet();
            }
        }
    );


    /* =====================================================
       18. KÉO SHEET XUỐNG ĐỂ ĐÓNG
    ====================================================== */

    dragArea?.addEventListener(
        "touchstart",
        (event) => {
            if (!event.touches.length) {
                return;
            }

            sheetStartY =
                event.touches[0].clientY;

            sheetCurrentY =
                sheetStartY;

            isSheetDragging = true;

            if (sheet) {
                sheet.style.transition =
                    "none";
            }
        },
        {
            passive: true
        }
    );

    dragArea?.addEventListener(
        "touchmove",
        (event) => {
            if (
                !isSheetDragging ||
                !event.touches.length ||
                !sheet
            ) {
                return;
            }

            sheetCurrentY =
                event.touches[0].clientY;

            const dragDistance =
                Math.max(
                    0,
                    sheetCurrentY -
                        sheetStartY
                );

            sheet.style.transform =
                `translate3d(0, ${dragDistance}px, 0)`;

            if (overlay) {
                overlay.style.opacity =
                    String(
                        Math.max(
                            0.25,
                            1 -
                                dragDistance /
                                    420
                        )
                    );
            }
        },
        {
            passive: true
        }
    );

    dragArea?.addEventListener(
        "touchend",
        () => {
            if (
                !isSheetDragging ||
                !sheet
            ) {
                return;
            }

            isSheetDragging = false;

            const dragDistance =
                sheetCurrentY -
                sheetStartY;

            if (overlay) {
                overlay.style.opacity = "";
            }

            if (
                dragDistance >=
                sheetCloseThreshold
            ) {
                closeTransactionSheet();
                return;
            }

            sheet.style.transition =
                "transform 240ms ease";

            sheet.style.transform =
                "translate3d(0, 0, 0)";

            window.setTimeout(() => {
                sheet.style.transition = "";
                sheet.style.transform = "";
            }, 250);
        }
    );


    /* =====================================================
       19. KHỞI TẠO TRANG
    ====================================================== */

    updateDefaultAccountButton();

    renderTransactions(
        transactions
    );
});
function cutDescription(text, maxLength = 38) {
    if (!text) return "";

    if (text.length <= maxLength) {
        return text;
    }

    return text.substring(0, maxLength) + ",,,";
}
