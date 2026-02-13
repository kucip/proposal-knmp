(function() {
    const pages = [
        { group: "Akses & Akun", items: [
            { name: "Halaman Masuk", path: "stitch6/halaman_masuk_sistem_terpadu_kkp/code.html" },
            { name: "Registrasi Verifikator", path: "stitch6/registrasi_pengguna_ahli_&_verifikator/code.html" },
            { name: "Manajemen Persetujuan Akun", path: "stitch6/manajemen_persetujuan_akun_sistem/code.html" }
        ]},
        { group: "Kelompok & Anggota", items: [
            { name: "Registrasi Anggota Baru", path: "stitch1/member_profile_&_personal_data_entry/code.html" },
            { name: "Manajemen Profil Kelompok", path: "stitch1/group_profile_&_legality_management/code.html" },
            { name: "Verifikasi Dokumen", path: "stitch1/kkp_member_&_group_document_verification/code.html" }
        ]},
        { group: "Perencanaan", items: [
            { name: "Dashboard Admin KKP", path: "stitch2/kkp_administrator_dashboard_overview/code.html" },
            { name: "Mapping & Data Spasial", path: "stitch2/spatial_data_&_site_mapping_module/code.html" },
            { name: "Pemilihan Proyek KNMP (v1)", path: "stitch2/knmp_project_type_selection_wizard/code.html" },
            { name: "Estimasi Anggaran (HPS)", path: "stitch2/automated_budget_estimation_(hps)_tool/code.html" }
        ]},
        { group: "Pengajuan", items: [
            { name: "Pemilihan Proyek KNMP (v2)", path: "stitch3/knmp_project_type_selection_wizard/code.html" },
            { name: "Seleksi Proyek Step 2", path: "stitch3/proposal_step_2:_knmp_project_selection/code.html" },
            { name: "Review & Submit Proposal", path: "stitch3/proposal_step_5:_final_review_&_submission/code.html" }
        ]},
        { group: "Verifikasi", items: [
            { name: "Verifikasi Admin & Legalitas", path: "stitch4/kkp_verification_step_1:_admin_&_legality/code.html" },
            { name: "Verifikasi Teknis & GIS", path: "stitch4/kkp_verification_step_2:_technical_&_gis_review/code.html" },
            { name: "Verifikasi Kewajaran Anggaran", path: "stitch4/kkp_verification_step_3:_budget_fairness_review/code.html" },
            { name: "Persetujuan Akhir", path: "stitch4/kkp_verification_step_4:_final_multi-tier_approval/code.html" }
        ]},
        { group: "Dashboards", items: [
            { name: "Dashboard Admin Sistem", path: "stitch5/system_administrator_dashboard/code.html" },
            { name: "Monitoring Anggaran", path: "stitch5/kkp_executive_budget_monitoring_dashboard/code.html" },
            { name: "Profil Nelayan", path: "stitch5/personal_fisherman_profile_dashboard/code.html" },
            { name: "Manajemen Kelompok", path: "stitch5/fishing_group_management_dashboard/code.html" },
            { name: "Verifikator Akademik", path: "stitch5/external_academic_verifier_dashboard/code.html" }
        ]}
    ];

    // Determine base path
    const isHomePage = window.location.pathname.endsWith('index.html') || window.location.pathname === '/' || window.location.pathname.endsWith('/');
    const basePath = isHomePage ? '' : '../../';

    // Create Navigation Menu
    const navContainer = document.createElement('div');
    navContainer.id = 'global-prototype-nav';
    navContainer.style.cssText = 'position: fixed; bottom: 20px; right: 20px; z-index: 9999; font-family: "Public Sans", sans-serif;';

    const menuContent = document.createElement('div');
    menuContent.id = 'prototype-menu';
    menuContent.style.cssText = 'display: none; position: absolute; bottom: 70px; right: 0; width: 300px; max-height: 80vh; background: white; border-radius: 12px; border: 1px solid #e2e8f0; overflow-y: auto; box-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1);';

    let html = `
        <div style="padding: 16px; border-bottom: 1px solid #f1f5f9; background: #137fec; color: white; border-top-left-radius: 12px; border-top-right-radius: 12px;">
            <div style="font-weight: bold; font-size: 14px;">Koperasi Nelayan Merah Putih</div>
            <div style="font-size: 10px; opacity: 0.8; text-transform: uppercase; letter-spacing: 0.05em;">Prototype Navigation</div>
        </div>
        <div style="padding: 8px 0;">
            <a href="${basePath}index.html" style="display: flex; align-items: center; padding: 10px 16px; text-decoration: none; color: #1e293b; font-size: 14px; font-weight: 600; background: #f8fafc;">
                <span class="material-icons" style="font-size: 18px; margin-right: 12px; color: #137fec;">home</span>
                Halaman Utama (Home)
            </a>
    `;

    pages.forEach(group => {
        html += `<div style="padding: 12px 16px 4px; font-size: 11px; font-weight: 700; color: #94a3b8; text-transform: uppercase;">${group.group}</div>`;
        group.items.forEach(item => {
            html += `
                <a href="${basePath}${item.path}" style="display: flex; align-items: center; padding: 8px 16px; text-decoration: none; color: #475569; font-size: 13px; transition: background 0.2s;" onmouseover="this.style.background='#f1f5f9'" onmouseout="this.style.background='transparent'">
                    <span class="material-icons" style="font-size: 16px; margin-right: 12px; opacity: 0.5;">description</span>
                    ${item.name}
                </a>
            `;
        });
    });

    html += `</div>`;
    menuContent.innerHTML = html;

    const toggleBtn = document.createElement('button');
    toggleBtn.style.cssText = 'width: 56px; height: 56px; border-radius: 28px; background: #137fec; color: white; border: none; cursor: pointer; display: flex; align-items: center; justify-content: center; box-shadow: 0 10px 15px -3px rgba(19, 127, 236, 0.4); transition: transform 0.2s;';
    toggleBtn.innerHTML = '<span class="material-icons">menu</span>';
    toggleBtn.onclick = () => {
        const isHidden = menuContent.style.display === 'none';
        menuContent.style.display = isHidden ? 'block' : 'none';
        toggleBtn.innerHTML = `<span class="material-icons">${isHidden ? 'close' : 'menu'}</span>`;
        toggleBtn.style.transform = isHidden ? 'rotate(90deg)' : 'rotate(0deg)';
    };

    navContainer.appendChild(menuContent);
    navContainer.appendChild(toggleBtn);
    document.body.appendChild(navContainer);

    // Add CSS for Material Icons if not present
    if (!document.querySelector('link[href*="Material+Icons"]')) {
        const link = document.createElement('link');
        link.href = 'https://fonts.googleapis.com/icon?family=Material+Icons';
        link.rel = 'stylesheet';
        document.head.appendChild(link);
    }
})();
