"use strict";

document.addEventListener("DOMContentLoaded", () => {
    /* =====================================================
       1. DỮ LIỆU 20 GIAO DỊCH

       type: "income"  = tiền vào
       type: "outcome" = tiền ra
    ====================================================== */

    const transactions = [
        /* =========================
           NGÀY 30/12/2026
        ========================== */

{
        id: "OUT005",
        type: "outcome",
        amount: 11000000,
        date: "2026-12-30",
        time: "08:41:33",
        accountName: "PHAM QUOC THAO",
        accountNumber: "000468608",
        description: "Thanh toan tien hang 1107",
        code: "FT00000074523027"
    },

{
        id: "OUT016",
        type: "outcome",
        amount: 7500000,
        date: "2026-12-30",
        time: "06:14:43",
        accountName: "DO THANH SON",
        accountNumber: "000361683",
        description: "Thanh toan tien hang 1361",
        code: "FT00000021462527"
    },

  // NGAY 29/12/2026
    {
        id: "OUT016",
        type: "outcome",
        amount: 14000000,
        date: "2026-12-29",
        time: "20:14:43",
        accountName: "DO THANH SON",
        accountNumber: "000361683",
        description: "Thanh toan tien hang 1361",
        code: "FT00000021462527"
    },
    {
        id: "IN007",
        type: "income",
        amount: 22400000,
        date: "2026-12-29",
        time: "11:04:03",
        accountName: "PHAN VAN AN",
        accountNumber: "000804837",
        description: "Thanh toan don hang 1385",
        code: "FT00000029874375"
    },
    {
        id: "IN008",
        type: "income",
        amount: 5000000,
        date: "2026-12-29",
        time: "09:35:18",
        accountName: "VU HOANG PHUC",
        accountNumber: "000472558",
        description: "Nhan tien ho tro 1392",
        code: "FT00000016566568"
    },
// NGAY 28/12/2026
    {
        id: "OUT012",
        type: "outcome",
        amount: 9000000,
        date: "2026-12-28",
        time: "17:43:21",
        accountName: "DINH THI AN",
        accountNumber: "000897761",
        description: "Thanh toan hop dong 1269",
        code: "FT00000061079440"
    },
    {
        id: "OUT013",
        type: "outcome",
        amount: 50000000,
        date: "2026-12-28",
        time: "14:58:22",
        accountName: "TRAN QUAN NGOC",
        accountNumber: "28973311",
        description: "TAN THI TUONG LAI chuyen",
        code: "FT00000083223155"
    },
    {
        id: "IN005",
        type: "income",
        amount: 11000000,
        date: "2026-12-28",
        time: "10:25:53",
        accountName: "TRINH HOANG LONG",
        accountNumber: "000381509",
        description: "Chuyen khoan tien coc 1300",
        code: "FT00000091308159"
    },

  // NGAY 27/12/2026
    {
        id: "OUT016",
        type: "outcome",
        amount: 45160000,
        date: "2026-12-27",
        time: "23:14:43",
        accountName: "DO THANH SON",
        accountNumber: "000361683",
        description: "Thanh toan tien hang 1361",
        code: "FT00000021462527"
    },
    {
        id: "IN007",
        type: "income",
        amount: 76950000,
        date: "2026-12-27",
        time: "23:04:03",
        accountName: "PHAN VAN AN",
        accountNumber: "000804837",
        description: "Thanh toan don hang 1385",
        code: "FT00000029874375"
    },
    {
        id: "IN008",
        type: "income",
        amount: 17720000,
        date: "2026-12-27",
        time: "22:35:18",
        accountName: "VU HOANG PHUC",
        accountNumber: "000472558",
        description: "Nhan tien ho tro 1392",
        code: "FT00000016566568"
    },
    {
        id: "OUT017",
        type: "outcome",
        amount: 25001000,
        date: "2026-12-27",
        time: "19:28:13",
        accountName: "VU HOANG MINH",
        accountNumber: "24619671",
        description: " chuyen khoan XT43202035",
        code: "FT00000060875431"
    },        
 // NGAY 26/11/2026
    {
        id: "OUT031",
        type: "outcome",
        amount: 51920000,
        date: "2026-11-26",
        time: "18:18:53",
        accountName: "DINH HOANG MAI",
        accountNumber: "000639492",
        description: "Thanh toan tien hang 1948",
        code: "FT00000080363126"
    },
    {
        id: "IN026",
        type: "income",
        amount: 41740000,
        date: "2026-11-26",
        time: "14:07:28",
        accountName: "PHAN MINH HIEU",
        accountNumber: "000776255",
        description: "Tien hang dot 2 1962",
        code: "FT00000043384306"
    },
        
 // NGAY 25/12/2026
        
{
        id: "OUT008",
        type: "outcome",
        amount: 21000000,
        date: "2026-12-25",
        time: "07:23:10",
        accountName: "NGUYEN NHAT DAT",
        accountNumber: "000186572",
        description: "chuyen tien VG35485205",
        code: "FT00000093773861"
    },

{
        id: "OUT008",
        type: "outcome",
        amount: 50000000,
        date: "2026-12-25",
        time: "00:25:32",
        accountName: "NGUYEN VAN NGOC",
        accountNumber: "41634537",
        description: "KHOAN1456EFJJ",
        code: "FT00000093773861"
    },

 // NGAY 24/12/2026

{
        id: "OUT008",
        type: "outcome",
        amount: 5000000,
        date: "2026-12-24",
        time: "21:39:23",
        accountName: "CAO THI MY NHUNG",
        accountNumber: "80003900764",
        description: "1798123101142459023",
        code: "FT00000093773861"
    },
        
{
        id: "IN001",
        type: "income",
        amount: 15000000,
        date: "2026-12-24",
        time: "20:37:54",
        accountName: "VO THANH AN",
        accountNumber: "000238830",
        description: "Chuyen khoan tien coc 1069",
        code: "FT00000057191575"
    },

     {
        id: "IN001",
        type: "income",
        amount: 10000000,
        date: "2026-12-24",
        time: "17:23:31",
        accountName: "LE HOAI DUC",
        accountNumber: "000238830",
        description: "Chuyen khoan tien coc 1069",
        code: "FT00000057191575"
    },   
     
    {
        id: "OUT009",
        type: "outcome",
        amount: 50000000,
        date: "2026-12-24",
        time: "16:06:54",
        accountName: "CHEN TZU MEI",
        accountNumber: "8829697899",
        description: "NGUYEN2YP2QJQ",
        code: "FT00000074280888"
    },
        
      // NGAY 23/12/2026          
               
        {
        id: "IN001",
        type: "income",
        amount: 9200000,
        date: "2026-12-23",
        time: "23:46:54",
        accountName: "VO THANH AN",
        accountNumber: "000238830",
        description: "Chuyen khoan tien coc 1069",
        code: "FT00000057191575"
    },
    
        
{
        id: "OUT005",
        type: "outcome",
        amount: 5000000,
        date: "2026-12-23",
        time: "16:16:24",
        accountName: "LE BA MINH",
        accountNumber: "382764392",
        description: "RC5637021141",
        code: "FT00000074523027"
    },
   


{
        id: "IN001",
        type: "income",
        amount: 7000000,
        date: "2026-12-23",
        time: "08:50:01",
        accountName: "VO THANH AN",
        accountNumber: "000238830",
        description: "Chuyen khoan tien coc 1069",
        code: "FT00000057191575"
    },


{
        id: "IN001",
        type: "income",
        amount: 3200000,
        date: "2026-12-23",
        time: "08:47:48",
        accountName: "VO THANH AN",
        accountNumber: "000238830",
        description: "Chuyen khoan tien coc 1069",
        code: "FT00000057191575"
    },
        
{
        id: "OUT001",
        type: "outcome",
        amount: 20000000,
        date: "2026-12-23",
        time: "00:02:24",
        accountName: "NGUYEN VAN NGOC",
        accountNumber: "41634537",
        description: "PETYEU2yjvw527",
        code: "FT00000096527710"
    },
        
    // NGAY 22/12/2026
    {
        id: "IN001",
        type: "income",
        amount: 4610000,
        date: "2026-12-22",
        time: "22:14:26",
        accountName: "VO THANH AN",
        accountNumber: "000238830",
        description: "Chuyen khoan tien coc 1069",
        code: "FT00000057191575"
    },
    {
        id: "IN002",
        type: "income",
        amount: 14000000,
        date: "2026-12-22",
        time: "19:47:39",
        accountName: "BUI VAN QUAN",
        accountNumber: "000330339",
        description: "Thanh toan cong no 1100",
        code: "FT00000064149447"
    },

        {
        id: "OUT005",
        type: "outcome",
        amount: 13000000,
        date: "2026-12-22",
        time: "15:03:17",
        accountName: "TRAN QUAN NGOC",
        accountNumber: "28973311",
        description: "FD4667124760",
        code: "FT00000074523027"
    },

{
        id: "OUT005",
        type: "outcome",
        amount: 21400000,
        date: "2026-12-22",
        time: "07:35:23",
        accountName: "HUYNH VAN NHIEU",
        accountNumber: "27187321",
        description: "CHUNG HAI TIEN LUAT chuyen tien",
        code: "FT00000071736252"
    },
        
    // NGAY 21/12/2026
    {
        id: "OUT005",
        type: "outcome",
        amount: 2900000,
        date: "2026-12-21",
        time: "20:16:20",
        accountName: "PHAM QUOC THAO",
        accountNumber: "000468608",
        description: "Thanh toan tien hang 1107",
        code: "FT00000074523027"
    },
    {
        id: "OUT006",
        type: "outcome",
        amount: 40000000,
        date: "2026-12-21",
        time: "19:39:37",
        accountName: "HUYNH VAN NHIEU",
        accountNumber: "27187321",
        description: "KZ8891427768",
        code: "FT00000048244513"
    },
    {
        id: "OUT007",
        type: "outcome",
        amount: 14000000,
        date: "2026-12-21",
        time: "16:41:02",
        accountName: "HUYNH VAN NHIEU",
        accountNumber: "27187321",
        description: "KK274JWV",
        code: "FT00000080765365"
    },

    // NGAY 20/12/2026
    {
        id: "OUT008",
        type: "outcome",
        amount: 36520000,
        date: "2026-12-20",
        time: "17:04:05",
        accountName: "NGUYEN NHAT DAT",
        accountNumber: "000186572",
        description: "Thanh toan hoa don 1165",
        code: "FT00000093773861"
    },
    {
        id: "OUT009",
        type: "outcome",
        amount: 18170000,
        date: "2026-12-20",
        time: "16:22:29",
        accountName: "LE NHAT VINH",
        accountNumber: "000104750",
        description: "Thanh toan dich vu 1185",
        code: "FT00000074280888"
    },
    {
        id: "IN003",
        type: "income",
        amount: 11350000,
        date: "2026-12-20",
        time: "11:08:38",
        accountName: "DO NGOC NAM",
        accountNumber: "000140371",
        description: "Thanh toan dich vu 1199",
        code: "FT00000023278212"
    },
    {
        id: "OUT010",
        type: "outcome",
        amount: 16700000,
        date: "2026-12-20",
        time: "08:17:44",
        accountName: "PHAM THI HIEN",
        accountNumber: "28386781",
        description: "PG4765943916",
        code: "FT00000044398334"
    },

    // NGAY 19/12/2026
    {
        id: "IN004",
        type: "income",
        amount: 30360000,
        date: "2026-12-19",
        time: "22:28:51",
        accountName: "NGUYEN THI VINH",
        accountNumber: "000964452",
        description: "Thanh toan hop dong 1229",
        code: "FT00000020833475"
    },
    {
        id: "OUT011",
        type: "outcome",
        amount: 35000000,
        date: "2026-12-19",
        time: "12:33:37",
        accountName: "TRAN TUAN ANH",
        accountNumber: "411689506",
        description: "chuyen tien abd6erlq",
        code: "FT00000014625385"
    },

    // NGAY 18/12/2026
    {
        id: "OUT012",
        type: "outcome",
        amount: 29110000,
        date: "2026-12-18",
        time: "17:05:43",
        accountName: "DINH THI AN",
        accountNumber: "000897761",
        description: "Thanh toan hop dong 1269",
        code: "FT00000061079440"
    },
    {
        id: "OUT013",
        type: "outcome",
        amount: 1730000,
        date: "2026-12-18",
        time: "12:13:27",
        accountName: "DO THANH DAT",
        accountNumber: "000934482",
        description: "Thanh toan vat tu 1272",
        code: "FT00000083223155"
    },
    {
        id: "IN005",
        type: "income",
        amount: 65310000,
        date: "2026-12-18",
        time: "07:08:44",
        accountName: "TRINH HOANG LONG",
        accountNumber: "000381509",
        description: "Chuyen khoan tien coc 1300",
        code: "FT00000091308159"
    },

{
        id: "OUT013",
        type: "outcome",
        amount: 50000000,
        date: "2026-12-18",
        time: "00:40:41",
        accountName: "TRAN TUAN ANH",
        accountNumber: "411689506",
        description: "chuyen tien abd6er886d",
        code: "FT00000083223155"
    },

    // NGAY 17/12/2026
    {
        id: "OUT014",
        type: "outcome",
        amount: 58290000,
        date: "2026-12-17",
        time: "23:14:31",
        accountName: "HO VAN DUNG",
        accountNumber: "000376719",
        description: "Thanh toan dich vu 1312",
        code: "FT00000032579676"
    },
    {
        id: "OUT015",
        type: "outcome",
        amount: 2410000,
        date: "2026-12-17",
        time: "20:17:14",
        accountName: "DO MINH HIEU",
        accountNumber: "000700542",
        description: "Thanh toan tien hang 1339",
        code: "FT00000058344610"
    },
    {
        id: "IN006",
        type: "income",
        amount: 56140000,
        date: "2026-12-17",
        time: "18:22:56",
        accountName: "TRINH THI QUAN",
        accountNumber: "000765861",
        description: "Thanh toan cong no 1346",
        code: "FT00000074806347"
    },

    // NGAY 16/12/2026
    {
        id: "OUT016",
        type: "outcome",
        amount: 45160000,
        date: "2026-12-16",
        time: "23:14:43",
        accountName: "DO THANH SON",
        accountNumber: "000361683",
        description: "Thanh toan tien hang 1361",
        code: "FT00000021462527"
    },
    {
        id: "IN007",
        type: "income",
        amount: 76950000,
        date: "2026-12-16",
        time: "23:04:03",
        accountName: "PHAN VAN AN",
        accountNumber: "000804837",
        description: "Thanh toan don hang 1385",
        code: "FT00000029874375"
    },
    {
        id: "IN008",
        type: "income",
        amount: 17720000,
        date: "2026-12-16",
        time: "22:35:18",
        accountName: "VU HOANG PHUC",
        accountNumber: "000472558",
        description: "Nhan tien ho tro 1392",
        code: "FT00000016566568"
    },
    {
        id: "OUT017",
        type: "outcome",
        amount: 25001000,
        date: "2026-12-16",
        time: "19:28:13",
        accountName: "VU HOANG MINH",
        accountNumber: "24619671",
        description: " chuyen khoan XT43202035",
        code: "FT00000060875431"
    },

    // NGAY 07/12/2026
    {
        id: "IN009",
        type: "income",
        amount: 10000000,
        date: "2026-12-07",
        time: "18:45:12",
        accountName: "NGUYEN NGOC LINH",
        accountNumber: "000954413",
        description: "Thanh toan dich vu 1433",
        code: "FT00000074131016"
    },
    {
        id: "IN010",
        type: "income",
        amount: 20460000,
        date: "2026-12-07",
        time: "17:48:22",
        accountName: "NGUYEN THI QUAN",
        accountNumber: "000975747",
        description: "Thanh toan hop dong 1449",
        code: "FT00000084697635"
    },

{
        id: "OUT018",
        type: "outcome",
        amount: 20000000,
        date: "2026-12-07",
        time: "14:44:20",
        accountName: "NGUYEN MINH QUAN",
        accountNumber: "000389841",
        description: "chuyen khoan FV78505851",
        code: "FT00000021763364"
    },

{
        id: "OUT018",
        type: "outcome",
        amount: 17000000,
        date: "2026-12-07",
        time: "11:57:25",
        accountName: "LE BA LONG",
        accountNumber: "9172537819",
        description: "Thanh toan vat tu 1463",
        code: "FT00000021763364"
    },
        
    // NGAY 06/12/2026
    {
        id: "OUT018",
        type: "outcome",
        amount: 45370000,
        date: "2026-12-06",
        time: "23:57:25",
        accountName: "NGUYEN MINH QUAN",
        accountNumber: "000389841",
        description: "Thanh toan vat tu 1463",
        code: "FT00000021763364"
    },
    {
        id: "OUT019",
        type: "outcome",
        amount: 3330000,
        date: "2026-12-06",
        time: "04:33:54",
        accountName: "VO ANH LONG",
        accountNumber: "000726288",
        description: "Thanh toan chi phi 1479",
        code: "FT00000079544238"
    },
    {
        id: "IN011",
        type: "income",
        amount: 18770000,
        date: "2026-12-06",
        time: "04:19:19",
        accountName: "BUI HOANG LONG",
        accountNumber: "000332028",
        description: "Thanh toan don hang 1504",
        code: "FT00000052716072"
    },

    // NGAY 05/12/2026
    {
        id: "IN012",
        type: "income",
        amount: 50930000,
        date: "2026-12-05",
        time: "20:45:04",
        accountName: "NGUYEN THI HAN",
        accountNumber: "000105884",
        description: "Thanh toan don hang 1523",
        code: "FT00000030441956"
    },
    {
        id: "OUT020",
        type: "outcome",
        amount: 63670000,
        date: "2026-12-05",
        time: "16:28:39",
        accountName: "TRAN NGOC QUAN",
        accountNumber: "000430559",
        description: "Thanh toan chi phi 1536",
        code: "FT00000096559366"
    },
    {
        id: "OUT021",
        type: "outcome",
        amount: 5200000,
        date: "2026-12-05",
        time: "08:56:31",
        accountName: "VO GIA LINH",
        accountNumber: "000325139",
        description: "Thanh toan hoa don 1553",
        code: "FT00000099738631"
    },
    {
        id: "OUT022",
        type: "outcome",
        amount: 22530000,
        date: "2026-12-05",
        time: "06:19:59",
        accountName: "NGUYEN NGOC PHUC",
        accountNumber: "000371509",
        description: "Thanh toan dich vu 1564",
        code: "FT00000073177727"
    },

    // NGAY 30/11/2026
    {
        id: "IN013",
        type: "income",
        amount: 52770000,
        date: "2026-11-30",
        time: "14:08:30",
        accountName: "NGO HOANG LINH",
        accountNumber: "000872544",
        description: "Hoan tien don hang 1589",
        code: "FT00000078005736"
    },
    {
        id: "IN014",
        type: "income",
        amount: 34300000,
        date: "2026-11-30",
        time: "04:16:33",
        accountName: "DO HOANG VINH",
        accountNumber: "000529152",
        description: "Tien hang dot 2 1598",
        code: "FT00000041227817"
    },

    // NGAY 23/11/2026
    {
        id: "OUT023",
        type: "outcome",
        amount: 50000000,
        date: "2026-11-23",
        time: "18:47:47",
        accountName: "TRAN HONG MAN",
        accountNumber: "27681981",
        description: "chuyen khoan BN86767955",
        code: "FT00000050859818"
    },
    {
        id: "IN015",
        type: "income",
        amount: 22530000,
        date: "2026-11-23",
        time: "10:12:48",
        accountName: "TRAN NGOC KHANG",
        accountNumber: "000396886",
        description: "Thanh toan dich vu 1638",
        code: "FT00000025823459"
    },
    {
        id: "IN016",
        type: "income",
        amount: 49850000,
        date: "2026-11-23",
        time: "02:46:37",
        accountName: "HO GIA THAO",
        accountNumber: "000749212",
        description: "Hoan tien don hang 1660",
        code: "FT00000076275454"
    },

    // NGAY 22/11/2026
    {
        id: "OUT024",
        type: "outcome",
        amount: 5640000,
        date: "2026-11-22",
        time: "19:02:10",
        accountName: "VO ANH DUNG",
        accountNumber: "000391233",
        description: "Chi phi van chuyen 1678",
        code: "FT00000014238070"
    },
    {
        id: "OUT025",
        type: "outcome",
        amount: 71800000,
        date: "2026-11-22",
        time: "15:33:43",
        accountName: "PHAN QUANG DUNG",
        accountNumber: "000656893",
        description: "Thanh toan dich vu 1690",
        code: "FT00000044863174"
    },
    {
        id: "OUT026",
        type: "outcome",
        amount: 67940000,
        date: "2026-11-22",
        time: "05:58:02",
        accountName: "PHAM NHAT PHUC",
        accountNumber: "000884206",
        description: "Chuyen tien ca nhan 1702",
        code: "FT00000024528386"
    },
    {
        id: "IN017",
        type: "income",
        amount: 37180000,
        date: "2026-11-22",
        time: "00:26:49",
        accountName: "NGO VAN KHANG",
        accountNumber: "000425796",
        description: "Tien hang dot 2 1730",
        code: "FT00000085242863"
    },

    // NGAY 21/11/2026
    {
        id: "OUT027",
        type: "outcome",
        amount: 40490000,
        date: "2026-11-21",
        time: "14:33:51",
        accountName: "NGUYEN GIA QUAN",
        accountNumber: "000388237",
        description: "Chuyen tien ca nhan 1742",
        code: "FT00000059349902"
    },
    {
        id: "OUT028",
        type: "outcome",
        amount: 58100000,
        date: "2026-11-21",
        time: "11:17:54",
        accountName: "NGO DUC LONG",
        accountNumber: "000960463",
        description: "Thanh toan hoa don 1759",
        code: "FT00000022186893"
    },
    {
        id: "IN018",
        type: "income",
        amount: 38720000,
        date: "2026-11-21",
        time: "03:32:00",
        accountName: "LY HOANG NAM",
        accountNumber: "000939437",
        description: "Nhan tien ho tro 1774",
        code: "FT00000067127481"
    },

    // NGAY 20/11/2026
    {
        id: "IN019",
        type: "income",
        amount: 10750000,
        date: "2026-11-20",
        time: "23:08:43",
        accountName: "TRAN VAN BAO",
        accountNumber: "000163766",
        description: "Nhan tien ho tro 1784",
        code: "FT00000074746828"
    },
    {
        id: "IN020",
        type: "income",
        amount: 26460000,
        date: "2026-11-20",
        time: "12:54:45",
        accountName: "DINH THANH VINH",
        accountNumber: "000625575",
        description: "Thanh toan don hang 1802",
        code: "FT00000079713657"
    },

    // NGAY 19/11/2026
    {
        id: "IN021",
        type: "income",
        amount: 2950000,
        date: "2026-11-19",
        time: "23:41:30",
        accountName: "LY MINH LINH",
        accountNumber: "000210036",
        description: "Thanh toan dich vu 1824",
        code: "FT00000055617317"
    },

{
        id: "OUT029",
        type: "outcome",
        amount: 50000000,
        date: "2026-11-19",
        time: "22:14:52",
        accountName: "HOANG THI BAC",
        accountNumber: "5517101995",
        description: "TIEN7154GT",
        code: "FT00000063140554"
    },

        
    {
        id: "IN022",
        type: "income",
        amount: 36330000,
        date: "2026-11-19",
        time: "18:04:46",
        accountName: "TRINH ANH TUNG",
        accountNumber: "000272093",
        description: "Hoan tien mua hang 1845",
        code: "FT00000042959604"
    },
    {
        id: "IN023",
        type: "income",
        amount: 61280000,
        date: "2026-11-19",
        time: "14:38:06",
        accountName: "PHAN NHAT KHANG",
        accountNumber: "000457808",
        description: "Tien hang dot 2 1864",
        code: "FT00000068037315"
    },
    {
        id: "IN024",
        type: "income",
        amount: 74310000,
        date: "2026-11-19",
        time: "09:50:37",
        accountName: "CAO NHAT NAM",
        accountNumber: "000525935",
        description: "Thanh toan hop dong 1881",
        code: "FT00000077021892"
    },

    // NGAY 18/11/2026
    {
        id: "IN025",
        type: "income",
        amount: 4750000,
        date: "2026-11-18",
        time: "21:00:12",
        accountName: "TRINH MINH SON",
        accountNumber: "000154319",
        description: "Thanh toan hoa don 1895",
        code: "FT00000040375933"
    },
    {
        id: "OUT029",
        type: "outcome",
        amount: 25000000,
        date: "2026-11-18",
        time: "17:15:29",
        accountName: "NGO THANH PHUC",
        accountNumber: "000566169",
        description: "Thanh toan vat tu 1904",
        code: "FT00000063140554"
    },
    {
        id: "OUT030",
        type: "outcome",
        amount: 38810000,
        date: "2026-11-18",
        time: "14:11:45",
        accountName: "NGUYEN VAN BAN",
        accountNumber: "8899860730",
        description: "NGUYENTU3F9M1L",
        code: "FT00000023359385"
    },

    // NGAY 17/11/2026
    {
        id: "OUT031",
        type: "outcome",
        amount: 51920000,
        date: "2026-11-17",
        time: "18:18:53",
        accountName: "DINH HOANG MAI",
        accountNumber: "000639492",
        description: "Thanh toan tien hang 1948",
        code: "FT00000080363126"
    },
    {
        id: "IN026",
        type: "income",
        amount: 41740000,
        date: "2026-11-17",
        time: "14:07:28",
        accountName: "PHAN MINH HIEU",
        accountNumber: "000776255",
        description: "Tien hang dot 2 1962",
        code: "FT00000043384306"
    },

    // NGAY 16/11/2026
    {
        id: "IN027",
        type: "income",
        amount: 25470000,
        date: "2026-11-16",
        time: "23:19:42",
        accountName: "LY THANH DUNG",
        accountNumber: "000600286",
        description: "Hoan tien mua hang 1973",
        code: "FT00000056620861"
    },
    {
        id: "OUT032",
        type: "outcome",
        amount: 77050000,
        date: "2026-11-16",
        time: "20:38:50",
        accountName: "PHAN THI TRANG",
        accountNumber: "000683597",
        description: "Chi phi thiet bi 1991",
        code: "FT00000061685199"
    },
    {
        id: "OUT033",
        type: "outcome",
        amount: 43270000,
        date: "2026-11-16",
        time: "12:52:37",
        accountName: "LY GIA LONG",
        accountNumber: "000598281",
        description: "Thanh toan dich vu 2014",
        code: "FT00000084327566"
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

    return text.substring(0, maxLength) + "...";
}

