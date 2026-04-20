// 밸런스게임 질문 데이터
const balanceQuestions = [
    // 1️⃣ 가볍게 시작하는 술자리 밸런스게임 15개
    {
        question: "소주만 마시기 vs 맥주만 마시기",
        choiceA: "소주만 마시기",
        choiceB: "맥주만 마시기",
        emojiA: "🍶",
        emojiB: "🍺"
    },
    {
        question: "안주 없이 술만 마시기 vs 안주만 먹고 술 거의 못 마시기",
        choiceA: "안주 없이 술만 마시기",
        choiceB: "안주만 먹고 술 거의 못 마시기",
        emojiA: "🥃",
        emojiB: "🍖"
    },
    {
        question: "술 마시면 말 많아지기 vs 술 마시면 갑자기 조용해지기",
        choiceA: "술 마시면 말 많아지기",
        choiceB: "술 마시면 갑자기 조용해지기",
        emojiA: "🗣️",
        emojiB: "🤫"
    },
    {
        question: "술자리에서 제일 먼저 취하기 vs 끝까지 멀쩡한데 다 챙겨야 하기",
        choiceA: "술자리에서 제일 먼저 취하기",
        choiceB: "끝까지 멀쩡한데 다 챙겨야 하기",
        emojiA: "😵",
        emojiB: "🦸"
    },
    {
        question: "회식은 1차만 하고 집 가기 vs 2차까지 가는데 다음날 숙취 지옥",
        choiceA: "회식은 1차만 하고 집 가기",
        choiceB: "2차까지 가는데 다음날 숙취 지옥",
        emojiA: "🏠",
        emojiB: "😫"
    },
    {
        question: "평생 물회에 소주 vs 평생 치킨에 맥주",
        choiceA: "평생 물회에 소주",
        choiceB: "평생 치킨에 맥주",
        emojiA: "🍣",
        emojiB: "🍗"
    },
    {
        question: "술게임 다 져서 원샷 담당 vs 술게임 룰 하나도 몰라서 계속 헤매기",
        choiceA: "술게임 다 져서 원샷 담당",
        choiceB: "술게임 룰 하나도 몰라서 계속 헤매기",
        emojiA: "🥂",
        emojiB: "🤷"
    },
    {
        question: "술자리에서 옆사람이 계속 잔 채워주기 vs 내가 계속 남 잔 채워주기",
        choiceA: "술자리에서 옆사람이 계속 잔 채워주기",
        choiceB: "내가 계속 남 잔 채워주기",
        emojiA: "🍶",
        emojiB: "🍻"
    },
    {
        question: "술자리 텐션 담당 되기 vs 웃고만 있는데 계속 주목받기",
        choiceA: "술자리 텐션 담당 되기",
        choiceB: "웃고만 있는데 계속 주목받기",
        emojiA: "🎤",
        emojiB: "😄"
    },
    {
        question: "평생 술 마시면 기억 다 남기 vs 술 마시면 필름 한 번씩 끊기",
        choiceA: "평생 술 마시면 기억 다 남기",
        choiceB: "술 마시면 필름 한 번씩 끊기",
        emojiA: "🧠",
        emojiB: "🎞️"
    },
    {
        question: "술자리에서 안주 고르기 담당 vs 술 고르기 담당",
        choiceA: "술자리에서 안주 고르기 담당",
        choiceB: "술 고르기 담당",
        emojiA: "🍽️",
        emojiB: "🍾"
    },
    {
        question: "소맥만 가능 vs 하이볼만 가능",
        choiceA: "소맥만 가능",
        choiceB: "하이볼만 가능",
        emojiA: "🥤",
        emojiB: "🥃"
    },
    {
        question: "첫 잔부터 달리기 vs 끝까지 천천히 마시기",
        choiceA: "첫 잔부터 달리기",
        choiceB: "끝까지 천천히 마시기",
        emojiA: "🏃",
        emojiB: "🚶"
    },
    {
        question: "취하면 애교 많아지기 vs 취하면 쓸데없이 진지해지기",
        choiceA: "취하면 애교 많아지기",
        choiceB: "취하면 쓸데없이 진지해지기",
        emojiA: "🥰",
        emojiB: "🤔"
    },
    {
        question: "술자리에서 항상 사진 찍히기 vs 맨날 안 찍혔다가 이상한 사진 한 장만 남기기",
        choiceA: "술자리에서 항상 사진 찍히기",
        choiceB: "맨날 안 찍혔다가 이상한 사진 한 장만 남기기",
        emojiA: "📸",
        emojiB: "🤪"
    },

    // 2️⃣ 민망해서 더 터지는 질문 15개
    {
        question: "술 취해서 전 애인에게 전화 걸기 vs 술 취해서 교수님한테 카톡 보내기",
        choiceA: "술 취해서 전 애인에게 전화 걸기",
        choiceB: "술 취해서 교수님한테 카톡 보내기",
        emojiA: "📞",
        emojiB: "👨‍🏫"
    },
    {
        question: "건배사 갑자기 맡기 vs 노래방 첫 곡 강제로 시키기",
        choiceA: "건배사 갑자기 맡기",
        choiceB: "노래방 첫 곡 강제로 시키기",
        emojiA: "🎤",
        emojiB: "🎶"
    },
    {
        question: "좋아하는 사람 앞에서 취해서 주사 나오기 vs 좋아하는 사람 앞에서 멀쩡한 척하다 실수하기",
        choiceA: "좋아하는 사람 앞에서 취해서 주사 나오기",
        choiceB: "좋아하는 사람 앞에서 멀쩡한 척하다 실수하기",
        emojiA: "🤪",
        emojiB: "😅"
    },
    {
        question: "술자리 단체사진에서 혼자 눈 감기 vs 혼자 브이 포즈 과하게 하고 찍히기",
        choiceA: "술자리 단체사진에서 혼자 눈 감기",
        choiceB: "혼자 브이 포즈 과하게 하고 찍히기",
        emojiA: "😑",
        emojiB: "✌️"
    },
    {
        question: "술자리에서 내가 한 말 다 녹음돼서 다음날 듣기 vs 내가 춘 춤 영상 다음날 보기",
        choiceA: "술자리에서 내가 한 말 다 녹음돼서 다음날 듣기",
        choiceB: "내가 춘 춤 영상 다음날 보기",
        emojiA: "🎙️",
        emojiB: "💃"
    },
    {
        question: "취해서 친구 어깨에 기대 잠들기 vs 취해서 혼자 과몰입 연설하기",
        choiceA: "취해서 친구 어깨에 기대 잠들기",
        choiceB: "취해서 혼자 과몰입 연설하기",
        emojiA: "😴",
        emojiB: "🎭"
    },
    {
        question: "썸 타는 사람 앞에서 술 흘리기 vs 썸 타는 사람 앞에서 발음 계속 꼬이기",
        choiceA: "썸 타는 사람 앞에서 술 흘리기",
        choiceB: "썸 타는 사람 앞에서 발음 계속 꼬이기",
        emojiA: "🍷",
        emojiB: "🗣️"
    },
    {
        question: "회식에서 실수로 상사 별명 말하기 vs 친구들 술자리에서 엄마한테 영상통화 오기",
        choiceA: "회식에서 실수로 상사 별명 말하기",
        choiceB: "친구들 술자리에서 엄마한테 영상통화 오기",
        emojiA: "👔",
        emojiB: "👩"
    },
    {
        question: "화장실 다녀오다 테이블 잘못 찾아가기 vs 아는 척했는데 전혀 모르는 사람인 상황",
        choiceA: "화장실 다녀오다 테이블 잘못 찾아가기",
        choiceB: "아는 척했는데 전혀 모르는 사람인 상황",
        emojiA: "🚽",
        emojiB: "😳"
    },
    {
        question: "술 마시고 웃음 버튼 눌려서 못 멈추기 vs 갑자기 감성 올라와서 눈물 날 것 같아지기",
        choiceA: "술 마시고 웃음 버튼 눌려서 못 멈추기",
        choiceB: "갑자기 감성 올라와서 눈물 날 것 같아지기",
        emojiA: "😂",
        emojiB: "🥲"
    },
    {
        question: "취해서 이름 세 번 물어보기 vs 취해서 이미 들은 얘기 다섯 번 다시 물어보기",
        choiceA: "취해서 이름 세 번 물어보기",
        choiceB: "취해서 이미 들은 얘기 다섯 번 다시 물어보기",
        emojiA: "🤔",
        emojiB: "🙄"
    },
    {
        question: "친구가 내 흑역사 대신 다 말해주기 vs 내가 친구 흑역사 대신 다 까발리기",
        choiceA: "친구가 내 흑역사 대신 다 말해주기",
        choiceB: "내가 친구 흑역사 대신 다 까발리기",
        emojiA: "🤐",
        emojiB: "🗣️"
    },
    {
        question: "술게임 벌칙으로 노래 부르기 vs 벌칙으로 짧은 춤추기",
        choiceA: "술게임 벌칙으로 노래 부르기",
        choiceB: "벌칙으로 짧은 춤추기",
        emojiA: "🎤",
        emojiB: "💃"
    },
    {
        question: "취해서 단톡방에 셀카 올리기 vs 취해서 인스타 스토리 올리기",
        choiceA: "취해서 단톡방에 셀카 올리기",
        choiceB: "취해서 인스타 스토리 올리기",
        emojiA: "📱",
        emojiB: "📸"
    },
    {
        question: "술자리 끝나고 귀가길 기억 안 나기 vs 집은 갔는데 왜 갔는지 기억 안 나기",
        choiceA: "술자리 끝나고 귀가길 기억 안 나기",
        choiceB: "집은 갔는데 왜 갔는지 기억 안 나기",
        emojiA: "🧭",
        emojiB: "🏠"
    },

    // 3️⃣ 은근히 토론 길어지는 질문 10개
    {
        question: "술친구 많은데 깊은 친구 없음 vs 친한 친구 적지만 진짜 깊게 지내기",
        choiceA: "술친구 많은데 깊은 친구 없음",
        choiceB: "친한 친구 적지만 진짜 깊게 지내기",
        emojiA: "👥",
        emojiB: "🤝"
    },
    {
        question: "취하면 더 솔직해지기 vs 취해도 끝까지 숨기기",
        choiceA: "취하면 더 솔직해지기",
        choiceB: "취해도 끝까지 숨기기",
        emojiA: "😌",
        emojiB: "🎭"
    },
    {
        question: "지금 당장 100만원 받기 vs 평생 술값 반값으로 살기",
        choiceA: "지금 당장 100만원 받기",
        choiceB: "평생 술값 반값으로 살기",
        emojiA: "💰",
        emojiB: "🍻"
    },
    {
        question: "술자리 자주 있지만 매번 피곤하기 vs 술자리 거의 없지만 부르면 무조건 재밌기",
        choiceA: "술자리 자주 있지만 매번 피곤하기",
        choiceB: "술자리 거의 없지만 부르면 무조건 재밌기",
        emojiA: "😴",
        emojiB: "🎉"
    },
    {
        question: "술자리에서 늘 인기 많은 사람 되기 vs 조용하지만 찐친 많은 사람 되기",
        choiceA: "술자리에서 늘 인기 많은 사람 되기",
        choiceB: "조용하지만 찐친 많은 사람 되기",
        emojiA: "🌟",
        emojiB: "🤫"
    },
    {
        question: "평생 회식만 가기 vs 평생 MT만 가기",
        choiceA: "평생 회식만 가기",
        choiceB: "평생 MT만 가기",
        emojiA: "🏢",
        emojiB: "🏕️"
    },
    {
        question: "숙취 없는 대신 술 맛 못 느끼기 vs 술맛은 좋은데 숙취 매번 심하기",
        choiceA: "숙취 없는 대신 술 맛 못 느끼기",
        choiceB: "술맛은 좋은데 숙취 매번 심하기",
        emojiA: "😐",
        emojiB: "🤢"
    },
    {
        question: "술 마시면 인간관계 좋아지기 vs 술 안 마셔도 인간관계 탄탄하기",
        choiceA: "술 마시면 인간관계 좋아지기",
        choiceB: "술 안 마셔도 인간관계 탄탄하기",
        emojiA: "🍻",
        emojiB: "🤝"
    },
    {
        question: "술자리에서 내가 분위기 담당 vs 항상 다른 사람이 분위기 살리고 나는 편하게 있기",
        choiceA: "술자리에서 내가 분위기 담당",
        choiceB: "항상 다른 사람이 분위기 살리고 나는 편하게 있기",
        emojiA: "🎤",
        emojiB: "😌"
    },
    {
        question: "취해서 진심 말하기 vs 안 취한 상태에서 끝까지 참기",
        choiceA: "취해서 진심 말하기",
        choiceB: "안 취한 상태에서 끝까지 참기",
        emojiA: "💬",
        emojiB: "🤐"
    },

    // 4️⃣ 술자리 마무리용 질문 10개
    {
        question: "오늘 여기서 집 가기 vs 한 군데만 더 가기",
        choiceA: "오늘 여기서 집 가기",
        choiceB: "한 군데만 더 가기",
        emojiA: "🏠",
        emojiB: "➡️"
    },
    {
        question: "집 가서 바로 자기 vs 집 가서 라면 먹고 자기",
        choiceA: "집 가서 바로 자기",
        choiceB: "집 가서 라면 먹고 자기",
        emojiA: "😴",
        emojiB: "🍜"
    },
    {
        question: "내일 숙취 확정 vs 오늘 텐션 반만 올리기",
        choiceA: "내일 숙취 확정",
        choiceB: "오늘 텐션 반만 올리기",
        emojiA: "😫",
        emojiB: "😐"
    },
    {
        question: "취한 친구 챙겨서 같이 귀가하기 vs 각자 알아서 귀가하기",
        choiceA: "취한 친구 챙겨서 같이 귀가하기",
        choiceB: "각자 알아서 귀가하기",
        emojiA: "🤝",
        emojiB: "🚶"
    },
    {
        question: "오늘 있었던 일 전부 기억하기 vs 재밌게 놀았는데 중간 기억 날아가기",
        choiceA: "오늘 있었던 일 전부 기억하기",
        choiceB: "재