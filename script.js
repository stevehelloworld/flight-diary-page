document.addEventListener('DOMContentLoaded', () => {
    // 1. Localized Translations
    const translations = {
        'zh': {
            'nav-home': '首頁',
            'nav-support': '支援服務',
            'nav-privacy': '隱私權政策',
            'hero-title': 'FlightDiaryAPP<br>您的個人專屬飛行日記',
            'hero-sub': '繪製美麗的全球航線地圖，解鎖深度飛行統計，珍藏飛越雲端的所有回憶。支援即時動態與雲端同步。',
            'btn-download': '在 App Store 下載',
            'btn-support': '聯絡支援',
            'features-title': '精心打造的卓越功能',
            'f1-title': '全球航線地圖',
            'f1-desc': '以高對比度的飛機與機場圖示，將您的起落連成美麗的 3D/2D 航線弧線，完美視覺化飛行足跡。',
            'f2-title': '深度數據統計',
            'f2-desc': '自動計算總里程與飛行時數。直觀分析最常搭乘的航空公司、造訪機場及最常飛航線排行。',
            'f3-title': '即時動態 (Live Activities)',
            'f3-desc': '完美支援 iOS 鎖定畫面與動態島，讓您在旅途中隨時掌握目前的飛行進度與即時狀態。',
            'f4-title': '雲端安全同步',
            'f4-desc': '透過 Firebase 雲端加密備份，支援跨裝置同步與離線寫入，即便沒有網路也絕不遺失回憶。',
            'f5-title': 'CSV 數據一鍵導入',
            'f5-desc': '擁有以往的飛行紀錄？支援標準 CSV 格式批次導入，無痛整合歷史日記，隨時匯出備份。',
            'f6-title': '零負擔隱私設計',
            'f6-desc': '採用 Apple 帳號安全登入，除了跨裝置備份之必要數據外，我們絕不收集您的個人隱私與廣告追蹤。',
            // Support form translations
            'support-title': '聯絡支援服務',
            'support-subtitle': '如果您有任何問題、建議或錯誤回報，歡迎透過下方表單與我們聯絡。',
            'label-name': '您的姓名',
            'label-email': '電子信箱',
            'label-msg': '訊息內容',
            'placeholder-name': '填寫您的姓名',
            'placeholder-email': '填寫您的信箱',
            'placeholder-msg': '請輸入您想反應的問題或建議...',
            'btn-submit': '送出訊息',
            'success-title': '訊息已送出！',
            'success-desc': '我們已收到您的訊息，將會盡快與您聯絡。謝謝您！'
        },
        'en': {
            'nav-home': 'Home',
            'nav-support': 'Support',
            'nav-privacy': 'Privacy Policy',
            'hero-title': 'FlightDiaryAPP<br>Your Personal Flight Diary',
            'hero-sub': 'Map your global flight paths, unlock deep aviation statistics, and preserve all your memories flying across the clouds. Supports Live Activities and secure sync.',
            'btn-download': 'Download on the App Store',
            'btn-support': 'Contact Support',
            'features-title': 'Designed for Passionate Travelers',
            'f1-title': 'Global Flight Map',
            'f1-desc': 'Visualize your journeys on an interactive 2D/3D map with premium airplane icons and airport markers connecting your paths.',
            'f2-title': 'Deep Flight Stats',
            'f2-desc': 'Track total distance and hours. Analyze top airlines, most visited airports, busiest routes, and frequently flown aircraft.',
            'f3-title': 'Live Activities',
            'f3-desc': 'Sleek iOS lock screen and Dynamic Island widgets to track flight progress and key parameters in real-time.',
            'f4-title': 'Secure Cloud Sync',
            'f4-desc': 'Cross-device sync via Firebase. Full offline logging support ensures no flight is left unrecorded when cruising without Wi-Fi.',
            'f5-title': 'One-Click CSV Import',
            'f5-desc': 'Have historical data? Seamlessly import batch records with standard CSV, and export your diary anytime.',
            'f6-title': 'Privacy-First Design',
            'f6-desc': 'Sign in securely with Apple. We only sync data for backup purposes and never track your details for advertising.',
            // Support form translations
            'support-title': 'Contact Support',
            'support-subtitle': 'If you have any questions, feedback, or bug reports, feel free to contact us.',
            'label-name': 'Your Name',
            'label-email': 'Email Address',
            'label-msg': 'Message',
            'placeholder-name': 'Enter your name',
            'placeholder-email': 'Enter your email',
            'placeholder-msg': 'Type your message here...',
            'btn-submit': 'Send Message',
            'success-title': 'Message Sent!',
            'success-desc': 'We have received your message and will get back to you shortly. Thank you!'
        },
        'ja': {
            'nav-home': 'ホーム',
            'nav-support': 'サポート',
            'nav-privacy': 'プライバシーポリシー',
            'hero-title': 'FlightDiaryAPP<br>あなた専用の飛行日記',
            'hero-sub': '世界を巡る航路マップを描き、詳細なフライト統計を分析しましょう。一生の空の思い出を美しく記録します。ライブアクティビティと同期対応。',
            'btn-download': 'App Store でダウンロード',
            'btn-support': 'お問い合わせ',
            'features-title': '空の旅をもっと豊かにする機能',
            'f1-title': '世界航路マップ',
            'f1-desc': '出発地と目的地を美しい曲線で結ぶ2D/3Dマップ。高コントラストな飛行機アイコンで旅の軌跡がひと目でわかります。',
            'f2-title': '詳細なフライト統計',
            'f2-desc': '総飛行距離と時間を自動計算。利用した航空会社、空港、飛行ルート、航空機モデルのランキングを視覚的に表示します。',
            'f3-title': 'ライブアクティビティ',
            'f3-desc': 'iOSのロック画面やDynamic Islandとシームレスに連携し、リアルタイムで現在のフライト進行状況を確認可能。',
            'f4-title': '安全なクラウド同期',
            'f4-desc': 'Firebaseによる安全なバックアップ。オフライン書き込みに対応し、ネット環境がない上空3万フィートでも記録できます。',
            'f5-title': 'CSVインポート機能',
            'f5-desc': '過去のフライトログも安心。標準CSVファイルを利用して一括で過去の日記をインポートし、いつでも書き出せます。',
            'f6-title': 'プライバシーファースト',
            'f6-desc': 'サインインはApple IDで安全に。データはバックアップ同期のみに使用され、広告追跡などは一切行いません。',
            // Support form translations
            'support-title': 'サポート窓口',
            'support-subtitle': 'ご質問、ご意見、バグ報告などがございましたら、以下のフォームよりお気軽にお問い合わせください。',
            'label-name': 'お名前',
            'label-email': 'メールアドレス',
            'label-msg': 'お問い合わせ内容',
            'placeholder-name': 'お名前を入力してください',
            'placeholder-email': 'メールアドレスを入力してください',
            'placeholder-msg': 'お問い合わせ内容を入力してください...',
            'btn-submit': '送信する',
            'success-title': '送信完了！',
            'success-desc': 'お問い合わせ内容を受け付けました。順次対応いたしますので、今しばらくお待ちください。'
        },
        'ko': {
            'nav-home': '홈',
            'nav-support': '지원 서비스',
            'nav-privacy': '개인정보처리방침',
            'hero-title': 'FlightDiaryAPP<br>나만의 글로벌 비행 일지',
            'hero-sub': '전 세계 하늘을 수놓은 여정을 인터랙티브 지도로 그리고, 비행 횟수와 거리 등의 통계를 분석해 보세요. 실시간 현황과 클라우드 동기화를 지원합니다.',
            'btn-download': 'App Store에서 다운로드',
            'btn-support': '지원 문의',
            'features-title': '여행을 위한 최고의 동반자',
            'f1-title': '인터랙티브 비행 지도',
            'f1-desc': '출발지와 도착지를 곡선으로 잇는 아름다운 2D/3D 지도. 높은 해상도의 비행기 아이콘이 비행 궤적을 실시간 시각화합니다.',
            'f2-title': '정밀한 비행 통계',
            'f2-desc': '총 비행 거리 및 시간 자동 계산. 주로 탑승한 항공사, 공항, 비행 노선 및 기종의 직관적인 그래프 랭킹을 제공합니다.',
            'f3-title': '실시간 현황 (Live Activities)',
            'f3-desc': '잠금 화면 및 다이나믹 아일랜드에 최적화된 위젯으로 실시간 비행 상태 및 진행도를 손쉽게 파악할 수 있습니다.',
            'f4-title': '안전한 기기 간 동기화',
            'f4-desc': 'Firebase 보안 클라우드 백업. 네트워크가 끊긴 기내 오프라인 상황에서도 작성하고 온라인 연결 시 자동 동기화합니다.',
            'f5-title': 'CSV 데이터 가져오기',
            'f5-desc': '이전 비행 데이터가 있으신가요? 표준 CSV 형식을 통해 대량의 비행 기록을 손쉽게 가져오고 자유롭게 내보낼 수 있습니다.',
            'f6-title': '강력한 개인정보 보호',
            'f6-desc': '보안성이 높은 Apple 로그인을 사용합니다. 데이터 백업 목적 외에 사용자 정보를 광고 마케팅용으로 일절 추적하지 않습니다.',
            // Support form translations
            'support-title': '지원 센터',
            'support-subtitle': '질문, 피드백 또는 버그 제보가 있으시면 아래 양식을 통해 문의해 주세요.',
            'label-name': '이름',
            'label-email': '이메일 주소',
            'label-msg': '문의 내용',
            'placeholder-name': '이름을 입력하세요',
            'placeholder-email': '이메일을 입력하세요',
            'placeholder-msg': '여기에 문의 내용을 입력하세요...',
            'btn-submit': '메시지 보내기',
            'success-title': '메시지 전송 완료!',
            'success-desc': '문의가 정상적으로 접수되었습니다. 확인 후 신속히 답변해 드리겠습니다. 감사합니다!'
        }
    };

    const langSelector = document.getElementById('lang-select');
    if (langSelector) {
        langSelector.addEventListener('change', (e) => {
            setLanguage(e.target.value);
        });

        // Auto-detect browser language or fallback to Chinese
        const userLang = navigator.language || navigator.userLanguage;
        if (userLang.startsWith('en')) {
            langSelector.value = 'en';
        } else if (userLang.startsWith('ja')) {
            langSelector.value = 'ja';
        } else if (userLang.startsWith('ko')) {
            langSelector.value = 'ko';
        } else {
            langSelector.value = 'zh';
        }
        setLanguage(langSelector.value);
    }

    function setLanguage(lang) {
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                    // Update placeholder if applicable
                    element.placeholder = translations[lang][key];
                } else {
                    element.innerHTML = translations[lang][key];
                }
            }
        });
        document.documentElement.lang = lang;
        
        // Dynamic visibility for Multi-language Privacy Policy tabs
        const privacyTabs = document.querySelectorAll('.privacy-lang-tab');
        if (privacyTabs.length > 0) {
            privacyTabs.forEach(tab => {
                const targetLang = tab.getAttribute('data-lang');
                if (targetLang === lang) {
                    tab.style.display = 'block';
                } else {
                    tab.style.display = 'none';
                }
            });
        }
    }

    // 2. Support Form Submission with Web3Forms (Real Email Delivery)
    const supportForm = document.getElementById('support-form');
    const successMsg = document.getElementById('success-message');

    if (supportForm && successMsg) {
        supportForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const submitBtn = supportForm.querySelector('.form-submit-btn');
            const originalBtnText = submitBtn.innerHTML;
            
            // Change button state to sending
            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.7';
            submitBtn.innerText = 'Sending...';

            const formData = new FormData(supportForm);
            
            // Check if user set up their key
            const keyElement = document.getElementById('web3forms-key');
            if (keyElement && keyElement.value === 'YOUR_ACCESS_KEY_HERE') {
                alert('提示：您尚未在 support.html 中替換您的 Web3Forms Access Key。目前將以「模擬模式」完成送出。');
                animateSuccess();
                return;
            }

            // Real fetch submit to Web3Forms API
            fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: formData
            })
            .then(async (response) => {
                let json = await response.json();
                if (response.status == 200) {
                    animateSuccess();
                } else {
                    console.error(json);
                    alert(json.message || 'Error occurred while sending message.');
                    resetButton();
                }
            })
            .catch(error => {
                console.error(error);
                alert('Network error. Please try again later.');
                resetButton();
            });

            function resetButton() {
                submitBtn.disabled = false;
                submitBtn.style.opacity = '1';
                submitBtn.innerHTML = originalBtnText;
            }

            function animateSuccess() {
                supportForm.style.transition = 'opacity 0.4s ease';
                supportForm.style.opacity = '0';
                
                setTimeout(() => {
                    supportForm.style.display = 'none';
                    successMsg.style.display = 'block';
                    successMsg.style.opacity = '0';
                    
                    setTimeout(() => {
                        successMsg.style.transition = 'opacity 0.6s ease';
                        successMsg.style.opacity = '1';
                    }, 50);
                }, 400);
            }
        });
    }
});
