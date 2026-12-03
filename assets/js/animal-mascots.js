/* =========================================================
   IC3 SPARK — BỘ ĐỒ HỌA VECTOR SVG 12 LINH VẬT ĐỘNG VẬT DỄ THƯƠNG
   Thiết kế mới hoàn toàn bằng đồ họa vector SVG (không dùng emoji)
   ========================================================= */
(function () {
  'use strict';

  const ANIMALS = {
    lion: {
      name: 'Sư tử',
      svg: `<svg class="animal-svg" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <!-- Bờm sư tử gợn sóng -->
        <g fill="#F59E0B" stroke="#9A3412" stroke-width="2.6" stroke-linejoin="round">
          <circle cx="40" cy="14" r="9"/>
          <circle cx="56" cy="19" r="9"/>
          <circle cx="65" cy="34" r="9"/>
          <circle cx="63" cy="51" r="9"/>
          <circle cx="51" cy="63" r="9"/>
          <circle cx="30" cy="63" r="9"/>
          <circle cx="17" cy="51" r="9"/>
          <circle cx="15" cy="34" r="9"/>
          <circle cx="24" cy="19" r="9"/>
        </g>
        <circle cx="40" cy="40" r="24" fill="#F59E0B"/>
        <!-- Tai tròn -->
        <circle cx="23" cy="23" r="7" fill="#FDE68A" stroke="#9A3412" stroke-width="2.5"/>
        <circle cx="23" cy="23" r="3.4" fill="#FB923C"/>
        <circle cx="57" cy="23" r="7" fill="#FDE68A" stroke="#9A3412" stroke-width="2.5"/>
        <circle cx="57" cy="23" r="3.4" fill="#FB923C"/>
        <!-- Khuôn mặt -->
        <circle cx="40" cy="42" r="20" fill="#FEF08A" stroke="#9A3412" stroke-width="2.5"/>
        <!-- Mắt long lanh -->
        <circle cx="32" cy="39" r="4.2" fill="#1E293B"/>
        <circle cx="48" cy="39" r="4.2" fill="#1E293B"/>
        <circle cx="30.8" cy="37.6" r="1.5" fill="#FFFFFF"/>
        <circle cx="46.8" cy="37.6" r="1.5" fill="#FFFFFF"/>
        <!-- Má hồng -->
        <ellipse cx="26" cy="46" rx="4" ry="2.4" fill="#FDA4AF"/>
        <ellipse cx="54" cy="46" rx="4" ry="2.4" fill="#FDA4AF"/>
        <!-- Mũi & miệng cười -->
        <path d="M36.5 44.5 H43.5 L40 49 Z" fill="#9A3412" stroke="#9A3412" stroke-width="1.5" stroke-linejoin="round"/>
        <path d="M35 51.5 Q37.5 55 40 51.5 Q42.5 55 45 51.5" stroke="#9A3412" stroke-width="2.4" stroke-linecap="round" fill="none"/>
      </svg>`
    },

    penguin: {
      name: 'Chim cánh cụt',
      svg: `<svg class="animal-svg" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <!-- Chân cam -->
        <ellipse cx="30" cy="69" rx="7" ry="4" fill="#F97316" stroke="#1E293B" stroke-width="2.4"/>
        <ellipse cx="50" cy="69" rx="7" ry="4" fill="#F97316" stroke="#1E293B" stroke-width="2.4"/>
        <!-- Cánh vẫy -->
        <ellipse cx="15" cy="46" rx="6.5" ry="13" transform="rotate(24 15 46)" fill="#334155" stroke="#0F172A" stroke-width="2.5"/>
        <ellipse cx="65" cy="46" rx="6.5" ry="13" transform="rotate(-24 65 46)" fill="#334155" stroke="#0F172A" stroke-width="2.5"/>
        <!-- Thân tròn -->
        <ellipse cx="40" cy="42" rx="23" ry="26" fill="#334155" stroke="#0F172A" stroke-width="2.6"/>
        <!-- Mặt & bụng trắng -->
        <path d="M23 44 C23 28 32 23 40 29 C48 23 57 28 57 44 C57 59 50 65 40 65 C30 65 23 59 23 44 Z" fill="#FFFFFF"/>
        <!-- Mắt long lanh -->
        <circle cx="31.5" cy="36" r="4" fill="#0F172A"/>
        <circle cx="48.5" cy="36" r="4" fill="#0F172A"/>
        <circle cx="30.3" cy="34.6" r="1.5" fill="#FFFFFF"/>
        <circle cx="47.3" cy="34.6" r="1.5" fill="#FFFFFF"/>
        <!-- Má hồng -->
        <ellipse cx="26" cy="42.5" rx="3.8" ry="2.2" fill="#FDA4AF"/>
        <ellipse cx="54" cy="42.5" rx="3.8" ry="2.2" fill="#FDA4AF"/>
        <!-- Mỏ cam -->
        <path d="M35 40.5 Q40 37.5 45 40.5 L40 47.5 Z" fill="#FB923C" stroke="#9A3412" stroke-width="2" stroke-linejoin="round"/>
        <!-- Khăn quàng đỏ dễ thương -->
        <path d="M24 52 Q40 58 56 52" stroke="#EF4444" stroke-width="5.5" stroke-linecap="round"/>
        <path d="M47 54 L50 62" stroke="#EF4444" stroke-width="5" stroke-linecap="round"/>
      </svg>`
    },

    unicorn: {
      name: 'Kỳ lân',
      svg: `<svg class="animal-svg" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <!-- Bờm cầu vồng -->
        <path d="M22 30 C12 32 10 46 18 54 C14 58 20 65 28 62 Z" fill="#F472B6" stroke="#831843" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M25 22 C16 20 14 31 21 36 Z" fill="#38BDF8" stroke="#075985" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M55 24 C65 24 68 35 60 40 Z" fill="#A78BFA" stroke="#4C1D95" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- Tai nhọn -->
        <path d="M22 34 L19 16 L33 25 Z" fill="#FFFFFF" stroke="#4C1D95" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M24 30 L22 20 L30 26 Z" fill="#FBCFE8"/>
        <path d="M58 34 L61 16 L47 25 Z" fill="#FFFFFF" stroke="#4C1D95" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M56 30 L58 20 L50 26 Z" fill="#FBCFE8"/>
        <!-- Sừng vàng lấp lánh -->
        <path d="M35 24 L40 6 L45 24 Z" fill="#FACC15" stroke="#B45309" stroke-width="2.4" stroke-linejoin="round"/>
        <line x1="37" y1="18" x2="43" y2="16" stroke="#B45309" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="38.2" y1="13" x2="41.8" y2="12" stroke="#B45309" stroke-width="1.8" stroke-linecap="round"/>
        <!-- Đầu kỳ lân -->
        <ellipse cx="40" cy="45" rx="22" ry="20" fill="#FFFFFF" stroke="#4C1D95" stroke-width="2.6"/>
        <!-- Mái hồng pastel -->
        <path d="M26 30 Q35 22 45 29 Q51 24 55 32 Q45 33 40 29 Q33 34 26 30 Z" fill="#F472B6"/>
        <!-- Mõm hồng nhạt -->
        <ellipse cx="40" cy="54" rx="14" ry="8.5" fill="#FCE7F3" stroke="#EC4899" stroke-width="1.8"/>
        <!-- Mắt long lanh -->
        <circle cx="31" cy="42" r="4" fill="#312E81"/>
        <circle cx="49" cy="42" r="4" fill="#312E81"/>
        <circle cx="29.8" cy="40.5" r="1.5" fill="#FFFFFF"/>
        <circle cx="47.8" cy="40.5" r="1.5" fill="#FFFFFF"/>
        <!-- Má hồng & nụ cười -->
        <ellipse cx="24.5" cy="48" rx="3.4" ry="2" fill="#FDA4AF"/>
        <ellipse cx="55.5" cy="48" rx="3.4" ry="2" fill="#FDA4AF"/>
        <circle cx="35.5" cy="52" r="1.4" fill="#DB2777"/>
        <circle cx="44.5" cy="52" r="1.4" fill="#DB2777"/>
        <path d="M35.5 56.5 Q40 60 44.5 56.5" stroke="#DB2777" stroke-width="2.2" stroke-linecap="round" fill="none"/>
      </svg>`
    },

    panda: {
      name: 'Gấu trúc',
      svg: `<svg class="animal-svg" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <!-- Tai đen -->
        <circle cx="20" cy="22" r="9.5" fill="#1E293B" stroke="#0F172A" stroke-width="2.4"/>
        <circle cx="60" cy="22" r="9.5" fill="#1E293B" stroke="#0F172A" stroke-width="2.4"/>
        <!-- Mặt tròn trắng -->
        <ellipse cx="40" cy="44" rx="25" ry="22" fill="#FFFFFF" stroke="#0F172A" stroke-width="2.6"/>
        <!-- Quầng mắt đen -->
        <ellipse cx="29.5" cy="41" rx="7.5" ry="9" transform="rotate(-18 29.5 41)" fill="#1E293B"/>
        <ellipse cx="50.5" cy="41" rx="7.5" ry="9" transform="rotate(18 50.5 41)" fill="#1E293B"/>
        <!-- Mắt sáng -->
        <circle cx="30" cy="40" r="3.4" fill="#FFFFFF"/>
        <circle cx="50" cy="40" r="3.4" fill="#FFFFFF"/>
        <circle cx="30.6" cy="40.4" r="1.8" fill="#0F172A"/>
        <circle cx="49.4" cy="40.4" r="1.8" fill="#0F172A"/>
        <!-- Má hồng -->
        <ellipse cx="22.5" cy="50" rx="4.2" ry="2.4" fill="#FDA4AF"/>
        <ellipse cx="57.5" cy="50" rx="4.2" ry="2.4" fill="#FDA4AF"/>
        <!-- Mũi & miệng -->
        <ellipse cx="40" cy="48.5" rx="4.2" ry="2.8" fill="#0F172A"/>
        <path d="M35 53.5 Q37.5 57 40 53.5 Q42.5 57 45 53.5" stroke="#0F172A" stroke-width="2.3" stroke-linecap="round" fill="none"/>
        <!-- Lá trúc xanh -->
        <path d="M56 64 Q67 56 71 48 Q61 50 56 64 Z" fill="#22C55E" stroke="#15803D" stroke-width="2" stroke-linejoin="round"/>
      </svg>`
    },

    bunny: {
      name: 'Thỏ con',
      svg: `<svg class="animal-svg" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <!-- Hai tai thỏ dài -->
        <ellipse cx="29" cy="22" rx="7" ry="17" transform="rotate(-10 29 22)" fill="#FFFFFF" stroke="#475569" stroke-width="2.5"/>
        <ellipse cx="29" cy="23" rx="3.4" ry="11" transform="rotate(-10 29 23)" fill="#FBCFE8"/>
        <ellipse cx="51" cy="22" rx="7" ry="17" transform="rotate(10 51 22)" fill="#FFFFFF" stroke="#475569" stroke-width="2.5"/>
        <ellipse cx="51" cy="23" rx="3.4" ry="11" transform="rotate(10 51 23)" fill="#FBCFE8"/>
        <!-- Mặt tròn bầu bĩnh -->
        <ellipse cx="40" cy="49" rx="23" ry="19.5" fill="#FFFFFF" stroke="#475569" stroke-width="2.6"/>
        <!-- Mắt long lanh -->
        <circle cx="31.5" cy="46.5" r="4" fill="#1E293B"/>
        <circle cx="48.5" cy="46.5" r="4" fill="#1E293B"/>
        <circle cx="30.3" cy="45" r="1.5" fill="#FFFFFF"/>
        <circle cx="47.3" cy="45" r="1.5" fill="#FFFFFF"/>
        <!-- Má hồng -->
        <ellipse cx="24" cy="53" rx="4.2" ry="2.5" fill="#FDA4AF"/>
        <ellipse cx="56" cy="53" rx="4.2" ry="2.5" fill="#FDA4AF"/>
        <!-- Mũi hồng & miệng chữ w -->
        <ellipse cx="40" cy="52" rx="3.4" ry="2.4" fill="#FB7185"/>
        <path d="M35.5 56 Q37.8 59 40 56 Q42.2 59 44.5 56" stroke="#475569" stroke-width="2.3" stroke-linecap="round" fill="none"/>
        <!-- Củ cà rốt mini -->
        <path d="M57 59 L70 55 L63 69 Z" fill="#FB923C" stroke="#C2410C" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M68 54 L73 50 M69 56 L74 56" stroke="#22C55E" stroke-width="2.2" stroke-linecap="round"/>
      </svg>`
    },

    fox: {
      name: 'Cáo cam',
      svg: `<svg class="animal-svg" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <!-- Tai nhọn cáo -->
        <path d="M18 39 L15 13 L35 25 Z" fill="#F97316" stroke="#7C2D12" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M21 31 L19 19 L30 26 Z" fill="#FEF3C7"/>
        <path d="M62 39 L65 13 L45 25 Z" fill="#F97316" stroke="#7C2D12" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M59 31 L61 19 L50 26 Z" fill="#FEF3C7"/>
        <!-- Khuôn mặt cáo -->
        <path d="M14 43 C14 28 26 22 40 22 C54 22 66 28 66 43 C66 57 52 67 40 67 C28 67 14 57 14 43 Z" fill="#F97316" stroke="#7C2D12" stroke-width="2.6"/>
        <!-- Má trắng mềm -->
        <path d="M15 46 C22 43 32 48 40 56 C48 48 58 43 65 46 C64 58 51 67 40 67 C29 67 16 58 15 46 Z" fill="#FFFFFF"/>
        <!-- Mắt long lanh -->
        <circle cx="30.5" cy="42" r="4" fill="#1E293B"/>
        <circle cx="49.5" cy="42" r="4" fill="#1E293B"/>
        <circle cx="29.3" cy="40.6" r="1.5" fill="#FFFFFF"/>
        <circle cx="48.3" cy="40.6" r="1.5" fill="#FFFFFF"/>
        <!-- Má hồng -->
        <ellipse cx="23.5" cy="51" rx="3.8" ry="2.2" fill="#FDA4AF"/>
        <ellipse cx="56.5" cy="51" rx="3.8" ry="2.2" fill="#FDA4AF"/>
        <!-- Mũi & miệng -->
        <ellipse cx="40" cy="53" rx="4.2" ry="3" fill="#1E293B"/>
        <path d="M35.5 58 Q40 62 44.5 58" stroke="#7C2D12" stroke-width="2.3" stroke-linecap="round" fill="none"/>
      </svg>`
    },

    dino: {
      name: 'Khủng long',
      svg: `<svg class="animal-svg" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <!-- Gai lưng màu vàng -->
        <path d="M22 25 L16 17 L28 19 Z" fill="#FACC15" stroke="#166534" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M32 18 L31 9 L41 16 Z" fill="#FACC15" stroke="#166534" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M16 39 L9 35 L18 32 Z" fill="#FACC15" stroke="#166534" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M18 53 L10 52 L19 46 Z" fill="#FACC15" stroke="#166534" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- Thân & đầu khủng long con -->
        <path d="M22 65 C17 55 17 34 24 24 C30 16 47 14 58 20 C67 25 69 36 63 43 C59 47 52 47 49 48 C53 54 54 62 50 67 L22 67 Z" fill="#22C55E" stroke="#166534" stroke-width="2.6" stroke-linejoin="round"/>
        <!-- Bụng kem nhạt -->
        <path d="M36 66 C34 57 38 50 47 50 C52 54 53 61 50 66 Z" fill="#FEF9C3"/>
        <!-- Mắt long lanh -->
        <circle cx="48" cy="30" r="4.5" fill="#1E293B"/>
        <circle cx="46.6" cy="28.4" r="1.7" fill="#FFFFFF"/>
        <!-- Má hồng & nụ cười -->
        <ellipse cx="41" cy="36.5" rx="4" ry="2.4" fill="#FDA4AF"/>
        <circle cx="60" cy="30" r="1.4" fill="#166534"/>
        <path d="M51 39.5 Q57 42.5 63 38" stroke="#166534" stroke-width="2.3" stroke-linecap="round" fill="none"/>
        <!-- Bàn tay nhỏ dễ thương -->
        <path d="M47 53 Q54 53 56 50" stroke="#166534" stroke-width="2.5" stroke-linecap="round"/>
      </svg>`
    },

    koala: {
      name: 'Gấu Koala',
      svg: `<svg class="animal-svg" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <!-- Hai tai xù lớn -->
        <circle cx="17" cy="34" r="13" fill="#94A3B8" stroke="#334155" stroke-width="2.5"/>
        <circle cx="18" cy="35" r="7.5" fill="#F1F5F9"/>
        <circle cx="63" cy="34" r="13" fill="#94A3B8" stroke="#334155" stroke-width="2.5"/>
        <circle cx="62" cy="35" r="7.5" fill="#F1F5F9"/>
        <!-- Khuôn mặt tròn -->
        <ellipse cx="40" cy="43" rx="22" ry="21" fill="#CBD5E1" stroke="#334155" stroke-width="2.6"/>
        <!-- Mắt long lanh -->
        <circle cx="30" cy="40" r="3.8" fill="#0F172A"/>
        <circle cx="50" cy="40" r="3.8" fill="#0F172A"/>
        <circle cx="28.9" cy="38.7" r="1.4" fill="#FFFFFF"/>
        <circle cx="48.9" cy="38.7" r="1.4" fill="#FFFFFF"/>
        <!-- Má hồng -->
        <ellipse cx="25" cy="47.5" rx="3.8" ry="2.2" fill="#FDA4AF"/>
        <ellipse cx="55" cy="47.5" rx="3.8" ry="2.2" fill="#FDA4AF"/>
        <!-- Mũi oval đặc trưng của Koala -->
        <ellipse cx="40" cy="46" rx="5.2" ry="7.2" fill="#334155"/>
        <ellipse cx="38.5" cy="43.5" rx="1.5" ry="2.2" fill="#64748B"/>
        <!-- Miệng cười -->
        <path d="M35.5 55.5 Q40 59 44.5 55.5" stroke="#334155" stroke-width="2.3" stroke-linecap="round" fill="none"/>
      </svg>`
    },

    corgi: {
      name: 'Cún Corgi',
      svg: `<svg class="animal-svg" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <!-- Tai Corgi vểnh -->
        <path d="M18 37 L15 13 L35 25 Z" fill="#F59E0B" stroke="#78350F" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M21 31 L19 19 L30 26 Z" fill="#FDE68A"/>
        <path d="M62 37 L65 13 L45 25 Z" fill="#F59E0B" stroke="#78350F" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M59 31 L61 19 L50 26 Z" fill="#FDE68A"/>
        <!-- Đầu vàng cam -->
        <ellipse cx="40" cy="45" rx="24" ry="21" fill="#F59E0B" stroke="#78350F" stroke-width="2.6"/>
        <!-- Mảng lông trắng giữa trán & mõm -->
        <path d="M36 25 L44 25 L46 43 C54 44 61 48 61 55 C57 62 49 66 40 66 C31 66 23 62 19 55 C19 48 26 44 34 43 Z" fill="#FFFFFF"/>
        <!-- Mắt long lanh -->
        <circle cx="29.5" cy="41.5" r="4" fill="#1E293B"/>
        <circle cx="50.5" cy="41.5" r="4" fill="#1E293B"/>
        <circle cx="28.3" cy="40.2" r="1.5" fill="#FFFFFF"/>
        <circle cx="49.3" cy="40.2" r="1.5" fill="#FFFFFF"/>
        <!-- Má hồng -->
        <ellipse cx="23.5" cy="49" rx="3.8" ry="2.2" fill="#FDA4AF"/>
        <ellipse cx="56.5" cy="49" rx="3.8" ry="2.2" fill="#FDA4AF"/>
        <!-- Mũi, miệng & lưỡi hồng -->
        <ellipse cx="40" cy="49.5" rx="4.2" ry="3" fill="#1E293B"/>
        <path d="M37 55.5 Q40 63 43 55.5 Z" fill="#FB7185" stroke="#9F1239" stroke-width="1.5"/>
        <path d="M34 54 Q37 57.5 40 54 Q43 57.5 46 54" stroke="#78350F" stroke-width="2.2" stroke-linecap="round" fill="none"/>
      </svg>`
    },

    cat: {
      name: 'Mèo cam',
      svg: `<svg class="animal-svg" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <!-- Tai mèo nhọn -->
        <path d="M18 37 L18 15 L35 25 Z" fill="#FB923C" stroke="#9A3412" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M21 31 L21 20 L30 26 Z" fill="#FBCFE8"/>
        <path d="M62 37 L62 15 L45 25 Z" fill="#FB923C" stroke="#9A3412" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M59 31 L59 20 L50 26 Z" fill="#FBCFE8"/>
        <!-- Mặt tròn -->
        <ellipse cx="40" cy="45" rx="24" ry="21" fill="#FDBA74" stroke="#9A3412" stroke-width="2.6"/>
        <!-- Vằn trán mèo mướp -->
        <path d="M40 24 V31 M34 25.5 L36 31 M46 25.5 L44 31" stroke="#C2410C" stroke-width="2.6" stroke-linecap="round"/>
        <!-- Mõm trắng -->
        <ellipse cx="40" cy="53" rx="11" ry="7.5" fill="#FFF7ED"/>
        <!-- Mắt long lanh -->
        <circle cx="30" cy="43" r="4.1" fill="#1E293B"/>
        <circle cx="50" cy="43" r="4.1" fill="#1E293B"/>
        <circle cx="28.8" cy="41.6" r="1.5" fill="#FFFFFF"/>
        <circle cx="48.8" cy="41.6" r="1.5" fill="#FFFFFF"/>
        <!-- Má hồng -->
        <ellipse cx="23.5" cy="49.5" rx="3.8" ry="2.2" fill="#FDA4AF"/>
        <ellipse cx="56.5" cy="49.5" rx="3.8" ry="2.2" fill="#FDA4AF"/>
        <!-- Râu mèo -->
        <path d="M12 46 L21 47 M13 52 L21 51 M68 46 L59 47 M67 52 L59 51" stroke="#9A3412" stroke-width="2" stroke-linecap="round"/>
        <!-- Mũi & miệng -->
        <path d="M37.5 49 H42.5 L40 52 Z" fill="#FB7185"/>
        <path d="M35.5 54 Q37.8 57 40 54 Q42.2 57 44.5 54" stroke="#9A3412" stroke-width="2.2" stroke-linecap="round" fill="none"/>
      </svg>`
    },

    owl: {
      name: 'Cú mèo',
      svg: `<svg class="animal-svg" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <!-- Chân vàng -->
        <path d="M31 67 L28 71 M33 67 L33 72 M49 67 L52 71 M47 67 L47 72" stroke="#F59E0B" stroke-width="2.8" stroke-linecap="round"/>
        <!-- Thân cú tròn tím pastel -->
        <path d="M18 44 C18 26 24 18 22 14 C28 16 32 20 40 20 C48 20 52 16 58 14 C56 18 62 26 62 44 C62 59 53 68 40 68 C27 68 18 59 18 44 Z" fill="#8B5CF6" stroke="#4C1D95" stroke-width="2.6" stroke-linejoin="round"/>
        <!-- Bụng lông kem -->
        <ellipse cx="40" cy="56" rx="14" ry="10.5" fill="#FEF3C7"/>
        <path d="M34 55 Q36 57.5 38 55 M42 55 Q44 57.5 46 55 M38 60 Q40 62.5 42 60" stroke="#A78BFA" stroke-width="2" stroke-linecap="round"/>
        <!-- Đôi mắt to tròn đặc trưng -->
        <circle cx="30" cy="36" r="10.5" fill="#FFFFFF" stroke="#4C1D95" stroke-width="2.4"/>
        <circle cx="50" cy="36" r="10.5" fill="#FFFFFF" stroke="#4C1D95" stroke-width="2.4"/>
        <circle cx="31" cy="36" r="5" fill="#1E293B"/>
        <circle cx="49" cy="36" r="5" fill="#1E293B"/>
        <circle cx="29.4" cy="34.2" r="1.8" fill="#FFFFFF"/>
        <circle cx="47.4" cy="34.2" r="1.8" fill="#FFFFFF"/>
        <!-- Mỏ vàng hình thoi -->
        <path d="M36 42 L40 38.5 L44 42 L40 48 Z" fill="#FACC15" stroke="#B45309" stroke-width="2" stroke-linejoin="round"/>
      </svg>`
    },

    dolphin: {
      name: 'Cá heo',
      svg: `<svg class="animal-svg" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <!-- Giọt nước long lanh -->
        <circle cx="20" cy="20" r="3" fill="#7DD3FC"/>
        <circle cx="62" cy="22" r="2.5" fill="#7DD3FC"/>
        <!-- Vây lưng & đuôi -->
        <path d="M35 20 C36 10 47 11 47 22 Z" fill="#0284C7" stroke="#075985" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M16 54 C9 52 8 62 15 64 C13 69 21 71 25 63 Z" fill="#38BDF8" stroke="#075985" stroke-width="2.4" stroke-linejoin="round"/>
        <!-- Thân cá heo bo tròn nhảy lên -->
        <path d="M21 57 C19 36 31 21 48 22 C60 23 66 32 66 42 C70 43 72 47 68 50 C63 53 56 52 53 51 C47 59 34 65 21 57 Z" fill="#38BDF8" stroke="#075985" stroke-width="2.6" stroke-linejoin="round"/>
        <!-- Bụng trắng xanh nhạt -->
        <path d="M27 56 C33 48 45 45 55 48 C50 56 37 62 27 56 Z" fill="#E0F2FE"/>
        <!-- Vây bụng nhỏ -->
        <path d="M38 52 C34 60 40 65 45 58 Z" fill="#0EA5E9" stroke="#075985" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- Mắt long lanh & má hồng -->
        <circle cx="52" cy="36" r="4" fill="#0F172A"/>
        <circle cx="50.7" cy="34.6" r="1.5" fill="#FFFFFF"/>
        <ellipse cx="46.5" cy="42" rx="3.8" ry="2.2" fill="#FDA4AF"/>
        <path d="M57 45 Q62 47.5 66 44.5" stroke="#075985" stroke-width="2.2" stroke-linecap="round" fill="none"/>
      </svg>`
    }
  };

  const ANIMAL_ORDER = [
    'lion', 'penguin', 'unicorn', 'panda', 'bunny', 'dino',
    'fox', 'koala', 'corgi', 'cat', 'owl', 'dolphin'
  ];

  // Gán sẵn linh vật đặc trưng theo từng cấp độ & mã bài
  const LESSON_ANIMAL_MAP = {
    lv1_ot1: 'lion',
    lv1_ot2: 'penguin',
    lv1_ot3: 'unicorn',
    lv1_gm1: 'panda',
    lv1_gm2: 'bunny',

    lv2_ot1: 'dino',
    lv2_ot2: 'fox',
    lv2_ot3: 'koala',
    lv2_ot4: 'corgi',
    lv2_ot5: 'cat',
    lv2_gm1: 'unicorn',
    lv2_gm2: 'lion',

    lv3_ot1: 'owl',
    lv3_ot2: 'dolphin',
    lv3_ot3: 'lion',
    lv3_ot4: 'penguin',
    lv3_ot5: 'unicorn'
  };

  function getAnimalKey(lessonId, fallbackIndex) {
    const k = String(lessonId || '').trim().toLowerCase();
    if (LESSON_ANIMAL_MAP[k]) return LESSON_ANIMAL_MAP[k];
    const idx = Math.abs(Number(fallbackIndex) || 0) % ANIMAL_ORDER.length;
    return ANIMAL_ORDER[idx];
  }

  function getAnimal(key) {
    return ANIMALS[key] || ANIMALS.lion;
  }

  window.IC3_ANIMALS = {
    list: ANIMALS,
    order: ANIMAL_ORDER,
    getKeyForLesson: getAnimalKey,
    get: getAnimal,
    svg: function (key) {
      return getAnimal(key).svg;
    }
  };
})();
