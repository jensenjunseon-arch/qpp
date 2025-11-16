// 문항 데이터
const questions = [
    { id: 1, text: "다른 사람의 마음을 잘 헤아린다", factor: "친화성", subfactor: "공감력", reverse: false },
    { id: 2, text: "깊게 생각하고 성찰하는 것을 좋아한다", factor: "개방성/지적성", subfactor: "예술적 개방성", reverse: false },
    { id: 3, text: "걱정이 많은 편이다", factor: "신경성", subfactor: "위축성", reverse: false },
    { id: 4, text: "남을 설득하는 능력이 있다", factor: "외향성", subfactor: "자기주장성", reverse: false },
    { id: 5, text: "웬만해서는 짜증내지 않는다", factor: "신경성", subfactor: "감정 기복", reverse: true },
    { id: 6, text: "작은 것 하나까지 신경 쓴다", factor: "성실성", subfactor: "질서성", reverse: false },
    { id: 7, text: "예술이 중요하다고 생각한다", factor: "개방성/지적성", subfactor: "예술적 개방성", reverse: false },
    { id: 8, text: "윗사람을 공경한다", factor: "친화성", subfactor: "예의성", reverse: false },
    { id: 9, text: "시작한 일은 끝까지 마무리한다", factor: "성실성", subfactor: "근면성", reverse: false },
    { id: 10, text: "음악 감상에 푹 빠져든다", factor: "개방성/지적성", subfactor: "예술적 개방성", reverse: false },
    { id: 11, text: "남에게 상처주는 말을 한다", factor: "친화성", subfactor: "예의성", reverse: true },
    { id: 12, text: "어려운 문제 푸는 것을 좋아한다", factor: "개방성/지적성", subfactor: "지적 탐구성", reverse: false },
    { id: 13, text: "할 일을 미루지 않는다", factor: "성실성", subfactor: "근면성", reverse: false },
    { id: 14, text: "주변을 늘 깔끔하게 유지한다", factor: "성실성", subfactor: "질서성", reverse: false },
    { id: 15, text: "모든 일을 완벽하게 하려고 한다", factor: "성실성", subfactor: "질서성", reverse: false },
    { id: 16, text: "새로운 것을 빨리 이해한다", factor: "개방성/지적성", subfactor: "지적 탐구성", reverse: false },
    { id: 17, text: "별것 아닌 일에도 쉽게 흥분한다", factor: "신경성", subfactor: "감정 기복", reverse: false },
    { id: 18, text: "개성이 강하다", factor: "외향성", subfactor: "자기주장성", reverse: false },
    { id: 19, text: "규칙을 잘 지킨다", factor: "성실성", subfactor: "질서성", reverse: false },
    { id: 20, text: "남을 이용해 먹는다", factor: "친화성", subfactor: "예의성", reverse: true },
    { id: 21, text: "시를 별로 좋아하지 않는다", factor: "개방성/지적성", subfactor: "예술적 개방성", reverse: false },
    { id: 22, text: "자신이 남보다 낫다고 생각한다", factor: "친화성", subfactor: "예의성", reverse: true },
    { id: 23, text: "다른 사람보다 먼저 행동을 취한다", factor: "외향성", subfactor: "자기주장성", reverse: false },
    { id: 24, text: "일이 많으면 금세 벅차다고 느낀다", factor: "신경성", subfactor: "위축성", reverse: false },
    { id: 25, text: "쉽게 의기소침해진다", factor: "신경성", subfactor: "위축성", reverse: false },
    { id: 26, text: "깊이 있는 토론을 좋아한다", factor: "개방성/지적성", subfactor: "지적 탐구성", reverse: false },
    { id: 27, text: "기분 변화가 심한 편이다", factor: "신경성", subfactor: "감정 기복", reverse: false },
    { id: 28, text: "사소한 것에도 위축감을 느낀다", factor: "신경성", subfactor: "위축성", reverse: false },
    { id: 29, text: "하고 있는 일에 집중을 잘 한다", factor: "성실성", subfactor: "근면성", reverse: false },
    { id: 30, text: "우울한 기분이 든다", factor: "신경성", subfactor: "위축성", reverse: false },
    { id: 31, text: "기쁠 때 감정 표현을 잘 한다", factor: "외향성", subfactor: "열정", reverse: false },
    { id: 32, text: "사교성이 좋다", factor: "외향성", subfactor: "열정", reverse: false },
    { id: 33, text: "새로운 사람들과 만나는 것을 즐긴다", factor: "외향성", subfactor: "열정", reverse: false },
    { id: 34, text: "강압적으로 보이기 싫어한다", factor: "친화성", subfactor: "예의성", reverse: false },
    { id: 35, text: "성격이 온화하고 다정하다", factor: "친화성", subfactor: "공감력", reverse: false },
    { id: 36, text: "스스로를 좋은 리더라고 생각한다", factor: "외향성", subfactor: "자기주장성", reverse: false },
    { id: 37, text: "세운 계획을 실행에 옮긴다", factor: "성실성", subfactor: "근면성", reverse: false },
    { id: 38, text: "감정 조절을 잘 한다", factor: "신경성", subfactor: "감정 기복", reverse: true },
    { id: 39, text: "웃음이 많다", factor: "외향성", subfactor: "열정", reverse: false },
    { id: 40, text: "정리정돈 되어 있는 상태를 좋아한다", factor: "성실성", subfactor: "질서성", reverse: false },
    { id: 41, text: "주도권을 잡고 앞장선다", factor: "외향성", subfactor: "자기주장성", reverse: false },
    { id: 42, text: "시간을 헛되이 보내지 않는다", factor: "성실성", subfactor: "근면성", reverse: false },
    { id: 43, text: "머리 속에 있는 생각을 명확하게 설명할 수 있다", factor: "개방성/지적성", subfactor: "지적 탐구성", reverse: false },
    { id: 44, text: "작은 일에도 쉽게 화가 난다", factor: "신경성", subfactor: "감정 기복", reverse: false },
    { id: 45, text: "남을 도와주는 것을 좋아한다", factor: "친화성", subfactor: "공감력", reverse: false },
    { id: 46, text: "어휘력이 풍부하다", factor: "개방성/지적성", subfactor: "지적 탐구성", reverse: false },
    { id: 47, text: "친구를 쉽게 사귀는 편이다", factor: "외향성", subfactor: "열정", reverse: false },
    { id: 48, text: "자연의 아름다움을 즐긴다", factor: "개방성/지적성", subfactor: "예술적 개방성", reverse: false },
    { id: 49, text: "다른 사람의 일에 관심이 많다", factor: "친화성", subfactor: "공감력", reverse: false },
    { id: 50, text: "주변 사람들 안부를 자주 묻는다", factor: "친화성", subfactor: "공감력", reverse: false }
];

// 하위요인별 문항 매핑
const subfactorMapping = {
    "공감력": [1, 35, 45, 49, 50],
    "예의성": [8, 11, 20, 22, 34],
    "예술적 개방성": [2, 7, 10, 21, 48],
    "지적 탐구성": [12, 16, 26, 43, 46],
    "위축성": [3, 24, 25, 28, 30],
    "감정 기복": [5, 17, 27, 38, 44],
    "자기주장성": [4, 18, 23, 36, 41],
    "열정": [31, 32, 33, 39, 47],
    "근면성": [9, 13, 29, 37, 42],
    "질서성": [6, 14, 15, 19, 40]
};

// 역코딩이 필요한 문항 ID
const reverseItems = [5, 11, 20, 22, 38];

// Likert 척도 라벨
const scaleLabels = {
    1: "전혀 그렇지 않다",
    2: "그렇지 않은 편이다",
    3: "보통이다",
    4: "그런 편이다",
    5: "매우 그렇다"
};

// 페이지 로드 시 문항 생성
document.addEventListener('DOMContentLoaded', function() {
    const questionsContainer = document.getElementById('questionsContainer');
    
    questions.forEach(question => {
        const questionItem = document.createElement('div');
        questionItem.className = 'question-item';
        
        const questionText = document.createElement('div');
        questionText.className = 'question-text';
        questionText.textContent = question.text;
        
        const radioGroup = document.createElement('div');
        radioGroup.className = 'radio-group';
        
        for (let i = 1; i <= 5; i++) {
            const radioOption = document.createElement('div');
            radioOption.className = 'radio-option';
            
            const radio = document.createElement('input');
            radio.type = 'radio';
            radio.name = `question_${question.id}`;
            radio.value = i;
            radio.id = `q${question.id}_${i}`;
            radio.required = true;
            
            const label = document.createElement('label');
            label.htmlFor = `q${question.id}_${i}`;
            label.textContent = scaleLabels[i];
            
            radioOption.appendChild(radio);
            radioOption.appendChild(label);
            radioGroup.appendChild(radioOption);
        }
        
        questionItem.appendChild(questionText);
        questionItem.appendChild(radioGroup);
        questionsContainer.appendChild(questionItem);
    });
});

// 역코딩 함수
function reverseScore(score) {
    return 6 - score;
}

// 점수를 0~100으로 환산
function convertTo100(score) {
    return 100 * (score - 1) / 4;
}

// 하위요인 점수 계산
function calculateSubfactorScores(responses) {
    const scores = {};
    
    Object.keys(subfactorMapping).forEach(subfactor => {
        const itemIds = subfactorMapping[subfactor];
        let sum = 0;
        let count = 0;
        
        itemIds.forEach(itemId => {
            const rawScore = parseInt(responses[itemId]);
            const score = reverseItems.includes(itemId) ? reverseScore(rawScore) : rawScore;
            sum += score;
            count++;
        });
        
        scores[subfactor] = sum / count;
    });
    
    return scores;
}

// Big Five 요인 점수 계산
function calculateFactorScores(subfactorScores) {
    return {
        "친화성": (subfactorScores["공감력"] + subfactorScores["예의성"]) / 2,
        "개방성/지적성": (subfactorScores["예술적 개방성"] + subfactorScores["지적 탐구성"]) / 2,
        "신경성": (subfactorScores["위축성"] + subfactorScores["감정 기복"]) / 2,
        "외향성": (subfactorScores["자기주장성"] + subfactorScores["열정"]) / 2,
        "성실성": (subfactorScores["근면성"] + subfactorScores["질서성"]) / 2
    };
}

// 페어 비교 해석 생성
function generatePairComparison(factorScores, subfactorScores) {
    const comparisons = [];
    
    // 1. 친화성 전체 vs 공감력 하위요인
    const diff1 = factorScores["친화성"] - subfactorScores["공감력"];
    if (diff1 > 0) {
        comparisons.push({
            pair: "친화성 vs 공감력",
            diff: diff1,
            text: `친화성 점수가 공감력보다 ${diff1.toFixed(2)}점 높습니다. 예의·배려 중심의 성향이 정서적인 공감 그 자체보다 더 두드러진 편입니다.`
        });
    } else {
        comparisons.push({
            pair: "친화성 vs 공감력",
            diff: diff1,
            text: `친화성 점수가 공감력보다 ${Math.abs(diff1).toFixed(2)}점 낮습니다. 정서적인 공감 능력이 예의나 배려보다 더 강하게 나타나는 편입니다.`
        });
    }
    
    // 2. 개방성/지적성 전체 vs 자기주장성 하위요인
    const diff2 = factorScores["개방성/지적성"] - subfactorScores["자기주장성"];
    if (diff2 > 0) {
        comparisons.push({
            pair: "개방성 vs 자기주장성",
            diff: diff2,
            text: `개방성이 자기주장성보다 ${diff2.toFixed(2)}점 높습니다. 아이디어의 깊이와 탐구가 일단 밀고 나가는 힘보다 더 강하게 나타납니다.`
        });
    } else {
        comparisons.push({
            pair: "개방성 vs 자기주장성",
            diff: diff2,
            text: `개방성이 자기주장성보다 ${Math.abs(diff2).toFixed(2)}점 낮습니다. 아이디어의 깊이보다, 일단 밀고 나가는 힘이 더 강하게 나타납니다.`
        });
    }
    
    // 3. 신경성 전체 vs 근면성 하위요인
    const diff3 = factorScores["신경성"] - subfactorScores["근면성"];
    if (diff3 > 0) {
        comparisons.push({
            pair: "신경성 vs 근면성",
            diff: diff3,
            text: `신경성 점수가 근면성보다 ${diff3.toFixed(2)}점 높습니다. 불안이나 감정 기복이 꾸준한 노력과 집중력보다 더 두드러지는 편입니다.`
        });
    } else {
        comparisons.push({
            pair: "신경성 vs 근면성",
            diff: diff3,
            text: `신경성 점수가 근면성보다 ${Math.abs(diff3).toFixed(2)}점 낮습니다. 꾸준한 노력과 집중력이 불안이나 감정 기복보다 더 강하게 나타나는 편입니다.`
        });
    }
    
    // 4. 외향성 전체 vs 질서성 하위요인
    const diff4 = factorScores["외향성"] - subfactorScores["질서성"];
    if (diff4 > 0) {
        comparisons.push({
            pair: "외향성 vs 질서성",
            diff: diff4,
            text: `외향성 점수가 질서성보다 ${diff4.toFixed(2)}점 높습니다. 사교성과 활발함이 체계적이고 정돈된 생활보다 더 두드러지는 편입니다.`
        });
    } else {
        comparisons.push({
            pair: "외향성 vs 질서성",
            diff: diff4,
            text: `외향성 점수가 질서성보다 ${Math.abs(diff4).toFixed(2)}점 낮습니다. 체계적이고 정돈된 생활이 사교성과 활발함보다 더 강하게 나타나는 편입니다.`
        });
    }
    
    // 5. 성실성 전체 vs 예술적 개방성 하위요인
    const diff5 = factorScores["성실성"] - subfactorScores["예술적 개방성"];
    if (diff5 > 0) {
        comparisons.push({
            pair: "성실성 vs 예술적 개방성",
            diff: diff5,
            text: `성실성 점수가 예술적 개방성보다 ${diff5.toFixed(2)}점 높습니다. 책임감과 체계성이 예술적 감수성과 창의적 사고보다 더 두드러지는 편입니다.`
        });
    } else {
        comparisons.push({
            pair: "성실성 vs 예술적 개방성",
            diff: diff5,
            text: `성실성 점수가 예술적 개방성보다 ${Math.abs(diff5).toFixed(2)}점 낮습니다. 예술적 감수성과 창의적 사고가 책임감과 체계성보다 더 강하게 나타나는 편입니다.`
        });
    }
    
    return comparisons;
}

// 결과 표시
function displayResults(factorScores, subfactorScores, userInfo) {
    const resultsContainer = document.getElementById('resultsContainer');
    resultsContainer.style.display = 'block';
    resultsContainer.innerHTML = '';
    
    // 결과 제목
    const title = document.createElement('h2');
    title.className = 'results-title';
    title.textContent = '검사 결과';
    resultsContainer.appendChild(title);
    
    // 사용자 정보 표시
    if (userInfo) {
        const userInfoDiv = document.createElement('div');
        userInfoDiv.className = 'user-info-display';
        userInfoDiv.innerHTML = `
            <p><strong>이름:</strong> ${userInfo.name}</p>
            <p><strong>성별:</strong> ${userInfo.gender}</p>
            <p><strong>직업:</strong> ${userInfo.job}</p>
        `;
        resultsContainer.appendChild(userInfoDiv);
    }
    
    // 페어별 그래프 섹션
    const graphSection = document.createElement('div');
    graphSection.className = 'results-section';
    
    const graphTitle = document.createElement('h3');
    graphTitle.className = 'section-title';
    graphTitle.textContent = '성격과 행동 균형 분석하기';
    graphSection.appendChild(graphTitle);
    
    // 페어 데이터 정의
    const pairs = [
        {
            title: "개방성 vs 자기주장성",
            left: { name: "개방성", score: convertTo100(factorScores["개방성/지적성"]) },
            right: { name: "자기주장성", score: convertTo100(subfactorScores["자기주장성"]) }
        },
        {
            title: "신경성 vs 근면성",
            left: { name: "신경성", score: convertTo100(factorScores["신경성"]) },
            right: { name: "근면성", score: convertTo100(subfactorScores["근면성"]) }
        },
        {
            title: "친화성 vs 공감력",
            left: { name: "친화성", score: convertTo100(factorScores["친화성"]) },
            right: { name: "공감력", score: convertTo100(subfactorScores["공감력"]) }
        },
        {
            title: "외향성 vs 질서성",
            left: { name: "외향성", score: convertTo100(factorScores["외향성"]) },
            right: { name: "질서성", score: convertTo100(subfactorScores["질서성"]) }
        },
        {
            title: "성실성 vs 예술적 개방성",
            left: { name: "성실성", score: convertTo100(factorScores["성실성"]) },
            right: { name: "예술적 개방성", score: convertTo100(subfactorScores["예술적 개방성"]) }
        }
    ];
    
    // 통합 페어 차트 (모든 페어를 한 차트에)
    const combinedPairChart = document.createElement('div');
    combinedPairChart.className = 'combined-pair-chart-container';
    
    const combinedChartTitle = document.createElement('h4');
    combinedChartTitle.className = 'combined-chart-title';
    combinedChartTitle.textContent = '검사 결과 전체 비교';
    combinedPairChart.appendChild(combinedChartTitle);
    
    const combinedChartWrapper = document.createElement('div');
    combinedChartWrapper.className = 'combined-chart-wrapper';
    
    // Y축 눈금 추가
    const yAxis = document.createElement('div');
    yAxis.className = 'y-axis';
    const yAxisLabels = [100, 80, 60, 40, 20, 0];
    yAxisLabels.forEach(label => {
        const yAxisLabel = document.createElement('div');
        yAxisLabel.className = 'y-axis-label';
        yAxisLabel.textContent = label;
        yAxis.appendChild(yAxisLabel);
    });
    combinedChartWrapper.appendChild(yAxis);
    
    const combinedChartContent = document.createElement('div');
    combinedChartContent.className = 'combined-pair-chart';
    
    pairs.forEach(pair => {
        const pairGroup = document.createElement('div');
        pairGroup.className = 'pair-group';
        
        const pairGroupTitle = document.createElement('div');
        pairGroupTitle.className = 'pair-group-title';
        pairGroupTitle.textContent = pair.title.replace(' vs ', ' vs ');
        pairGroup.appendChild(pairGroupTitle);
        
        const pairBars = document.createElement('div');
        pairBars.className = 'pair-bars';
        
        // 왼쪽 항목
        const leftBarItem = document.createElement('div');
        leftBarItem.className = 'combined-bar-item';
        
        const leftBarLabel = document.createElement('div');
        leftBarLabel.className = 'combined-bar-label';
        leftBarLabel.textContent = pair.left.name;
        leftBarItem.appendChild(leftBarLabel);
        
        const leftBarWrapper = document.createElement('div');
        leftBarWrapper.className = 'combined-bar-wrapper';
        
        const leftBar = document.createElement('div');
        leftBar.className = 'combined-bar left-combined-bar';
        leftBar.style.height = `${pair.left.score}%`;
        leftBarWrapper.appendChild(leftBar);
        
        const leftBarValue = document.createElement('div');
        leftBarValue.className = 'combined-bar-value';
        leftBarValue.textContent = `${pair.left.score.toFixed(1)}`;
        leftBarItem.appendChild(leftBarWrapper);
        leftBarItem.appendChild(leftBarValue);
        
        // 오른쪽 항목
        const rightBarItem = document.createElement('div');
        rightBarItem.className = 'combined-bar-item';
        
        const rightBarLabel = document.createElement('div');
        rightBarLabel.className = 'combined-bar-label';
        rightBarLabel.textContent = pair.right.name;
        rightBarItem.appendChild(rightBarLabel);
        
        const rightBarWrapper = document.createElement('div');
        rightBarWrapper.className = 'combined-bar-wrapper';
        
        const rightBar = document.createElement('div');
        rightBar.className = 'combined-bar right-combined-bar';
        rightBar.style.height = `${pair.right.score}%`;
        rightBarWrapper.appendChild(rightBar);
        
        const rightBarValue = document.createElement('div');
        rightBarValue.className = 'combined-bar-value';
        rightBarValue.textContent = `${pair.right.score.toFixed(1)}`;
        rightBarItem.appendChild(rightBarWrapper);
        rightBarItem.appendChild(rightBarValue);
        
        pairBars.appendChild(leftBarItem);
        pairBars.appendChild(rightBarItem);
        pairGroup.appendChild(pairBars);
        combinedChartContent.appendChild(pairGroup);
    });
    
    combinedChartWrapper.appendChild(combinedChartContent);
    combinedPairChart.appendChild(combinedChartWrapper);
    graphSection.appendChild(combinedPairChart);
    
    // 각 페어에 대한 개별 그래프 생성
    pairs.forEach(pair => {
        const pairContainer = document.createElement('div');
        pairContainer.className = 'pair-graph-container';
        
        const pairTitle = document.createElement('h4');
        pairTitle.className = 'pair-title';
        pairTitle.textContent = pair.title;
        pairContainer.appendChild(pairTitle);
        
        const graphContainer = document.createElement('div');
        graphContainer.className = 'graph-container';
        
        // 왼쪽 항목
        const leftItem = document.createElement('div');
        leftItem.className = 'graph-item';
        
        const leftLabel = document.createElement('div');
        leftLabel.className = 'graph-label';
        leftLabel.textContent = pair.left.name;
        leftItem.appendChild(leftLabel);
        
        const leftBarContainer = document.createElement('div');
        leftBarContainer.className = 'bar-container';
        
        const leftBar = document.createElement('div');
        leftBar.className = 'bar left-bar';
        leftBar.style.width = `${pair.left.score}%`;
        leftBarContainer.appendChild(leftBar);
        
        const leftScore = document.createElement('div');
        leftScore.className = 'bar-score';
        leftScore.textContent = `${pair.left.score.toFixed(1)}점`;
        leftItem.appendChild(leftBarContainer);
        leftItem.appendChild(leftScore);
        
        // 오른쪽 항목
        const rightItem = document.createElement('div');
        rightItem.className = 'graph-item';
        
        const rightLabel = document.createElement('div');
        rightLabel.className = 'graph-label';
        rightLabel.textContent = pair.right.name;
        rightItem.appendChild(rightLabel);
        
        const rightBarContainer = document.createElement('div');
        rightBarContainer.className = 'bar-container';
        
        const rightBar = document.createElement('div');
        rightBar.className = 'bar right-bar';
        rightBar.style.width = `${pair.right.score}%`;
        rightBarContainer.appendChild(rightBar);
        
        const rightScore = document.createElement('div');
        rightScore.className = 'bar-score';
        rightScore.textContent = `${pair.right.score.toFixed(1)}점`;
        rightItem.appendChild(rightBarContainer);
        rightItem.appendChild(rightScore);
        
        graphContainer.appendChild(leftItem);
        graphContainer.appendChild(rightItem);
        pairContainer.appendChild(graphContainer);
        graphSection.appendChild(pairContainer);
    });
    
    resultsContainer.appendChild(graphSection);
    
    // 결과 영역으로 스크롤
    resultsContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// 폼 제출 처리
document.getElementById('surveyForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // 사용자 정보 수집
    const userName = document.getElementById('userName').value.trim();
    const userGender = document.getElementById('userGender').value;
    const userJob = document.getElementById('userJob').value.trim();
    
    // 사용자 정보 검증
    if (!userName || !userGender || !userJob) {
        alert('이름, 성별, 직업을 모두 입력해 주세요.');
        return;
    }
    
    const userInfo = {
        name: userName,
        gender: userGender,
        job: userJob
    };
    
    // 모든 응답 수집
    const responses = {};
    let allAnswered = true;
    
    questions.forEach(question => {
        const selected = document.querySelector(`input[name="question_${question.id}"]:checked`);
        if (!selected) {
            allAnswered = false;
        } else {
            responses[question.id] = selected.value;
        }
    });
    
    // 검증
    if (!allAnswered) {
        alert('모든 문항에 응답해 주세요.');
        return;
    }
    
    // 점수 계산
    const subfactorScores = calculateSubfactorScores(responses);
    const factorScores = calculateFactorScores(subfactorScores);
    
    // 결과 표시
    displayResults(factorScores, subfactorScores, userInfo);
});

