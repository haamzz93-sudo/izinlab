<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class PermohonanController extends Controller
{
    /**
     * Data Master 15 Ruangan Nyata dari Database MySQL
     */
    public function ruangan(): JsonResponse
    {
        try {
            $ruangans = DB::table('ruangans')->orderBy('id', 'asc')->get();
            $formatted = $ruangans->map(function ($r) {
                return [
                    'id'                 => $r->id,
                    'nama'               => $r->nama,
                    'gedung'             => $r->gedung,
                    'kategori'           => $r->kategori,
                    'kursi'              => $r->kursi,
                    'meja'               => $r->meja,
                    'fasilitas'          => json_decode($r->fasilitas ?? '[]'),
                    'verifikatorDefault' => $r->verifikator_default,
                    'status'             => $r->status,
                ];
            });

            return response()->json([
                'success'  => true,
                'source'   => 'Laravel 12 (unsmadiun_id_03 MySQL)',
                'total'    => $formatted->count(),
                'data'     => $formatted,
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Gagal mengambil data ruangan: ' . $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Data Master 6 Regulasi Jam Akses
     */
    public function regulasi(): JsonResponse
    {
        try {
            $regulasi = DB::table('regulasi_akses')->orderBy('id', 'asc')->get();
            return response()->json([
                'success' => true,
                'total'   => $regulasi->count(),
                'data'    => $regulasi,
            ]);
        } catch (\Exception $e) {
            return response()->json(['success' => false, 'message' => $e->getMessage()], 500);
        }
    }

    /**
     * Data Master 5 Dosen Verifikator
     */
    public function verifikator(): JsonResponse
    {
        try {
            $verifikators = DB::table('dosen_verifikators')->orderBy('id', 'asc')->get();
            return response()->json([
                'success' => true,
                'total'   => $verifikators->count(),
                'data'    => $verifikators,
            ]);
        } catch (\Exception $e) {
            return response()->json(['success' => false, 'message' => $e->getMessage()], 500);
        }
    }

    /**
     * Daftar Permohonan Izin Akses dari MySQL
     */
    public function index(Request $request): JsonResponse
    {
        try {
            $query = DB::table('permohonans');

            if ($request->filled('status')) {
                $query->where('status', $request->status);
            }
            if ($request->filled('nim')) {
                $query->where('nim', $request->nim);
            }

            $permohonans = $query->orderBy('id', 'desc')->get();

            return response()->json([
                'success' => true,
                'total'   => $permohonans->count(),
                'data'    => $permohonans,
            ]);
        } catch (\Exception $e) {
            return response()->json(['success' => false, 'message' => $e->getMessage()], 500);
        }
    }

    /**
     * Simpan Permohonan Izin Akses Baru ke MySQL
     */
    public function store(Request $request): JsonResponse
    {
        try {
            $dateStr = str_replace('-', '', $request->input('tgl', date('Ymd')));
            $noTiket = 'IZN/' . $dateStr . '/' . rand(100, 999);

            $id = DB::table('permohonans')->insertGetId([
                'no_tiket'            => $noTiket,
                'jenis_izin'          => $request->input('jenisIzin', 'praktikum_ta'),
                'nim'                 => $request->input('nim'),
                'nama'                => $request->input('nama'),
                'prodi'               => $request->input('prodi', 'D3 Teknik Informatika'),
                'no_wa'               => $request->input('noWa', '081234567890'),
                'nama_hima'           => $request->input('namaHima'),
                'jabatan_ormawa'      => $request->input('jabatanOrmawa'),
                'ruang'               => $request->input('ruang'),
                'gedung'              => $request->input('gedung', 'GEDUNG BIRU'),
                'kategori'            => $request->input('kategori', 'lab'),
                'tgl'                 => $request->input('tgl'),
                'jam'                 => $request->input('jam'),
                'agenda'              => $request->input('agenda', '-'),
                'peserta'             => $request->input('peserta', 1),
                'dosen_pembimbing'    => $request->input('dosenPembimbing', $request->input('verifikator')),
                'dosen_nip'           => $request->input('dosenNip'),
                'verifikator'         => $request->input('verifikator', 'Dr. Darmawan Lahru Riatma, S.Kom., M.MT.'),
                'status'              => 'menunggu',
                'fasilitas_tambahan'  => json_encode($request->input('fasilitasTambahan', [])),
                'catatan_fasilitas'   => $request->input('catatanFasilitas'),
                'created_at'          => now(),
                'updated_at'          => now(),
            ]);

            // Simpan data anggota lain jika ada
            $anggotaLain = $request->input('anggotaLain', []);
            if (is_array($anggotaLain)) {
                foreach ($anggotaLain as $a) {
                    if (!empty($a['nim']) && !empty($a['nama'])) {
                        DB::table('anggota_permohonans')->insert([
                            'permohonan_id' => $id,
                            'nim'           => $a['nim'],
                            'nama'          => $a['nama'],
                            'prodi'         => $a['prodi'] ?? $request->input('prodi', 'D3 Teknik Informatika'),
                            'created_at'    => now(),
                            'updated_at'    => now(),
                        ]);
                    }
                }
            }

            // Catat log WhatsApp ke verifikator
            DB::table('wa_logs')->insert([
                'penerima_nama' => $request->input('verifikator', 'Dosen Pembimbing'),
                'penerima_role' => 'Dosen Pembimbing / Kalab',
                'no_wa'         => '085648918953',
                'tipe_notif'    => 'Perizinan Baru',
                'pesan'         => '[MahaLab UNS] Permohonan izin akses baru di ' . $request->input('ruang') . ' oleh ' . $request->input('nama') . ' (' . $request->input('nim') . ') menunggu verifikasi Anda.',
                'status'        => 'terkirim',
                'created_at'    => now(),
                'updated_at'    => now(),
            ]);

            return response()->json([
                'success' => true,
                'message' => 'Permohonan izin ' . $noTiket . ' berhasil diajukan dan tersimpan di database!',
                'noTiket' => $noTiket,
                'id'      => $id,
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Gagal menyimpan permohonan: ' . $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Ambil Konfigurasi Pengaturan Sistem & WhatsApp Gateway dari MySQL
     */
    public function pengaturan(): JsonResponse
    {
        try {
            $row = DB::table('pengaturan_sistems')->where('id', 1)->first();
            if (!$row) {
                return response()->json(['success' => false, 'message' => 'Pengaturan belum ada'], 404);
            }

            $templates = [];
            if (!empty($row->wa_templates_json)) {
                $decoded = json_decode($row->wa_templates_json, true);
                if (is_array($decoded) && count($decoded) > 0) {
                    $templates = $decoded;
                }
            }

            if (empty($templates)) {
                $templates = [
                    [
                        'id'       => 'tpl-1',
                        'kode'     => 'submit_pinjam_ruang',
                        'judul'    => 'Tahap 1: Notifikasi Permohonan Baru ke Dosen Pembimbing',
                        'name'     => 'Notifikasi Permohonan Baru ke Dosen Pembimbing',
                        'target'   => 'Dosen Pembimbing / Kalab / Pembina',
                        'trigger'  => 'Otomatis terkirim ke WhatsApp Dosen Pembimbing saat mahasiswa mengajukan izin baru.',
                        'template' => $row->template_izin_baru,
                        'pesan'    => $row->template_izin_baru,
                        'aktif'    => true,
                    ],
                    [
                        'id'       => 'tpl-2',
                        'kode'     => 'approve_pinjam_ruang',
                        'judul'    => 'Tahap 2: Notifikasi Persetujuan (ACC Dosen) ke Mahasiswa',
                        'name'     => 'Notifikasi Persetujuan (ACC) ke Mahasiswa',
                        'target'   => 'Mahasiswa Pemohon',
                        'trigger'  => 'Otomatis terkirim ke WhatsApp Mahasiswa Pemohon saat Dosen Pembimbing mengesahkan izin.',
                        'template' => $row->template_acc_mahasiswa,
                        'pesan'    => $row->template_acc_mahasiswa,
                        'aktif'    => true,
                    ],
                    [
                        'id'       => 'tpl-3',
                        'kode'     => 'broadcast_satpam_pass',
                        'judul'    => 'Tahap 3: Broadcast Gate Pass Resmi ke WAG Satpam',
                        'name'     => 'Broadcast Gate Pass Resmi ke WAG Satpam',
                        'target'   => 'Petugas Keamanan Satpam',
                        'trigger'  => 'Otomatis terkirim ke grup SECURITY VOKASI MADIUN (120363401334355735@g.us) saat izin di-ACC.',
                        'template' => $row->template_gatepass_satpam,
                        'pesan'    => $row->template_gatepass_satpam,
                        'aktif'    => true,
                    ],
                    [
                        'id'       => 'tpl-4',
                        'kode'     => 'tolak_pinjam_ruang',
                        'judul'    => 'Tahap 4: Pemberitahuan Penolakan Izin ke Mahasiswa',
                        'name'     => 'Notifikasi Penolakan Izin',
                        'target'   => 'Mahasiswa Pemohon',
                        'trigger'  => 'Otomatis jika verifikator menolak izin',
                        'template' => $row->template_tolak_mahasiswa,
                        'pesan'    => $row->template_tolak_mahasiswa,
                        'aktif'    => true,
                    ],
                    [
                        'id'       => 'tpl-5',
                        'kode'     => 'finish_pinjam_ruang',
                        'judul'    => 'Tahap 5: Laporan Selesai Akses & Kunci ke WAG Satpam & Mahasiswa',
                        'name'     => 'Laporan Selesai Akses & Kunci ke WAG Satpam & Mahasiswa',
                        'target'   => 'WAG Satpam & Mahasiswa',
                        'trigger'  => 'Otomatis saat mahasiswa check-out ruangan',
                        'template' => $row->template_pengingat_selesai,
                        'pesan'    => $row->template_pengingat_selesai,
                        'aktif'    => true,
                    ],
                ];
            }

            return response()->json([
                'success'  => true,
                'settings' => [
                    'namaPortal'              => $row->nama_portal,
                    'waGatewayServer'         => $row->wa_gateway_server ?? 'https://smg.wablas.com',
                    'waGatewayToken'          => $row->wa_gateway_token,
                    'waApiSecretKey'          => $row->wa_api_secret_key ?? '9ScrDrmZ',
                    'waDeviceId'              => $row->wa_device_id ?? 'MLNHYR',
                    'waSenderNumber'          => $row->wa_sender_number ?? '628971194648',
                    'nomorAdminSarpras'       => $row->nomor_admin_sarpras,
                    'nomorPosSatpam'          => $row->nomor_pos_satpam,
                    'waGroupSatpamId'         => $row->wa_group_satpam_id ?? '120363401334355735@g.us',
                    'waGroupSatpamName'       => $row->wa_group_satpam_name ?? 'SECURITY VOKASI MADIUN',
                    'waGroupSatpamSapaan'     => $row->wa_group_satpam_sapaan ?? 'Petugas Keamanan & Satpam Kampus Madiun',
                    'waGroupSatpamWajibKirim' => (bool) ($row->wa_group_satpam_wajib_kirim ?? 1),
                    'waEmergencyPhones'       => $row->wa_emergency_phones ?? '081234567890, 082245891102',
                ],
                'templates' => $templates,
            ]);
        } catch (\Exception $e) {
            return response()->json(['success' => false, 'message' => $e->getMessage()], 500);
        }
    }

    /**
     * Simpan Pengaturan & Template Pesan WA ke MySQL
     */
    public function updatePengaturan(Request $request): JsonResponse
    {
        try {
            $templates = $request->input('templates', []);
            $templatesJson = !empty($templates) ? json_encode($templates) : null;
            $tpl1 = collect($templates)->firstWhere('id', 'tpl-1')['pesan'] ?? collect($templates)->firstWhere('id', 'tpl-1')['template'] ?? null;
            $tpl2 = collect($templates)->firstWhere('id', 'tpl-2')['pesan'] ?? collect($templates)->firstWhere('id', 'tpl-2')['template'] ?? null;
            $tpl3 = collect($templates)->firstWhere('id', 'tpl-3')['pesan'] ?? collect($templates)->firstWhere('id', 'tpl-3')['template'] ?? null;
            $tpl4 = collect($templates)->firstWhere('id', 'tpl-4')['pesan'] ?? collect($templates)->firstWhere('id', 'tpl-4')['template'] ?? null;
            $tpl5 = collect($templates)->firstWhere('id', 'tpl-5')['pesan'] ?? collect($templates)->firstWhere('id', 'tpl-5')['template'] ?? null;

            $updateData = array_filter([
                'nama_portal'                 => $request->input('namaPortal'),
                'wa_gateway_server'           => $request->input('waGatewayServer'),
                'wa_gateway_token'            => $request->input('waGatewayToken'),
                'wa_api_secret_key'           => $request->input('waApiSecretKey'),
                'wa_device_id'                => $request->input('waDeviceId'),
                'wa_sender_number'            => $request->input('waSenderNumber'),
                'nomor_admin_sarpras'         => $request->input('nomorAdminSarpras'),
                'nomor_pos_satpam'            => $request->input('nomorPosSatpam'),
                'wa_group_satpam_id'          => $request->input('waGroupSatpamId', '120363401334355735@g.us'),
                'wa_group_satpam_name'        => $request->input('waGroupSatpamName', 'SECURITY VOKASI MADIUN'),
                'wa_group_satpam_sapaan'      => $request->input('waGroupSatpamSapaan', 'Petugas Keamanan & Satpam Kampus Madiun'),
                'wa_group_satpam_wajib_kirim' => $request->has('waGroupSatpamWajibKirim') ? ($request->input('waGroupSatpamWajibKirim') ? 1 : 0) : null,
                'wa_emergency_phones'         => $request->input('waEmergencyPhones'),
                'template_izin_baru'          => $tpl1,
                'template_acc_mahasiswa'      => $tpl2,
                'template_gatepass_satpam'    => $tpl3,
                'template_tolak_mahasiswa'    => $tpl4,
                'template_pengingat_selesai'  => $tpl5,
                'wa_templates_json'           => $templatesJson,
                'updated_at'                  => now(),
            ], fn($v) => !is_null($v));

            DB::table('pengaturan_sistems')->where('id', 1)->update($updateData);

            return response()->json([
                'success' => true,
                'message' => 'Pengaturan sistem dan WhatsApp Gateway berhasil diperbarui di database MySQL.',
            ]);
        } catch (\Exception $e) {
            return response()->json(['success' => false, 'message' => $e->getMessage()], 500);
        }
    }

    /**
     * Ambil Log Notifikasi WhatsApp
     */
    public function getWaLogs(): JsonResponse
    {
        try {
            $logs = DB::table('wa_logs')->orderBy('id', 'desc')->limit(100)->get();
            return response()->json([
                'success' => true,
                'total'   => $logs->count(),
                'logs'    => $logs,
            ]);
        } catch (\Exception $e) {
            return response()->json(['success' => false, 'message' => $e->getMessage()], 500);
        }
    }

    /**
     * Catat Log WhatsApp Baru
     */
    public function storeWaLog(Request $request): JsonResponse
    {
        try {
            $id = DB::table('wa_logs')->insertGetId([
                'penerima_nama' => $request->input('penerima'),
                'penerima_role' => $request->input('role', 'satpam'),
                'no_wa'         => $request->input('noWa', '120363401334355735@g.us'),
                'tipe_notif'    => $request->input('tipeNotif', 'broadcast_satpam'),
                'pesan'         => $request->input('pesan'),
                'status'        => $request->input('status', 'terkirim'),
                'waktu_kirim'   => now(),
                'created_at'    => now(),
                'updated_at'    => now(),
            ]);

            return response()->json([
                'success' => true,
                'id'      => $id,
                'message' => 'Log WhatsApp berhasil dicatat ke MySQL.',
            ]);
        } catch (\Exception $e) {
            return response()->json(['success' => false, 'message' => $e->getMessage()], 500);
        }
    }
}
