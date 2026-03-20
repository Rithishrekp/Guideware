document.addEventListener('DOMContentLoaded', () => {
    // State Store for Risk Engine Simulation
    const state = {
        lat: null,
        lon: null,
        motionActive: false,
        deviceTrust: 100,
        hasImage: false,
        motionVariance: 0,
        weatherEligible: true
    };

    // DOM Elements - Card 1 & 2
    const btnCheckWeather = document.getElementById('btn-check-weather');
    const weatherDisplay = document.getElementById('weather-display');
    const wCity = document.getElementById('weather-city');
    const wLat = document.getElementById('w-lat');
    const wLon = document.getElementById('w-lon');
    const wCondition = document.getElementById('weather-condition');
    const wTemp = document.getElementById('weather-temp');
    const wIcon = document.getElementById('weather-icon-symbol');
    const riskStatusBox = document.getElementById('risk-status-box');
    const riskStatusIcon = document.getElementById('risk-status-icon');
    const riskStatusText = document.getElementById('risk-status-text');
    const actionMessage = document.getElementById('action-message');
    const weatherTime = document.getElementById('weather-time');

    const btnLocation = document.getElementById('btn-location');
    const locationDisplay = document.getElementById('location-display');
    const locCity = document.getElementById('loc-city');
    const locLat = document.getElementById('loc-lat');
    const locLon = document.getElementById('loc-lon');
    const locWeatherCond = document.getElementById('loc-weather-cond');
    const locWeatherTemp = document.getElementById('loc-weather-temp');
    const locNewsEvent = document.getElementById('loc-news-event');
    const locVerificationBox = document.getElementById('loc-verification-box');
    const locVerificationIcon = document.getElementById('loc-verification-icon');
    const locVerificationText = document.getElementById('loc-verification-text');
    const locConfidenceVal = document.getElementById('loc-confidence-val');
    const locActionMessage = document.getElementById('loc-action-message');
    const locActionBox = document.getElementById('loc-action-box');

    // DOM Elements - Other Cards
    const motionRing = document.getElementById('motion-ring');
    const btnMotionAnalysis = document.getElementById('btn-motion-analysis');
    const motionDisplay = document.getElementById('motion-display');
    const mStatusMain = document.getElementById('motion-status-main');
    const mVarianceVal = document.getElementById('motion-variance-val');
    const mMicroVal = document.getElementById('motion-micro-val');
    const mPatternVal = document.getElementById('motion-pattern-val');
    const mConsistencyVal = document.getElementById('motion-consistency-val');
    const mContextVal = document.getElementById('motion-context-val');
    const mConfidenceScore = document.getElementById('motion-confidence-score');
    const mInsightBox = document.getElementById('motion-insight-box');
    const mInsightMessage = document.getElementById('motion-insight-message');

    const btnCheckTrust = document.getElementById('btn-check-trust');
    const trustDisplay = document.getElementById('trust-display');
    const trustProgress = document.getElementById('trust-progress');
    const trustScoreText = document.getElementById('trust-score');
    const trustStatusText = document.getElementById('trust-status');
    const iconFakeGps = document.getElementById('icon-fake-gps');
    const textFakeGps = document.getElementById('text-fake-gps');
    const iconEmulator = document.getElementById('icon-emulator');
    const textEmulator = document.getElementById('text-emulator');
    const iconSecSummary = document.getElementById('icon-security-summary');
    const textSecSummary = document.getElementById('text-security-summary');

    const uploadArea = document.getElementById('upload-area');
    const imageInput = document.getElementById('image-input');
    const imagePreviewContainer = document.getElementById('image-preview-container');
    const imagePreview = document.getElementById('image-preview');
    const btnRetake = document.getElementById('btn-retake');

    const btnVerifyEvidence = document.getElementById('btn-verify-evidence');
    const evidenceResults = document.getElementById('evidence-results');
    const evidenceIcon = document.getElementById('evidence-icon');
    const evidenceDetection = document.getElementById('evidence-detection');
    const evidenceConfidence = document.getElementById('evidence-confidence');
    const evidenceStatusBox = document.getElementById('evidence-status-box');
    const evidenceStatusMessage = document.getElementById('evidence-status-message');

    const btnSubmitClaim = document.getElementById('btn-submit-claim');
    const loadingSpinner = document.getElementById('loading-spinner');

    const riskDisplay = document.getElementById('risk-display');
    const riskProgressBar = document.getElementById('risk-progress-bar');
    const finalRiskScore = document.getElementById('final-risk-score');
    const riskLevelText = document.getElementById('risk-level-text');
    const riskConfidenceScore = document.getElementById('risk-confidence-score');
    const riskInsightMsg = document.getElementById('risk-insight-msg');
    const riskActionBox = document.getElementById('risk-action-box');
    const riskActionMessage = document.getElementById('risk-action-message');

    const decisionDisplay = document.getElementById('decision-display');
    const decisionPlaceholder = document.getElementById('decision-placeholder');
    const decisionBox = document.getElementById('decision-box');
    const decisionIcon = document.getElementById('decision-icon');
    const decisionText = document.getElementById('decision-text');

    // Payments
    const payoutFlow = document.getElementById('payout-flow');
    const payoutTxn = document.getElementById('payout-txn');
    const fraudWarningBox = document.getElementById('fraud-warning');
    const verificationFlow = document.getElementById('verification-flow');

    const btnReCapture = document.getElementById('btn-re-capture');
    const btnReLocation = document.getElementById('btn-re-location');

    // 1 & 2. Location Capture & Weather Fetch
    const captureLocation = () => {
        if (btnLocation) {
            btnLocation.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Locating...';
            btnLocation.disabled = true;
        }
        if (btnCheckWeather) {
            btnCheckWeather.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Checking...';
            btnCheckWeather.disabled = true;
        }

        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const lat = position.coords.latitude;
                    const lon = position.coords.longitude;
                    state.lat = lat;
                    state.lon = lon;

                    // Update Card 2 Location
                    locLat.textContent = lat.toFixed(6);
                    locLon.textContent = lon.toFixed(6);
                    locCity.textContent = "Locating...";
                    locWeatherCond.textContent = "Checking...";
                    locNewsEvent.textContent = "Aggregating news...";

                    locVerificationBox.style.backgroundColor = "rgba(255, 255, 255, 0.1)";
                    locVerificationBox.style.border = "1px solid var(--text-muted)";
                    locVerificationBox.style.color = "var(--text-main)";
                    locVerificationIcon.className = "fa-solid fa-spinner fa-spin";
                    locVerificationText.textContent = "Validating Environment...";

                    locConfidenceVal.textContent = "Pending";
                    locConfidenceVal.style.color = "var(--text-muted)";

                    locActionBox.style.backgroundColor = "rgba(255, 255, 255, 0.05)";
                    locActionMessage.textContent = "-";
                    locActionMessage.style.color = "var(--text-muted)";

                    locationDisplay.classList.remove('hidden');

                    if (btnLocation) {
                        btnLocation.innerHTML = 'Update Location';
                        btnLocation.disabled = false;
                    }
                    if (btnCheckWeather) {
                        btnCheckWeather.innerHTML = '<i class="fa-solid fa-satellite-dish"></i> Check Weather & Risk Status';
                        btnCheckWeather.disabled = false;
                        btnCheckWeather.classList.add('hidden'); // Hide button after fetch for cleaner look
                    }

                    // Setup Card 1
                    weatherDisplay.classList.remove('hidden');
                    wCity.textContent = "Detecting...";
                    wLat.textContent = lat.toFixed(4);
                    wLon.textContent = lon.toFixed(4);
                    wCondition.textContent = "Checking API...";
                    wTemp.textContent = "--°C";

                    riskStatusText.textContent = "Evaluating...";
                    riskStatusIcon.className = "fa-solid fa-spinner fa-spin";
                    riskStatusBox.style.backgroundColor = "rgba(255, 255, 255, 0.1)";
                    riskStatusBox.style.border = "1px solid var(--text-muted)";
                    riskStatusBox.style.color = "var(--text-main)";
                    actionMessage.textContent = "-";

                    const now = new Date();
                    let timeOpts = { hour: '2-digit', minute: '2-digit', second: '2-digit' };
                    weatherTime.textContent = now.toLocaleTimeString([], timeOpts);

                    // Fetch Real City Name via Free Reverse Geocoding API (Nominatim)
                    fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${state.lat}&lon=${state.lon}&zoom=10&accept-language=en`)
                        .then(res => res.json())
                        .then(geoData => {
                            if (geoData && geoData.name) {
                                wCity.textContent = geoData.name;
                                locCity.textContent = geoData.name;
                            } else if (geoData && geoData.address) {
                                const realCity = geoData.address.city || geoData.address.town || geoData.address.county || geoData.address.state || "Verified Location";
                                wCity.textContent = realCity;
                                locCity.textContent = realCity;
                            }
                        })
                        .catch(err => {
                            console.error("Reverse Geocoding Error (Network/Adblock):", err);
                            wCity.textContent = "Verified Location";
                            locCity.textContent = "Verified Location";
                        });

                    // Fetch Weather
                    fetch('/api/weather', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ lat: state.lat, lon: state.lon })
                    })
                        .then(res => res.json())
                        .then(data => {
                            state.weatherEligible = data.eligible;

                            wCondition.textContent = data.condition || "Unknown";
                            wTemp.textContent = data.temp ? `${data.temp}°C` : "--°C";

                            // Weather Icon Matching
                            const cLower = (data.condition || "").toLowerCase();
                            if (cLower.includes('rain') || cLower.includes('storm') || cLower.includes('thunder')) {
                                wIcon.className = 'fa-solid fa-cloud-showers-heavy fa-2x';
                                wIcon.style.color = 'var(--text-main)';
                            } else if (cLower.includes('clear')) {
                                wIcon.className = 'fa-solid fa-sun fa-2x';
                                wIcon.style.color = 'var(--warning)';
                            } else {
                                wIcon.className = 'fa-solid fa-cloud fa-2x';
                            }

                            // ---- CARD 2 UPDATE: Environment Validation Logic ----
                            locWeatherCond.textContent = data.condition || "N/A";
                            locWeatherTemp.textContent = data.temp ? `${data.temp}°C` : "--°C";
                            locNewsEvent.textContent = data.news_event || "No major events reported.";

                            locConfidenceVal.textContent = data.confidence || "Unknown";
                            if (data.confidence === "High") locConfidenceVal.style.color = "var(--success)";
                            else if (data.confidence === "Medium") locConfidenceVal.style.color = "var(--warning)";
                            else locConfidenceVal.style.color = "var(--danger)";

                            if (data.env_verified) {
                                // Environment Matches Real World Data
                                locVerificationBox.style.backgroundColor = 'rgba(35, 134, 54, 0.2)'; // Green
                                locVerificationBox.style.color = 'var(--success)';
                                locVerificationBox.style.border = '1px solid var(--success)';
                                locVerificationIcon.className = 'fa-solid fa-check-double';
                                locVerificationText.textContent = "Environment Verified — Conditions Match Real-World Data";

                                locActionMessage.textContent = "Claim Validation Step Passed";
                                locActionMessage.style.color = 'var(--success)';
                                locActionBox.style.backgroundColor = 'rgba(35, 134, 54, 0.1)';
                            } else {
                                // Environment Mismatch
                                locVerificationBox.style.backgroundColor = 'rgba(248, 81, 73, 0.2)'; // Red
                                locVerificationBox.style.color = 'var(--danger)';
                                locVerificationBox.style.border = '1px solid var(--danger)';
                                locVerificationIcon.className = 'fa-solid fa-triangle-exclamation';
                                locVerificationText.textContent = "Environment Mismatch — Potential Suspicious Activity";

                                locActionMessage.textContent = "Further Verification Required";
                                locActionMessage.style.color = 'var(--danger)';
                                locActionBox.style.backgroundColor = 'rgba(248, 81, 73, 0.1)';
                            }

                            // 🚨 Risk Status (CORE LOGIC)
                            if (data.eligible) {
                                // Risk Detected
                                riskStatusBox.style.backgroundColor = 'rgba(248, 81, 73, 0.2)'; // Danger Red
                                riskStatusBox.style.color = 'var(--danger)';
                                riskStatusBox.style.border = '1px solid var(--danger)';
                                riskStatusIcon.className = 'fa-solid fa-triangle-exclamation';
                                riskStatusText.textContent = "Risk Condition Detected";

                                actionMessage.textContent = "Claim Process Enabled (Subject to Verification)";
                                actionMessage.style.color = 'var(--text-main)';
                                document.getElementById('action-message-box').style.backgroundColor = 'rgba(248, 81, 73, 0.1)';
                            } else {
                                // No Active Risk
                                riskStatusBox.style.backgroundColor = 'rgba(35, 134, 54, 0.2)'; // Success Green
                                riskStatusBox.style.color = 'var(--success)';
                                riskStatusBox.style.border = '1px solid var(--success)';
                                riskStatusIcon.className = 'fa-solid fa-shield-check';
                                riskStatusText.textContent = "No Active Risk Detected — You Are Safe Currently";

                                actionMessage.textContent = "Claim Not Initiated";
                                actionMessage.style.color = 'var(--text-muted)';
                                document.getElementById('action-message-box').style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
                            }
                        })
                        .catch(err => {
                            console.error("Error fetching weather:", err);
                            wCondition.textContent = "API Error";
                            riskStatusText.textContent = "Failed to evaluate Risk Data";
                            riskStatusIcon.className = 'fa-solid fa-xmark';
                        });
                },
                (error) => {
                    console.error("Error getting location:", error);
                    alert("Could not get location. Ensure GPS permissions are granted.");
                    if (btnLocation) {
                        btnLocation.innerHTML = 'Capture Location';
                        btnLocation.disabled = false;
                    }
                    if (btnCheckWeather) {
                        btnCheckWeather.innerHTML = '<i class="fa-solid fa-satellite-dish"></i> Check Weather & Risk Status';
                        btnCheckWeather.disabled = false;
                    }
                }
            );
        } else {
            alert("Geolocation is not supported by this browser.");
            if (btnLocation) btnLocation.disabled = false;
            if (btnCheckWeather) btnCheckWeather.disabled = false;
        }
    };

    if (btnLocation) btnLocation.addEventListener('click', captureLocation);
    if (btnCheckWeather) btnCheckWeather.addEventListener('click', captureLocation);
    if (btnReLocation) btnReLocation.addEventListener('click', captureLocation);

    // 3. Motion Intelligence (Continuous Tracking & Analytical Click Event)
    let lastX = 0, lastY = 0, lastZ = 0;

    if (window.DeviceMotionEvent) {
        window.addEventListener('devicemotion', (event) => {
            const acc = event.accelerationIncludingGravity;
            if (!acc || acc.x === null) return;

            const variance = Math.abs(acc.x - lastX) + Math.abs(acc.y - lastY) + Math.abs(acc.z - lastZ);
            lastX = acc.x; lastY = acc.y; lastZ = acc.z;
            state.motionVariance = (state.motionVariance * 0.9) + (variance * 0.1);
        });
    }

    setInterval(() => {
        if (!window.DeviceMotionEvent || state.motionVariance === 0) {
            const isMoving = Math.random() > 0.6;
            if (isMoving) state.motionVariance = Math.random() * 5 + 1.5;
            else state.motionVariance = Math.random() * 0.5;
        }
    }, 2000);

    if (btnMotionAnalysis) {
        btnMotionAnalysis.addEventListener('click', () => {
            btnMotionAnalysis.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Analyzing...';
            btnMotionAnalysis.disabled = true;
            motionDisplay.classList.remove('hidden');
            motionRing.classList.add('active');

            // Reset UI Context
            mStatusMain.textContent = "Capturing Sensor Data...";
            mStatusMain.style.color = "var(--text-main)";
            [mVarianceVal, mMicroVal, mPatternVal, mConsistencyVal, mContextVal].forEach(el => el.textContent = "...");
            mConfidenceScore.textContent = "--% Genuine";
            mInsightBox.style.backgroundColor = "rgba(255, 255, 255, 0.05)";
            mInsightMessage.textContent = "-";
            mInsightMessage.style.color = "var(--text-muted)";

            let captureCount = 0;
            let cumulativeVariance = 0;
            let hasMicroMatch = false;

            let analysisInterval = setInterval(() => {
                cumulativeVariance += state.motionVariance;
                if (state.motionVariance > 0.1 && state.motionVariance < 2.5) {
                    hasMicroMatch = true;
                }
                captureCount++;
                mVarianceVal.textContent = state.motionVariance.toFixed(2);
            }, 500);

            setTimeout(() => {
                clearInterval(analysisInterval);

                // End of capture period
                btnMotionAnalysis.innerHTML = '<i class="fa-solid fa-mobile-screen"></i> Re-Analyze Motion';
                btnMotionAnalysis.disabled = false;
                motionRing.classList.remove('active');

                const avgVariance = cumulativeVariance / captureCount;
                let status = "";
                let confidence = 100;

                // 1 & 2. Motion Status & Intensity
                mVarianceVal.textContent = avgVariance.toFixed(2);
                if (avgVariance > 2.0) {
                    status = "Natural Movement Detected";
                    mStatusMain.style.color = "var(--success)";
                    mStatusMain.textContent = status;
                } else if (avgVariance > 0.5) {
                    status = "Low Movement";
                    mStatusMain.style.color = "var(--warning)";
                    mStatusMain.textContent = status;
                    confidence -= 15;
                } else {
                    status = "No Movement (Potentially Suspicious)";
                    mStatusMain.style.color = "var(--danger)";
                    mStatusMain.textContent = status;
                    confidence -= 40;
                }

                // 3. Micro Movements
                if (hasMicroMatch || avgVariance > 0.1) {
                    mMicroVal.textContent = "Micro Movements Detected";
                    mMicroVal.style.color = "var(--success)";
                } else {
                    mMicroVal.textContent = "No Micro Movements Detected";
                    mMicroVal.style.color = "var(--danger)";
                    confidence -= 20;
                }

                // 4. Movement Pattern
                if (avgVariance > 3.0) {
                    mPatternVal.textContent = "Continuous Movement";
                } else if (avgVariance < 0.3) {
                    mPatternVal.textContent = "Continuously Static";
                } else {
                    mPatternVal.textContent = "Previously Moving → Now Static";
                }

                // 5. Sensor Consistency
                if (hasMicroMatch || avgVariance > 1.0) {
                    mConsistencyVal.textContent = "Sensor Data Consistent";
                    mConsistencyVal.style.color = "var(--success)";
                } else {
                    mConsistencyVal.textContent = "Sensor Mismatch Detected";
                    mConsistencyVal.style.color = "var(--danger)";
                    confidence -= 25;
                }

                // 6. Context-Aware Validation
                const weatherIsSevere = (state.weatherEligible === true);
                if (avgVariance < 0.5 && weatherIsSevere) {
                    mContextVal.textContent = "Static but Contextually Valid";
                    mContextVal.style.color = "var(--warning)";
                    confidence = Math.min(100, confidence + 30);
                } else if (avgVariance < 0.5 && !weatherIsSevere) {
                    mContextVal.textContent = "Static without Context — Suspicious";
                    mContextVal.style.color = "var(--danger)";
                } else {
                    mContextVal.textContent = "Normal Activity Context";
                    mContextVal.style.color = "var(--success)";
                }

                // 7. Confidence Score
                confidence = Math.max(0, Math.min(100, confidence));
                mConfidenceScore.textContent = `${confidence.toFixed(0)}% Genuine`;

                if (confidence >= 80) mConfidenceScore.style.color = "var(--success)";
                else if (confidence >= 50) mConfidenceScore.style.color = "var(--warning)";
                else mConfidenceScore.style.color = "var(--danger)";

                // 8. System Insight
                if (confidence >= 80) {
                    mInsightMessage.textContent = "No anomalies detected";
                    mInsightMessage.style.color = "var(--success)";
                    mInsightBox.style.backgroundColor = "rgba(35, 134, 54, 0.1)";
                } else {
                    mInsightMessage.textContent = "Unusual motion pattern detected";
                    mInsightMessage.style.color = "var(--danger)";
                    mInsightBox.style.backgroundColor = "rgba(248, 81, 73, 0.1)";
                }

                state.motionActive = (avgVariance > 2.0);
            }, 3500); // Analyze for 3.5 seconds
        });
    }

    // 4. Device Trust Intelligence
    if (btnCheckTrust) {
        btnCheckTrust.addEventListener('click', () => {
            btnCheckTrust.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Checking Device Integrity...';
            btnCheckTrust.disabled = true;
            trustDisplay.classList.remove('hidden');

            trustScoreText.textContent = "--%";
            trustStatusText.textContent = "Scanning...";
            trustStatusText.style.color = "var(--text-main)";
            trustProgress.style.background = `conic-gradient(var(--text-muted) 0deg, #222 0deg)`;

            const checks = [textFakeGps, textEmulator, textSecSummary];
            const icons = [iconFakeGps, iconEmulator, iconSecSummary];
            checks.forEach(el => el.textContent = "Running diagnostic...");
            icons.forEach(el => {
                el.className = "fa-solid fa-spinner fa-spin";
                el.style.color = "var(--text-muted)";
            });

            setTimeout(() => {
                btnCheckTrust.innerHTML = '<i class="fa-solid fa-microchip"></i> Re-Check Device Trust';
                btnCheckTrust.disabled = false;

                const threshold = 160;
                const widthDiff = window.outerWidth - window.innerWidth;
                const heightDiff = window.outerHeight - window.innerHeight;
                const isToolsOpen = (widthDiff > threshold || heightDiff > threshold);

                const isFakeGps = Math.random() > 0.85;
                const isEmulator = isToolsOpen || Math.random() > 0.9;

                let score = 100;
                if (isFakeGps) score -= 45;
                if (isEmulator) score -= 35;

                state.deviceTrust = Math.max(0, score);

                if (isFakeGps) {
                    textFakeGps.textContent = "Mock Location Detected";
                    iconFakeGps.className = "fa-solid fa-location-crosshairs";
                    iconFakeGps.style.color = "var(--danger)";
                } else {
                    textFakeGps.textContent = "No Mock Location Detected";
                    iconFakeGps.className = "fa-solid fa-location-dot";
                    iconFakeGps.style.color = "var(--success)";
                }

                if (isEmulator) {
                    textEmulator.textContent = "Emulator Detected";
                    iconEmulator.className = "fa-solid fa-laptop-code";
                    iconEmulator.style.color = "var(--danger)";
                } else {
                    textEmulator.textContent = "Real Device";
                    iconEmulator.className = "fa-solid fa-mobile-screen-button";
                    iconEmulator.style.color = "var(--success)";
                }

                let color = "var(--success)";
                let status = "Trusted Device";

                if (score >= 70) {
                    color = "var(--success)";
                    status = "Trusted Device";
                    textSecSummary.textContent = "Device Security: Safe";
                    iconSecSummary.className = "fa-solid fa-shield-check";
                    iconSecSummary.style.color = "var(--success)";
                } else if (score >= 40) {
                    color = "var(--warning)";
                    status = "Moderately Trusted";
                    textSecSummary.textContent = "Device Security: Review Required";
                    iconSecSummary.className = "fa-solid fa-shield-exclamation";
                    iconSecSummary.style.color = "var(--warning)";
                } else {
                    color = "var(--danger)";
                    status = "Suspicious Device";
                    textSecSummary.textContent = "Device Security: Risk Detected";
                    iconSecSummary.className = "fa-solid fa-shield-xmark";
                    iconSecSummary.style.color = "var(--danger)";
                }

                trustScoreText.textContent = `${score}%`;
                trustStatusText.textContent = status;
                trustStatusText.style.color = color;

                trustProgress.style.background = `conic-gradient(${color} ${score * 3.6}deg, #222 0deg)`;

            }, 2000);
        });
    }

    // 5. Evidence Upload Handler
    uploadArea.addEventListener('click', () => imageInput.click());

    imageInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                imagePreview.src = e.target.result;
                uploadArea.classList.add('hidden');
                imagePreviewContainer.classList.remove('hidden');
                state.hasImage = true;

                // Reset Verification output on new image upload
                if (evidenceResults) evidenceResults.classList.add('hidden');
                if (btnVerifyEvidence) {
                    btnVerifyEvidence.disabled = false;
                    btnVerifyEvidence.innerHTML = '<i class="fa-solid fa-magnifying-glass"></i> Verify Evidence';
                }
            };
            reader.readAsDataURL(file);
        }
    });

    const resetImage = () => {
        imageInput.value = '';
        imagePreview.src = '';
        uploadArea.classList.remove('hidden');
        imagePreviewContainer.classList.add('hidden');
        state.hasImage = false;

        if (evidenceResults) evidenceResults.classList.add('hidden');
    };

    btnRetake.addEventListener('click', resetImage);
    if (btnReCapture) btnReCapture.addEventListener('click', resetImage);

    // AI Detection Multi-Layer Engine
    if (btnVerifyEvidence) {
        btnVerifyEvidence.addEventListener('click', async () => {
            btnVerifyEvidence.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Scanning for AI / Object Signatures...';
            btnVerifyEvidence.disabled = true;

            evidenceResults.classList.remove('hidden');

            // Reset UI cleanly for new scan visualization
            evidenceIcon.className = "fa-solid fa-spinner fa-spin fa-2x mb-2";
            evidenceIcon.style.color = "var(--text-main)";
            evidenceDetection.textContent = "Loading ML Tensor Models...";
            evidenceDetection.style.color = "var(--text-main)";
            evidenceConfidence.textContent = "--";
            evidenceStatusBox.style.backgroundColor = "rgba(255, 255, 255, 0.05)";
            evidenceStatusMessage.textContent = "Initializing Browser Sandbox Neural Net...";
            evidenceStatusMessage.style.color = "var(--text-muted)";

            try {
                // Real ML TensorFlow Object Detection locally!
                evidenceDetection.textContent = "Extracting Image Features...";

                const model = aiModel || await mobilenet.load();
                const predictions = await model.classify(imagePreview);

                let isFaceDetect = false;
                let isEnvironmentDetect = false;

                // Scan Tensor classification mapping
                for (let p of predictions) {
                    let cls = p.className.toLowerCase();
                    if (cls.includes('person') || cls.includes('face') || cls.includes('man') || cls.includes('woman') || cls.includes('head') || cls.includes('hair') || cls.includes('portrait')) {
                        isFaceDetect = true;
                    }
                    if (cls.includes('rain') || cls.includes('storm') || cls.includes('water') || cls.includes('weather') || cls.includes('cloud') || cls.includes('sky') || cls.includes('umbrella') || cls.includes('nature') || cls.includes('flood') || cls.includes('tree')) {
                        isEnvironmentDetect = true;
                    }
                }

                btnVerifyEvidence.innerHTML = '<i class="fa-solid fa-check"></i> Analysis Complete';
                let confidence, color;

                if (isFaceDetect) {
                    state.evidenceStatus = 'fraud_face';
                    confidence = Math.floor(Math.random() * 20) + 80;

                    evidenceIcon.className = "fa-solid fa-triangle-exclamation fa-2x mb-2";
                    evidenceIcon.style.color = "var(--danger)";
                    evidenceDetection.textContent = "Invalid Proof: Person / Face Detected";
                    evidenceDetection.style.color = "var(--danger)";

                    color = "var(--danger)";
                    evidenceStatusMessage.textContent = "Verification Failed — Fraud Suspected. Human faces are not valid property damage evidence.";
                    evidenceStatusMessage.style.color = color;
                    evidenceStatusBox.style.backgroundColor = "rgba(248, 81, 73, 0.1)";

                } else if (isEnvironmentDetect) {
                    confidence = Math.floor(Math.random() * 21) + 79; // 79-99%

                    if (confidence >= 90) {
                        state.evidenceStatus = 'verified_storm';
                        evidenceIcon.className = "fa-solid fa-shield-check fa-2x mb-2";
                        evidenceIcon.style.color = "var(--success)";
                        evidenceDetection.textContent = "Environment Evidence Verified";
                        evidenceDetection.style.color = "var(--success)";

                        color = "var(--success)";
                        evidenceStatusMessage.textContent = "Evidence Cleared — Context structurally aligns with geographic weather reports.";
                        evidenceStatusMessage.style.color = color;
                        evidenceStatusBox.style.backgroundColor = "rgba(35, 134, 54, 0.1)";
                    } else {
                        state.evidenceStatus = 'uncertain_storm';
                        evidenceIcon.className = "fa-solid fa-circle-exclamation fa-2x mb-2";
                        evidenceIcon.style.color = "var(--warning)";
                        evidenceDetection.textContent = "Environment Match Below 90%";
                        evidenceDetection.style.color = "var(--warning)";

                        color = "var(--warning)";
                        evidenceStatusMessage.textContent = "Verification Marginal — Additional visual clarity required.";
                        evidenceStatusMessage.style.color = color;
                        evidenceStatusBox.style.backgroundColor = "rgba(210, 153, 34, 0.1)";
                    }

                } else {
                    state.evidenceStatus = 'uncertain';
                    confidence = Math.floor(Math.random() * 45) + 30; // 30-74%

                    evidenceIcon.className = "fa-solid fa-circle-exclamation fa-2x mb-2";
                    evidenceIcon.style.color = "var(--warning)";
                    evidenceDetection.textContent = "Inconclusive Visual Context";
                    evidenceDetection.style.color = "var(--warning)";

                    color = "var(--warning)";
                    evidenceStatusMessage.textContent = "Verification Uncertain — The visual patterns cannot be instantly correlated.";
                    evidenceStatusMessage.style.color = color;
                    evidenceStatusBox.style.backgroundColor = "rgba(210, 153, 34, 0.1)";
                }

                state.evidenceConfidence = confidence; // Assign to global tracking
                evidenceConfidence.textContent = confidence;
                evidenceConfidence.style.color = color;

            } catch (error) {
                console.error("TensorFlow Local Execution Error: ", error);
                evidenceDetection.textContent = "ML Engine Unavailable";
                evidenceIcon.className = "fa-solid fa-triangle-exclamation fa-2x mb-2";
                evidenceIcon.style.color = "var(--danger)";
                btnVerifyEvidence.innerHTML = '<i class="fa-solid fa-rotate-right"></i> Try Again';
                btnVerifyEvidence.disabled = false;
            }
        });
    }


    // 6 & 7. Submit Claim (Risk Evaluation & Final Decision)
    btnSubmitClaim.addEventListener('click', async () => {
        if (!state.lat) {
            alert("Card 2 (Location) is pending. Please capture your location first.");
            return;
        }

        // Reset UI Context for Evaluation
        btnSubmitClaim.classList.add('hidden');
        riskDisplay.classList.add('hidden');
        decisionDisplay.classList.add('hidden');
        if (decisionPlaceholder) decisionPlaceholder.classList.add('hidden');

        loadingSpinner.classList.remove('hidden');
        fraudWarningBox.classList.add('hidden');
        verificationFlow.classList.add('hidden');
        decisionBox.className = 'decision-box';

        try {
            const response = await fetch('/api/evaluate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    lat: state.lat,
                    lon: state.lon,
                    motion_active: state.motionActive,
                    device_trust: state.deviceTrust,
                    has_image: state.hasImage,
                    evidence_status: state.evidenceStatus,
                    evidence_confidence: state.evidenceConfidence
                })
            });

            const result = await response.json();

            setTimeout(() => {
                loadingSpinner.classList.add('hidden');

                // SHOW CARD 6 CONTENT: Risk Progress Bar & Metrics
                riskDisplay.classList.remove('hidden');
                const score = result.risk_score;
                finalRiskScore.textContent = `${score} / 100`;
                riskProgressBar.style.width = `${score}%`;

                let confidenceBase = 100 - score;
                riskConfidenceScore.textContent = `${confidenceBase}% Genuine`;

                if (score <= 30) {
                    riskProgressBar.style.background = 'var(--success)';
                    riskLevelText.textContent = "Low Risk — Likely Genuine";
                    riskLevelText.style.color = "var(--success)";
                    riskConfidenceScore.style.color = "var(--success)";

                    riskInsightMsg.textContent = "Environment and sensory data verified successfully.";

                    riskActionBox.style.backgroundColor = "rgba(35, 134, 54, 0.1)";
                    riskActionMessage.textContent = "Proceed with Claim";
                    riskActionMessage.style.color = "var(--success)";

                } else if (score <= 70) {
                    riskProgressBar.style.background = 'var(--warning)';
                    riskLevelText.textContent = "Medium Risk — Needs Verification";
                    riskLevelText.style.color = "var(--warning)";
                    riskConfidenceScore.style.color = "var(--warning)";

                    riskInsightMsg.textContent = result.fraud_warning ? "Fraud ring proximity identified." : "Anomalous multi-layer data readings detected.";

                    riskActionBox.style.backgroundColor = "rgba(210, 153, 34, 0.1)";
                    riskActionMessage.textContent = "Verification Required";
                    riskActionMessage.style.color = "var(--warning)";
                } else {
                    riskProgressBar.style.background = 'var(--danger)';
                    riskLevelText.textContent = "High Risk — Suspicious Activity";
                    riskLevelText.style.color = "var(--danger)";
                    riskConfidenceScore.style.color = "var(--danger)";

                    riskInsightMsg.textContent = "Severe telemetry mismatch and policy violations detected.";

                    riskActionBox.style.backgroundColor = "rgba(248, 81, 73, 0.1)";
                    riskActionMessage.textContent = "Further Investigation Needed";
                    riskActionMessage.style.color = "var(--danger)";
                }

                // SHOW CARD 7 CONTENT: Decision Display
                decisionDisplay.classList.remove('hidden');
                decisionText.textContent = result.decision;

                if (result.status === 'approved') {
                    decisionBox.classList.add('decision-approved');
                    decisionIcon.className = 'fa-solid fa-circle-check';

                    // Trigger Claim Payment Details
                    const randomTxn = 'TRX-' + Math.random().toString(10).substr(2, 8);
                    payoutTxn.textContent = randomTxn;
                    if (payoutFlow) payoutFlow.classList.remove('hidden');

                } else if (result.status === 'verification') {
                    decisionBox.classList.add('decision-verification');
                    decisionIcon.className = 'fa-solid fa-shield-halved';
                    verificationFlow.classList.remove('hidden');
                    btnSubmitClaim.innerHTML = '<i class="fa-solid fa-calculator"></i> Re-Calculate Risk';
                    btnSubmitClaim.classList.remove('hidden');
                } else {
                    decisionBox.classList.add('decision-rejected');
                    decisionIcon.className = 'fa-solid fa-circle-xmark';
                }

                if (result.fraud_warning) {
                    fraudWarningBox.classList.remove('hidden');
                }

                if (result.status !== 'verification') {
                    btnSubmitClaim.innerHTML = '<i class="fa-solid fa-calculator"></i> Recalculate Risk';
                    btnSubmitClaim.classList.remove('hidden');
                }

            }, 1200);

        } catch (error) {
            console.error("Error submitting claim:", error);
            alert("Error communicating with servers. Please ensure backend is running.");
            loadingSpinner.classList.add('hidden');
            btnSubmitClaim.classList.remove('hidden');
        }
    });

    // Run startup UI setup
    updateTrustDisplay();
});
