window.AptViewerConfig = (() => {
  const CSV_URL = ""; // 전체 CSV URL을 알고 있다면 여기에 입력하세요.
  const SHEET_ID = "14_LmYmNlC6pTaHo6nCr292XhSnImzN-G5yef8EUUGC4"; // 스프레드시트 ID
  const SHEET_GID = "0"; // summary 시트 gid (기본 첫 번째 시트)

  const REGION_IDX = 1;

  const normalizeColumn = (value) => (value || "").toString().replace(/\s+/g, "");

  const HIDDEN_COLUMNS = new Set(
    [
      "단지접근키",
      "구조",
      "전고점",
      "전고점시기",
      "고점대비하락률",
      "대표면적",
      "원본 전용면적",
      "자동수집 식별자",
      "매매 관측일",
      "매매 거래 표본 수",
      "전세 관측일",
      "전세 거래 표본 수"
    ].map(normalizeColumn)
  );

  const OPTIONAL_COLUMNS = new Set([
    "전세갯수", "매매가 출처", "매매 계약일", "전세가 출처", "전세 계약일", "규제지역"
  ].map(normalizeColumn));

  const NUMERIC_FILTER_COLUMNS = new Set(
    [
      "세대수",
      "공급평형",
      "공급 평형",
      "전용면적",
      "전용 면적",
      "매매가",
      "전세가",
      "전세가율",
      "투자금",
      "투자금(매-전)",
      "투자금(대출60%)",
      "투자금(대출40%)"
    ].map(normalizeColumn)
  );

  const COLUMN_GROUPS = [
    {
      title: "단지정보",
      columns: [
        "최근수정일",
        "지역구",
        "생활권(동)",
        "단지명",
        "준공년월",
        "세대수",
        "단지접근키",
        "공급평형",
        "공급 평형",
        "전용면적",
        "전용 면적",
        "구조",
        "규제지역"
      ]
    },
    { title: "전고점 정보", columns: ["전고점", "전고점 시기", "전고점시기"] },
    {
      title: "시세",
      columns: [
        "매매가",
        "전세가",
        "전세가율",
        "투자금",
        "투자금(매-전)",
        "투자금(대출60%)",
        "투자금(대출40%)",
        "전세갯수",
        "고점대비하락률",
        "매매가 출처",
        "매매 계약일",
        "전세가 출처",
        "전세 계약일"
      ]
    }
  ];

  const getGroupTitle = (name) => {
    const normalized = normalizeColumn(name);
    for (const group of COLUMN_GROUPS) {
      if (group.columns.map(normalizeColumn).includes(normalized)) return group.title;
    }
    return "기타";
  };

  const buildCsvUrl = () => {
    if (CSV_URL) return CSV_URL;
    if (!SHEET_ID) return "";
    return `https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv&gid=${SHEET_GID}`;
  };

  const parseNumber = (value) => {
    const cleaned = (value || "").toString().replace(/[^\d.-]/g, "");
    if (!cleaned) return null;
    const parsed = Number(cleaned);
    return Number.isNaN(parsed) ? null : parsed;
  };

  return {
    CSV_URL,
    SHEET_ID,
    SHEET_GID,
    REGION_IDX,
    normalizeColumn,
    HIDDEN_COLUMNS,
    OPTIONAL_COLUMNS,
    NUMERIC_FILTER_COLUMNS,
    COLUMN_GROUPS,
    getGroupTitle,
    buildCsvUrl,
    parseNumber
  };
})();
