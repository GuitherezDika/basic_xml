XML Namespace. Ini yang paling penting. Di UI5 setiap view memakai xmlns="sap.m", xmlns:core="sap.ui.core", dan seterusnya. Kamu sudah pernah menyentuh namespace di XML dasar, tapi di UI5 dipakai terus.

XML View. Strukturnya <mvc:View> sebagai root, lalu control seperti <Page>, <Button>, <Input>, <List>. Aturan XML yang sudah kamu pelajari berlaku di sini: tag harus tertutup, atribut diberi tanda kutip, dan huruf besar-kecil dibedakan.

Data Binding. Ini bagian yang paling sering dipakai. Contohnya text="{/judul}" atau items="{/books}". Kamu perlu memahami JSONModel, path binding, dan aggregation binding.

Event Handler dan Controller. Contohnya press=".onSimpan". Logikanya ada di file controller JavaScript, dan view hanya menunjuk ke fungsinya.

Fragment dan Dialog. Fragment adalah potongan XML yang bisa dipakai ulang, misalnya untuk pop-up.

Expression Binding dan Formatter. Dipakai untuk menampilkan data secara kondisional, misalnya visible="{= ${status} === 'A' }".

OData. Fiori mengambil data dari backend SAP lewat OData, bukan lewat XML Ajax seperti yang kamu latih tadi. OData punya format JSON dan XML (Atom). Konsep request GET dan POST yang baru kamu coba tetap berguna di sini.

=================

<?xml version="1.0" encoding="UTF-8"?>
<mvc:View
    xmlns="sap.m"
    xmlns:mvc="sap.ui.core.mvc"
    xmlns:core="sap.ui.core"
>
    <Page title="Daftar Buku">
        <Button text="Simpan" />
        <core:Icon src="sap-icon://add" />
    </Page>
</mvc:View>


xmlns = XML NameSpace
xmlns="sap.m" = layar fiori
sumber tag adalah sap.m

xmlns:mvc = model view controller
    sap.ui.core.mvc
    : View bersumber dari code.mvc
        Prefix mvc

sap.ui.core = library SAPUI5 = pondasi
sap.ui.core.mvc = inti khusus View & Controller

xmlns:mvc="sap.ui.core.mvc"   → untuk <mvc:View>
xmlns:core="sap.ui.core"      → untuk <core:Icon>
xmlns="sap.m"                 → untuk <Page>, <Button>


=====
<?xml version="1.0" encoding="UTF-8"?>
<mvc:View
    xmlns="sap.m"
    xmlns:mvc="sap.ui.core.mvc"
    xmlns:c="sap.ui.core" // INI JUGA OKE
>
    <Page title="Daftar Buku">
        <Button text="Simpan" />
        <c:Icon src="sap-icon://add" />
    </Page>
</mvc:View> 


sap.ui.require(["sap/ui/core/Core"], async function(Core) {

    // Usage of a callback function
    Core.ready(function() {
      ...
    });

    // Usage of Core.ready() as a Promise
    await Core.ready();
    ...
  });

run terminal:
  npx http-server . -p 8080

============= BASIC SCRIPT =======================
<body>
    <div class="card" id="note">Memuat...</div>

    <script id="sap-ui-bootstrap" src="https://ui5.sap.com/resources/sap-ui-core.js" data-sap-ui-theme="sap_horizon"
        data-sap-ui-libs="sap.m" data-sap-ui-async="true" data-sap-ui-compatVersion="edge">
        </script>
    <script>
        sap.ui.require(["sap/ui/core/Core", "sap/ui/core/mvc/XMLView"], function (Core, XMLView) {
            Core.ready(async function () {
                // Core.ready = menjalankan fungsi setelah UI5 selesai tersetup
                try {
                    const res = await fetch("namespace.xml");
                    if (!res.ok) throw new Error("Status " + res.status);
                    const xml = await res.text();
                    const view = await XMLView.create({ definition: xml }); // menampilkan di UI
                    document.getElementById("note").innerHTML = "";
                    // document = seluruh halaman HTML
                    // getElementById("note") = cari element dengan ID = note
                    // innerHTML="" => dalam elemen HTML tersebut diisi ""

                    view.placeAt("note");
                    // hasil UI5 akan menimpa elemeent dengan Id = "note"
                } catch (e) {
                    console.error("Gagal:", e);
                    document.getElementById("note").textContent = "Gagal: " + e.message;
                }
            });
        });
    </script>
============= BASIC SCRIPT =======================

jika ui browser masih belum terupdate data baru
Di browser, tekan Ctrl+F5 di http://10.151.9.90:8080/. Jika masih lama, buka DevTools (F12), centang Network → Disable cache, lalu reload.