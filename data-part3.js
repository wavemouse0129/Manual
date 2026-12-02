window.MANUAL_PART_3 = {
  id: "part-3",
  title: "Part 03. Special Handling",
  pages: [
    {
      page: 1,
      items: [
        { type: "line", id: "p3-1-1", text: "Part 03. Special Handling" },
        { type: "line", id: "p3-1-2", text: "■ INF(=Infant): 24개월 미만" },
        { type: "line", id: "p3-1-3", text: "INF FBA: 1pc 10kg & BBSTRL (BAG 10kg ↑: PSM 처리)" },
        { type: "line", id: "p3-1-4", text: "수속완료 후 PR1으로 부모 E-TKT & INF E-TKT 잘 물려있는 지 확인 필수!" },
        { type: "line", id: "p3-1-5", text: "수속완료 후 PR1으로 부모 & INF APIS DUPE 없는지 확인 필수!" },
        { type: "line", id: "p3-1-6", text: "같은 한 열(ABC - 1명 / JKL - 1명)만 배정 가능 : 산소마스크 때문" },
        { type: "line", id: "p3-1-7", text: "18세 이상의 성인 1명은 최대 2명의 INF 동반가능" },
        { type: "line", id: "p3-1-8", text: "단, 두 번째 INF는 항공권을 CHD로 구매 & 휴대용 카시트 등의 전용좌석 구비 필수!" },
        { type: "line", id: "p3-1-9", text: "↓ INF E-TKT" },
        { type: "image", id: "p3-1-img1", src: "./assets/part3/p01_img1.png" },
        { type: "line", id: "p3-1-10", text: "ETKD:TN/7811214177321 ISSUED BY: AMADEUS ORG/DST: SEL/SHA ARL-I E/R: Q/NON-END/RER.RFD KRW20000 TOUR CODE: PASSENGER: SUN/TIANQI (INFANT) EXCH: CONJ TKT; O FM:1ICN MU 5034 R 08MAR 1620 OK RSFWKR, IN9 1PC LIFT/BOARDED TO: --T1 RL: MLWXQ8 /4376M91A BG:3/32K BN:153 IRR PVG FC: SEL MU SHA14.29NUC14.29END ROE1167.753000 FARE: EQUIV.FARE TAX: TOTAL: KRW 16700|FOP:CC3/CA/5534XXXXXXXX2619/0217/178772/S AUD 19.00 ΟΙ: AUD 19.00 TKTN: 781-1214177321" },
        { type: "line", id: "p3-1-11", text: "↓ Function 화면: ITEM란에 [INF] 확인 가능" },
        { type: "image", id: "p3-1-img2", src: "./assets/part3/p01_img2.png" },
        { type: "line", id: "p3-1-12", text: "Selected PAX (CTRL+F1) Terminal (CTRL+F2) Seat Map (CTRL+F3) FLTNO. DATE BD ETD ETA LAYOUT GATE TYPE REGISTER ST MODE Code Sharing Fligl MU892 20250507 1510 1540 1655 J8Y148 132 320/14K B1035 CC HOST KE5873 +CRML8 WCHS 1Y/ /DEPU 1Y/LD 2115 HC76432 CREW:2/6 Selected Passenger List(Total 1 Passenger(s) Dest YNJ) NAME | C | ST | BN/SB | SN | GRP | PNR | BAG | ITEM JIN/LINAMS 1 | Q | BD | 024 | *7J | F3 | PZ5DXN | 1/15 | ET PSM PSPT CKIN INF D" },
        { type: "line", id: "p3-1-13", text: "↓ DCS 화면: [INF] 표시 및 INF E-TKT & INF 이름 & INF 여권정보 입력된 내용 확인 가능" },
        { type: "image", id: "p3-1-img3", src: "./assets/part3/p01_img3.png" },
        { type: "line", id: "p3-1-14", text: ">PR1 PR: MU892/07MAY25QICN, 1 1. JIN/LINAMS F3 BN024 *7J PNR RL PZ5DXN QYNJ ASR BAG1/15/0 F1/0 OSR SNR7C-L AQQ/FCL/KOR GOV/FCL/CHN ESTA/Z/CHN INE1/10 IDOCS FBA/2PC IFBA/1PC ET TKNE/7812876658608/1 ET TKNE/INF7812876658610/1 INF-T HK1 PIAO/ZHUHE 30NOV23 SEC TXT-CHN OK TO BOARD SEC TXT-KOR 00 CLEARED PSE-/INF-HK1 PIAO/ZHUHE 30NOV23 CTC-15526786820/CTC MUC 1A-01MAY25-1103-T SEL/1670-8208 MYREALTRIP-FLIGGY PSPT-EH6426129/CHN/29DEC87/F/H PSPT-EP3141848/CHN/30NOV23/M/H/INF 1" }
      ]
    },
    {
      page: 2,
      items: [
        { type: "image", id: "p3-2-img1", src: "./assets/part3/p02_img1.png" },
        { type: "image", id: "p3-2-img2", src: "./assets/part3/p02_img2.png" },
        { type: "line", id: "p3-2-1", text: "INF Apis clear APIS Reading: F2 → 부모 APIS READING → ALT+1(UPDATE API) → INF API(ALT+3) → INF APIS창 생성 → INF APIS READING → Update INF API(U) → INF APIS DONE CHK Editing (F4) 5. Baggage (F5) 6. Seat Map (F6) 'INGMS (Q) Gender(G) Male Female Birth Date Update API(ALT+1) (YY) (MM) (DD) INF API(ALT+3) In-TransMan API passport check Infant PSPT View, add,modify specified passenger's infant passport info Expiry Infant Passpo Surname(X) Firstname Birthplace(B) Nationality(Y) ID Number(D) ID Type Issue Country(Q) Γ Valid Time(V) (YY) Primary Holder(H) YES (MM) (DD) No INF PSPT(P) Passenger Current Country Of Residence Expiry Time(E) (YY) (MM) (DD) YES No Gender(G) Male Birthday (YY) In-Transit(N) YES Female (MM) (DD) No Destination(A) City State Country Zip (MANDATORY--IF VISIT US) Phone VISA Info ID Number(1) ID Type Issue Country Valid Time (YY) (MM) (DD) Expiry Time (YY) (MM) (DD) Other Info ID Number(O) Valid Time (YY) ID Type (MM) Issue Country (DD) Expiry Time (YY) (MM) (DD) Contact Dept(S) City Phone State Refresh INF API(R) Country Zip Update INF API(U)" },
        { type: "line", id: "p3-2-2", text: "INF E-TKT 안 물려 있을 때 RN 부모이름 INF 에디팅 & PSM 삭제 INF E-TKT 물리기 INF 수속 Cancel(C) PW1, INF PW1,PSM ETKD TN/ INF TKT PU#1, INF1성/이름, ET1 or PA#1, INF1성/이름, ET1 APIS 입력 PA1,INF1성/이름, R31C" },
        { type: "line", id: "p3-2-3", text: "2" }
      ]
    },
    {
      page: 3,
      items: [
        { type: "image", id: "p3-3-img1", src: "./assets/part3/p03_img1.png" },
        { type: "image", id: "p3-3-img2", src: "./assets/part3/p03_img2.png" },
        { type: "line", id: "p3-3-1", text: "TRAVELSKY 수속 F4 → SSR CODE → INF CHK → OPTION에서 이름과 E-TKT NBR입력 (예약상 이름으로 입력) UPDATE 1.P Select (F1) 2. Doc Chack (F2) 3. Chack (P3) PAX No SSR Code(B) Name() ETKT PAX Nar LEIYANG INF-INFANT WCH-Wheelchairs SPAI-Special Meal VIP-Very important Pax El-Electronic Ficlient 2. Doc Check (F2) PAX No 1 PAX Name LEVYANG SSR Code(R) INF-INFANT Options Narse(N) LEIBAOBAO ETKT 8803936587105 Other Itern Options Editing (14) 5. Baggage (FS) 6. Saat Map (16) 1. Check In (F3) PAX Bditing (F4) 5. Baggage (FS) 6. Other tem(T) Options INF APIS Reading → F10 → 수속 PA1, INF1KIM/AGI Editing (F4) 5. Baggage (F5) 6. Seat Map (F6) Infant API passport check Infant PSPT View, add, modify specified passenger's infant passport info 'INGMS Gender(G) Male Birth Date Female (YY) (MM) (DD) In-Transit(N) Yes No Update (ALT+1) Delete(ALT+2) ETKT ALT 2) Gate Comment(ALT+4) Print Voucher(ALT- ) Par Detail(ALT+7) Finish (AlT+0) Update (ALT+1) FTKT(ALT 3) Gaster Correrer(ALT-4) Print cher (ALT+6) Par Detail (ALT+7) Finish ALT-0 Update API(ALT+1) Timatic (ALT+2) INF API(ALT+3) Surname(X) Firstname Birthplace(B) Nationality(Y) Passenger Current Country Of Residence Gender(G) Male Birthday (YY) In-Transit(N) YES Female (MM) No (DD) ID Number(D) ID Type Issue Country(Q) Valid Time(V) (YY) (MM) (DD) Primary Holder(H) YES No INF PSPT(P) YES Expiry Time(E) (YY) (MM) (DD) No Destination(A) City State Country Zip (MANDATORY--IF VISIT US) Phone VISA Info ID Number(1) ID Type Issue Country Valid Time (YY) (MM) (DD) Expiry Time (YY) (MM) (DD) Other Info ID Number(O) Valid Time (YY) (MM) (DD) Issue Country (DD) Expiry Time (YY) (MM) (DD) Contact Dept(S) City State Refresh INF API(R) Country Zip Update INF API(U) Phone Cancel(C)" },
        { type: "line", id: "p3-3-2", text: "INF 좌석배정 시 ARJ21기종인 경우 좌석배정 기준 ►SE: MU9079/070CT26/*HFESJW CNF/Y90" },
        { type: "image", id: "p3-3-img3", src: "./assets/part3/p03_img3.png" },
        { type: "line", id: "p3-3-3", text: "4 123456 789012 345678 Y3 RL VV.. K. WV.... **..CC LR RK KX. XX. V.*.. **./CC KR RJ... XX. V.*.. **./XC JR R === ====== ====E= R L === ====== ====E= L LC XX. VV..V.*W. ***/CX CL LA XVVVV. */.C AL 345678 4 123456 789012 Y3 ARJ/700 (ARJ기종의 좌석배치도 / CFG:Y90) 1. ARJ21 기종은 산소마스크 설비 및 좌석 배치 특성상 영아 좌석 배정에 별도 제한이 적용됨. 2. 영아 동반 승객은 반드시 AC 측 좌석에 배정하며, JKL 측 배정 불가 3. AC 측한 줄에 좌석 미점유 영아 최대 1명 4. 전체 영아 최대 4명 제한 (좌석 점유·미점유 영아 모두 포함) 5. 후속편이 ARJ21 기종인 경우, 해당 기종의 영아 좌석 배정 제한사항 확인 후 수속 4" }
      ]
    },
    {
      page: 4,
      items: [
        { type: "line", id: "p3-4-1", text: "BSCT INF동반 사전 신청자 가능 SEAT: 31A & B Block 이용가능 : 신장 74cm, 몸무게 11kg 이하 기종 및 REG NBR, 설치 가능여부 반드시 확인 (CTRL과 Double CHK) H/D 절차 BSCT 에디팅 PU1, BSCT1 (반드시 숫자1) 삭제 ►PW1,BSCT * Editing되어 있으면 할 필요 없으나, 일행에게 잘못 Editing되어 있을 경우 바꿔야함 PIL CMT ►PU1,PIL ** PAX RQ BSCT X 70CM&8KG X PLZ COLLT SPCL FORM ** SPCL FORM작성 (PASSENGER NAME : 부모이름작성)" },
        { type: "image", id: "p3-4-img1", src: "./assets/part3/p04_img1.png" },
        { type: "line", id: "p3-4-2", text: "特殊服务交接单 SPECIAL SERVICE INFORMATION LIST 航段(上机站一目的地) Route ICN-PVG 旅客姓名 Passenger Name 부모님 이름 2. 3. 4. 5. MU5052/B1586 0148341 MUFM-20-108 日期 Date 航班号/机号 Flight No./Aircraft No. 座位号 Seat No. 31A MU/104441 2020年(YY) 1月(MM) 28日(DD) 行李(牌)信息 Baggage Information 明(Remarks): 1、如旅客自愿放弃已预定的特殊服务,必须告知旅客“由此产生的人身伤亡或意外伤害,航空公司不承担任 何赔偿责任”后,请旅客在本交接单“备注”栏内注明“自愿放弃特殊服务”并签名。 2、服务种类中“2”、 6\"\"\"\"\" \"12\" 13\" 14\" 的旅客,应在其他旅客下机后,安排最后下机。 备注(Notes): PAX RQ BSCT 70CM X 8KG 服务种类Service Type: (采用“画图”形式选择CIRCLE THE CODE) 1、重要旅客(VVIP/VIP/CIP) 4、孕妇(PRGN) 7、用氧旅客(OXYG) 2、无成人陪伴儿童(UM) 5、残疾旅客(INCP) 8、轮椅旅客(WCHR WCHC WCHS) 3、患病旅客(MEDA) 6、担架旅客(STCR) 9、盲人/ (BLND/DEAF) 10、老年旅客(AGED) 11、特殊餐食()填写餐食代码 12、被拒绝入境(INAD) 13、遣返旅客(DEPA/DEPU) 14、犯罪嫌疑人(PRSN) XE(OTHS) 值机员(签字) 特服员(签字) Check-in MH.PARK Ground 乘务员(签字) Cabin 第一 : 机员(白色)第二 :特 员(红色)第三联:乘务员(黄色)第四联:接机员(蓝色) 接机员(签字) Arrival 5" }
      ]
    },
    {
      page: 5,
      items: [
        { type: "line", id: "p3-5-1", text: "카시트 보호자는 통로, INF는 창가 자리 배치 카시트 규정 : 43cm(넓이) X 60cm(길이) 100cm(높이) 카시트 설치 불가 : 모든 기종의 가장 앞열, 비상구, 비상구 앞 뒤열 카시트를 구비하지 않으면 운송을 거절 할 수 있음 G TO G SVC GATE TO GATE SVC: 출발지 탑승구에서 위탁→ 도착지 탑승구에서 수취 가능 구간 : PVG / TAO / NKG / WUX / PKX 이원구간 불가 : 원할 경우 모든 BAG Short CHK-IN / 환승지에서 모든 수하물 수취 * 요청시 CTRL CTC 전동 휠체어 GTOG 불가능! H/D 절차 G TO G TAG Manual 심기 PU1,1/10,T/MU/104441/목적지 (뒤에서부터 6자리) ↓ Function: F5 baggage 창 ADD" },
        { type: "image", id: "p3-5-img1", src: "./assets/part3/p05_img1.png" },
        { type: "image", id: "p3-5-img2", src: "./assets/part3/p05_img2.png" },
        { type: "line", id: "p3-5-2", text: "1. PAX ect (F1) 2. Doc Check (F2) 3. Check-In (F3) 4. PAX Editing (F4) 5. Baggage (F5) 6. Seat Map (F6) Baggage Type(I) PAX Baggage Bag info:common bag[0/0] AVIH[0/0]Baggage status AC Baggage Rapid Position(K) SELEC NO. BAG NUMBER PAX No. 16 PAX Name TAM/HEIYIP CKI status AC DEST TYPE STATUS Bag Operation Pieces/Weight(C) 2/23 Bag Number(S) Manual Bag(H) Dest(B) PEK CA AVIH( ) XBT(X) Bag Add(ALT+1) Reprint Bag(ALT+2) Refresh(ALT+3) Finish(ALT+ ) SPCL FORM 작성 & G TOG TAG 작성 (작은부분 절취 후 승객 BP ATTCH) * 탑승권에 SPCL FORM ATTCH / G TO G TAG: 편명/날짜/구간/이름/좌석 기재 WCHR Wheel Chair Service | 받아야 하는 정도에 따라 3가지로 분류 WCHR (FOR RAMP) | RAMP 이동시 Wheel Chair SVC 필요승객 스스로 계단을 오르내릴 수 있고, 좌석까지 걸을 수 있음 WCHS (FOR STEP) | RAMP 이동시 & 항공기 STEP 이동시 (탑승 하기시 계단이 필요) 스스로 계단을 오르내릴 수 없고, 좌석까지 걸을 수 있음 WCHC (FOR CABIN) | 전혀 이동이 불가한 상태, 기내에서도 Wheel Chair SVC 필요승객 사전신청 필수 6" }
      ]
    },
    {
      page: 6,
      items: [
        { type: "line", id: "p3-6-1", text: "PAX SHOW UP시 MU CTC! (MGR 직접 승객 상태 및 컨디션 확인) 수속 직원은 WCHR요청 승객도 거동 가능 여부 및 승객 상태 확인 철저 이동상의 안전문제로 RPA신청 필수 (OWN WCHR 예외가능) 출발 1시간전 직원동행 BUSINESS PAX 라운지 이용하는 경우 바로 이동 가능 (RPA 요청시 COMMENT) 비즈니스 승객은 라운지로 이동했다가 보딩시간 맞춰 RPA가 다시 이동해줌 만 60세 이상(ELDERLY) 보호자 없이 여행하는 경우 도착지의 보호자 연락처 기입" },
        { type: "image", id: "p3-6-img1", src: "./assets/part3/p06_img1.png" },
        { type: "line", id: "p3-6-2", text: "航段(上机站一目的地) ICN-PVG KIM/AGI 特殊服务交接单 SPECIAL SERVICE Passenger Name MATION LIST Flight No/Aircraft No MU5052/81586 Seat No 0148341 MUFM-20-108 2020年(YY) 1月(MM) 28日(00) 行李( )信息 Baggage Information MU/104441 유모차 부착 飞机旁提取行李 GATE/RAMP DELIVERY 飞机旁提取行李 GATE/RAMP DELIVERY N/104441 MU 0104441 (VVIP/VIP/CIP) 天成人陪伴儿童(UM) 客(MEDA) 人/BLND/DEAF) NAD) 客(DEPA/DEPU) 손님용 SGAGE 特服员(签字) 乘务员(签字) MH.PARK 接机员(签字) Arrival 飞机旁提取行李 GATE/RAMP DELIVERY 接机员(蓝色) MU 0104441 MU5052/28JAN PVG #31A KIM/AGI 기종별 WCHR 이용 가능 승객 수 정해져 있기 때문에 GO-SHOW WCHR 나오시면 CTC 기종 | 거동 불편 승객 (타인의 도움이 필요한 승객) | 거동이 | 전혀 안되는 승객 A330-200, A330-300 A340-600, B777-300 | 6명가능 | | 2명가능 광폭동체 (WIDE BODY) | 6명가능 | | 2명가능 단일 통일 기종 (NARROW BODY) | 4명가능 | | 1명가능 WCHR Editing PU1, WCHR (WCHS/WCHC) PIL CMT 예시 (PIL 입력시 WCHR TYPE 동일하게 입력) ►PU1,PIL ** WCHR X WZ RPA X PLZ COLLT SPCL FORM ** 7" }
      ]
    },
    {
      page: 7,
      items: [
        { type: "line", id: "p3-7-1", text: "SPCL FORM & SSA 작성 (앞장 흰색 - MU MGR / 뒷장 파란색 - 손님) 단, 사전 서비스 신청시 SSA FORM 작성 불필요 SPCL FORM NOTES 작성 주의! 일반 : WCHR PAX WZ 일행 or WCHR PAX (WCHR PAX WZ RPA 작성하지 말 것) OWN WCHR OWN WCHR PAX 동행하는 일행있는 경우 바로 RPA 도움없이 이동가능 (MGR INFO) 보호자 없이 여행하는 경우 출 도착지 보호자 연락처 필수 (SPCL FORM NOTES란 기재) 48시간 전 예약필수 / GO-SHOW OWN WCHR S/U MU MGR CTC RPA 동행 필요한 경우 본인 휠체어는 OOG 투입 후 RPA WCHR 사용 휠체어 1PC 무료 위착 가능 / PSM입력 PU1, PSMEXBGOPCOWNWCHR 접이식 휠체어 이외는 기내로 불가 기내로 가져갈 휠체어 반드시 기내보관함에 들어가야함, 기내 공간이 없을 시 위탁 처리 WCHR Editing PU1, WCHR (WCHS/WCHC) PIL CMT 예시 (PIL 입력시 WCHR TYPE 동일하게 입력) ►PU1,PIL ** OWN WCHR X G TO G TN/123456 X RQ WCHC X WZ RPA X PLZ COLLT SPCL FORM ** ►PU1,PIL FORM ** WCHR WZ 32B XG TO G 01 OWN WCHR TN/123456 X PLZ COLLT SPCL SPCL FORM & SSA 작성 (앞장 흰색 - MU MGR / 뒷장 파란색 - 손님) 단, 사전 서비스 신청시 SSA FORM 작성 불필요" },
        { type: "image", id: "p3-7-img1", src: "./assets/part3/p07_img1.png" },
        { type: "line", id: "p3-7-2", text: "8" }
      ]
    },
    {
      page: 8,
      items: [
        { type: "line", id: "p3-8-1", text: "SPCL FORM & SSA 서류 0148341 特殊服务交接单 SPECIAL SERVICE INFORMATION LIST 航線(上 一目的地) Flight Aircraft No ICN-PVG 座位号 Name G/DONGF Seat MUFM-20-108 Date 2020年(YY) 1月(MM) 27日(DD) 行李()信息 Baggage Information 申请书 SSA #좌석 성/이름 승객 연락처 편만 일자 출발지 도착시지 번호 (3) 스트레이 CODE) 行动 病旅客(MEDA) 스스로 보행복가 特服员(签字) 务员(签字) 接机员(签字) 승객세면 의사진단서 第一联航空公司(白) 第二 전동 휠체어 운송규정 위험물 운송규정에 부합하는 전동휠체어의 위탁은 출발 48시간 전 신청 전동휠체어의 배터리는 반드시 승객이 직접 제거 및 휴대 배터리가 분리되지 않은 전동휠체어(내장형배터리)의 경우 기장에게 필히 INFO 전동휠체어는 밧줄 등 반드시 견고하게 결박해야 함 전동휠체어는 GTOG SVC 불가능! LD 부서에 INFO: 좌석, 무게, 분리여부, 용량 등 WCHR BATTEY TYPE 건식 배터리 | 습식 배터리 | 리튬 배터리 NON-SPILLABLE | SPILLABLE | LITHIUM ION 리튬 배터리 용량에 따른 운송제한 (전동휠체어 48시간 전 사전신청) 구분 | 배터리 용량 | 수하물 유형 | 수량제한 | 기장 통지 여부 배터리 분리 불가형 배터리 분리 | ≤300wh | 위탁 배터리 분리 후 휴대 | | 기장 통지 여분 배터리 | ≤160wh ≤300wh | 휴대 | 2개 1개 | NO TOC 작성 (GATE) WCHR Editing PU1, WCHR (WCHS/WCHC) 9" }
      ]
    },
    {
      page: 9,
      items: [
        { type: "line", id: "p3-9-1", text: "PIL CMT 예시 (PIL 입력시 WCHR TYPE 동일하게 입력) ►PU1,PIL ** OWN WCHR X ILTHIUM ION X REMOVED X IN THE HOLD X TN/123456 X PLZ COLLT SPCL FORM N WRITE NOTOC ** 전동휠체어 SPCL FORM NOTES 작성 주의! 타입: LITHIUM ION / 분리여부 : REMOVED or INSTALLED / 탑재위치 : IN THE CABIN or IN THE HOLD / 연결 항공편 정보: MU5101/30NOV/PEK SPCL FORM & SSA 작성 (앞장 흰색 - MU MGR / 뒷장 파란색 - 손님) 단, 사전 서비스 신청시 SSA FORM 작성 불필요 GATE에서 NOTOC 작성 WCHR 표시 : WCHR / WCHS / WCHC 주의 사항 - WCHR 타입에 따라 Editing하며 PIL CMT 또한 동일하게 입력 ↓ FUNCTION 화면: RK 및 ITEM란에 [WCHS] [PIL] 확인 가능" },
        { type: "image", id: "p3-9-img1", src: "./assets/part3/p09_img1.png" },
        { type: "line", id: "p3-9-2", text: "Selected PAX (CTRL+F1) Terminal (CTRL+F2) Seat Map (CTRL+F3) FLTNO. DATE BD ETD ETA LAYOUT GATE TYPE REGISTER ST MODE MU5062 20250507 1400 1430 1545 J8Y148 127 320/14K B6601 OP HOST KE5863,FM3074 (IN MO1Y DB1Y FP1Y) WCHS 2Y/LD 2310 Selected Passenger List(Total 1 Passenger(s) Dest PVG) NAME 1 LU/FENGLIN 320/32C CST BN/SB SN GRP PNR S AC 077 32C K2 NZG3Z1 BAG 1/8 ITEM ET OWCHS PIL PSPT CKIN ↓ DCS 상 화면: [WCHS] 표시 및 [PIL] CMT 입력 PR: MU5062/07MAY25SICN, 1 1. LU/FENGLIN PNR RL NZG3Z1 K2 BN077 320 PIL-WCHS PAX X WZ RPA X CNTR S/U 13:35 30-40-1851-MUBZN PSPT-EG7844509/CHN/230CT48/F/H PAXLST :LU/FENGLIN/ S PVG ASR BAG1/8/0 OSR SNR32C AQQ/FCL/KOR GOV/FCL/CHN ESTA/Z/CHN WCHS FRA/IDC ET TME/7812414412458/1 X COLLT SPCL FORM I 10" }
      ]
    },
    {
      page: 10,
      items: [
        { type: "image", id: "p3-10-img1", src: "./assets/part3/p10_img1.png" },
        { type: "line", id: "p3-10-1", text: "AVIH 수하물로 운송되는 생 동물로 기내반입 불가 (맹인안내견 예외, 서류 필요) 사전예약 반드시 필수! 절대 GO-SHOW 불가능 그물망, 케이블 타이 등 준비물은 손님이 직접 준비했는지 확인 그물망 규정에 맞는지 확인 필수! 운송 가능한 REG NBR 확인 단두종 운송불가 (견종 확인 필수) 이원구간 불가능 TAO 구간 7~30일 격리조치 / 일주일 2000CNY, 1일 추가시 100CNY 동물 마이크로칩(내장칩)있는 경우 해당하지 않음 검역지 확인 : 수속 전 당일 검역소에서 미리 발급 받아야 함 & 디테일 확인 검역지 날짜 확인 (당일 아닐 시 MGR CTC) 검역서 원본 Original/사본 Duplicate 확인 : 원본은 승객 소지, 사본은 AVIH TAG ATTCH PU1,PIL**AVIH 1DOG X 10KG X OOG X TN/135790 X PLS WRITE NOTOC** FBA상관없이 1PC추가요금 부과 (작은 탑승권에 AVIH작성하여 발권 안내) ↓ FUNCTION화면 : ITEM란에 [AVIH ], [ ASVC], [EXPC] 확인 가능하며 Selected PAX (CTRL+F1) F3 Check-In에서도 [ASVC] 표시됨 minal (CTRL+F2) Seat Map (CTRL+F3) FLTNO. MU5042 DATE 20250504 BD 1350 ETD 1400 ETA 1415 LAYOUT GATE TYPE J17Y242 121 330/467 REGISTER ST MODE B5943 CC HOST Code Sharing Flight FM3068,KE5857 (NO FOOD 1Y)+CRML17 //DHC1Y LD-2304 H/C:22459 CREW:2/13/1(C ZONE) Selected Passenger List(Total 1 Passenger(s) Dest PVG) NAME HU/YIENMS ST BD 231 BN/SB SN 36J GRP K2 PNR BAG MX4H54 1/5 ITEM ET PSM AVIH ASVC PSPT EXPC PAX No. 1 Bag 2. Doc Check (F2) 3. Check-In (F3) PAX Name HU/YIENMS Editing (F4) CKI status BD Baggage (F5) 6. Seat Map (F6) <ASVC > Onward H/D 절차 AVIH TAG PU1, AVIH1/10 // 삭제 PW1,AVIH" },
        { type: "image", id: "p3-10-img2", src: "./assets/part3/p10_img2.png" },
        { type: "line", id: "p3-10-2", text: "1. PAX Select (F1) 2. Doc Check (F2) 3. Check-In (F3) 4. PAX Editing (F4) 5. Baggage (F5) 6. Seat Map (F6) Baggage Type(I) PAX Baggage Bag info:common bag[0/0] AVIH[0/0]Baggage status AC Baggage Rapid Position(K) SELEC NO. BAG NUMBER PAX No. 16 PAX Name TAM/HEIYIP CKI status AC DEST TYPE STATUS Bag Operation Pieces/Weight(C) 2/23 Bag Number(S) Manual Bag(H) AVIH( ) Dest(B) PEK CA XBT(X) Bag Add(ALT+1) Reprint Bag(ALT+2) Refresh(ALT+3) Finish(ALT+0) 11" }
      ]
    },
    {
      page: 11,
      items: [
        { type: "image", id: "p3-11-img1", src: "./assets/part3/p11_img1.png" },
        { type: "line", id: "p3-11-1", text: "LD: 744-2303/4, BSA: 744-5132 연락 (AVIH 내용전달) AVIH CAGE 포장상태 확인 : 케이블타이, 그물망, 십자표시 포장 그물망 포장 → 십자 밴딩까지 한 후 MGR CTC 필수 (직접 사진찍어야함) ACE 에이스침대 서류작성 : SURVEY FORM + Application for pets transportation 작성 Survey Form은 카운터에서 작성 航班 东航小动物运输地面检查单 日期 1.确认本航班折 是否为有氧 해남항공편(기종 산소공급가능여부 航段: 完成口 2、确认温度符合运输标准 온도 운송기준 여부 3、确认小动物符合入境 海关要求 AVH 입국국가규정 부합여부 11、检查小动物运输容器是否按“并”字型要求打包 完成口 포장 우동자 형태 12、确认每个独立包装的宠物和宠物箱的合计重量(含宠物箱内 的食物和水)是否不超过32kg(含) 完成口 完成口 各 단독 포장된 AVH 케이지 합산 32KG 이내 13、填写《特种行李机长通知》,与行李运输人员交接。完成口 NOTOC 작성 14、航班起飞分钟后,派发小动物电报 完成口 4、查验小动物运输中请书、检验检疫证明;拍照存档,完成口 AVIH 운송신청서, 증명사진자료보관 5、确认小动物非 鼻大或 鼻 斗犬、萨摩耶犬 연단 전문발송 유무 完成口 15、将包装完好的小动物、保护网、托运箱、“井”字型打包拍 照存档。 完成口 6、检查小动物装载容器为专用航空宠物托运箱,容器材质、通 风口等是否符合规定。 完成口 적합한 포장 상태 케이지 보호망 정 사진자료보관 AVIH 게이지의 적합성 完成口 值机员: 分管领导: 7、检查小动物容器的尺寸是否符合规定,以保证小动物可在箱 中自由站立或坐下,转身和以正常姿势 。 完成口 케이지 규격 적합성 8.检查远程航线(超过6小时)是否配小动物饮水器,完成口 원거리노선(6시간이상 수기 구비 9、检查容器有闭锁装置,使用自锁式尼龙扎带加固,完成口 케이치 시간 장치 여부 케이블 타이 시간 10、检查小动物运输容器外是否有尼龙防护网,绳子直径2mm 以上。 AVIH 케이지에 네트 完成口 12" },
        { type: "image", id: "p3-11-img2", src: "./assets/part3/p11_img2.png" },
        { type: "image", id: "p3-11-img3", src: "./assets/part3/p11_img3.png" }
      ]
    },
    {
      page: 12,
      items: [
        { type: "line", id: "p3-12-1", text: "ORIGINAL 대한민국 농림축산식품부 동물검역증명서 Ministry of Agriculture, Food and Rural Affairs, Republic of Korea (HEALTH CERTIFICATE OF ANIMAL QUARANTINE) 김증번호 EA-ID-18030049-01 BREED WELSH Head WALE 1 YEARS 2016/AUG/01) BRONHITE TIAN, YOJIA KOREA TIAN, YOU CHINA DUPLICATE 대한민국 농림축산식품부 동물검역증명서 Ministry of Agriculture, Food and Rural Affairs, Republic of Korea 2018.03.03 (HEALTH CERTIFICATE OF ANIMAL QUARANTINE) 번호: EA-10-18030040-01 ficate No MALE 1 YEARS(2016/AUG/01) BROWNSHITE TIAN, YOUJIA TIAN, YOUJIA CHIN INCHEON AIRPORT, KOREA 2018/03/03 GINGDAO 2018/03/03 Place of production) KOREA CHINA INCHEON AIRPORT, KOREA 2018/03/03 GINGDAO 2018/03/03 RABIES VACCINATION: 17/NOV/25(VALID FOR SYRS, NOVIBAC) Test etc. Test etc.. (Remarks) 위 대한민국 예방법의 규정에 검역을 마쳤음을 증명합니다 This certify regulations ribed \"Livestock inspected Contro treated in dance Republic of Korea This 동물은 대한민국 가축 certify that the above desc regulations in \"Livestock Epidemic 대한민국 농림축산검역본부 Animal and Plant Quarantine Agency. REPUBLIC OF KOREA KIM YUN (QUARANTINE OFFICIAL) 원본 ORIGINAL (승객소지) 小动物运输申请书 Application for Pets Transportation 17/NOV/25(VALID FOR JYRS, NOVIBAC) 검역을 마쳤음을 증명합니다 inspected or treated in accordance Control Act Republic of Korea 대한민국 농림축산검역본부 Animal and Plant Quarantine Agency. REPUBLIC OF KOREA (Signature) IM YUN HI 사본 DUPLICATE(CAGE 부착) 광견병 항체 검사 증명서 Rabies Antibody Titre Test Certificate ORIGINAL 46. Deangchon-ro 3903- -qu. Seoul. Republic of K Phone: +82-2 Fax: +82-2-2650- mail: rabies@kor 狗 |持有的旅行文件名称及编号: EA-ID-2304093-01 旅客姓名 浦 NZNG PUYZ Name | 联系电话 Tel 18811468117 航班号/日期 MU560 2021.5.2 |始发地/目的地 Fit No. / Date Original/Destination 韩国仁川 小动物种类 Pet Species Pet age 小动物年龄5岁10个月 Receipt Number 2023-1169 Date of Receipt 2023/Apr/05 所有자정보 (Owner Details) Certificate No. NING PUYI 동물의 정보 (Animal Details) 마이크로칩 변호 여름 NIAN GAO Name 扁 犬、肩 Snub-nosed or pug-nosed dogs and cats (Species) Breed (DOG)WELSH CORGIS Microchip Number Darth FEMALE 410 097 800 240 831 2017/Jun/14 Date of Blood Collection 2021/Apr/01 WHITE AND YELLOW OCHER 声明Declaration: 1.以下小动物不适合航空运输,东航不再接受此类小动物托运,China Eastern no longer accepts such pets as checked baggage. 出生不足6个月的小动物,Pets less than 6 months old. 斗犬:比特犬、土佐犬、巴西菲勒犬及其杂交品种、阿根廷杜高犬。 Fierce dog: Such as American Pit Bull Terrier, Tosa Inu, Fila Brasileiro and their hybrid varieties. Argentine Dogo. 不适应高温高空环境的大种:萨摩耶犬。 The breed does not adapt to high temperature and high altitude environment: Samoyed dog. 怀孕小动物或是在飞机起飞前48小时之内刚刚分娩过的小动物。 A pregnant pet or a pet that has just been delivered within 48 hours before the plane takes off. 12. 为了小动物的运输安全,如果在运输途中的任何航点,预报温度将在摄氏零下12度以下或摄氏30度以上的 围内,东航将不接受小动物托运。 China Eastern will not accept pets as checked baggage during extreme weather for the safety of pets, if at any point during the animal's trip the high temperature for the day is forecast to be below -120 above 30C. 3. 旅客应对所托运的小动物承担全部责任,除东航原因外,在运输中出现的小动物患病,受伤和死亡,东航不 承担责任。如果动物在任何国家、州或属地被拒绝入境或过境,对其受伤、丢失、延误、患病或死亡,东航不 承担责任。 The passenger shall assume full responsibility for the pets. China Eastern shall not be liable for injury to or loss, delay, sickness or death of pets in the event that it is refused entry into or passage through country. |旅客本人签名(Signature)浦 |提示航空公司注意事项(由旅客填写) Notice For China Eastern territory. 日期(Date): 2023.5.2 清轻拿轻放并给予 争气,谢谢! 수덕사 정보 (Details of the Veterinarian) 동물병원 & 주소 Animal Hospital and Address: SANDEULSANDEUL ANIMAL HOSPITAL MAPO-DAERO 16-GIL, MAPO-GU, SEOUL. 04205. REPUBLIC OF KOREA TeNo. Tel) +82-2-193-3588 위에 기재한 사항은 사실과 플림 을 증명합니다.rect and true 수덕사서명(Signature of Veterinarian) Name: MINHYEOKKIM SHnature: 항체가 검사 결과 (FAVN Test Results) Tested according to the OIE-FAVN standard mant 항체가 Result: 31.55 IU/ml (greater than or equal to 0.5 IU/ml) Notes Fas) below. 발급일: 2023_4J_12 Date of Certificate Issue year/month/day 성명: DVM NOH. JINHYEONG (서명) 노진형 Signature 신청서 작성 (MGR 전달) 광견병 항체 검사증명서 (승객소지)" },
        { type: "image", id: "p3-12-img1", src: "./assets/part3/p12_img1.png" },
        { type: "image", id: "p3-12-img2", src: "./assets/part3/p12_img2.png" },
        { type: "line", id: "p3-12-2", text: "13" }
      ]
    },
    {
      page: 13,
      items: [
        { type: "line", id: "p3-13-1", text: "PETC (PET IN CABIN) 반려동물 기내동반 서비스 (개, 고양이)" },
        { type: "line", id: "p3-13-2", text: "1. 서비스 신청가능 대상 : 만 18세 이상 가능하며, CHD, 임산부, 유아 동반, WCHR, 유병 환자, 장애, 행동 불편 여객 등 특수한 도움이 필요한 승객은 PETC 서비스 신청 불가함." },
        { type: "line", id: "p3-13-3", text: "2. 운송 제한(거절) 반려동물 유형 여객이 운송하려는 살아있는 동물이 국가 금수(운송 금지) 품목에 해당하는 경우 전염병 증상이 있거나 전염병 매개체로 의심되는 동물 생후 2개월 미만이거나 임신 중, 항공기 이륙 전 48시간 이내에 분만한 동물 성격이 사납거나 예민하고 약하여 고온 환경에 민감하거나, 케이지 내에 장시간 체류하지 못하는 반려동물 진정제나 수면제를 복용한 반려동물 온몸에서 악취를 풍기거나 사람이 참기 힘든 자극적인 냄새가 나는 반려동물 이비인후과, 심혈관계, 뇌혈관계, 호흡기계, 소화기계 질환을 앓고 있거나, 48시간 이내에 수술을 받은 반려동물 맹견 및 맹견 믹스견 일체 접수 불가: 베들링턴 테리어, 폭스 테리어, 복서, 스패니얼, 마스티프, 일본 도사견, 필라 브라질레이로, 말리노이즈 등. * 고온 및 고도 환경에 부적합한 견종: 사모예드 ※ 단, 미니어처 슈나우저, 화이트 테리어 등 소형/토이 테리어 품종은 정상 운송 가능." },
        { type: "line", id: "p3-13-4", text: "3. 케이지 및 준비물품 규격: 가로×세로x높이 35 × 28 × 24cm 이하 / 반려동물 포함 케이지 10KG이하 보안검색 후 사용할 캐이블 타이, 그물망, 1.5M 이상의 리드줄, 기저귀, 입마개" },
        { type: "line", id: "p3-13-5", text: "4. 지참서류 동방항공 반려동물 기내 동반 신청서 (AVIH서류와 동일) 출발국 정부 공식 동물검역증명서 원본, 사본 승객 지참필수 입국/환승 국가에서 요구하는 입국 허가서 원본 및 기타 특수서류 원본 * 대한민국 출국 검역 안내: 한국 정부 발급 검역증명서에는 마이크로칩 정보, 백신 접종 기록, 항체 검사 결과 보고서가 반드시 포함되어야 함." },
        { type: "image", id: "p3-13-img1", src: "./assets/part3/p13_img1.png" },
        { type: "image", id: "p3-13-img2", src: "./assets/part3/p13_img2.png" },
        { type: "image", id: "p3-13-img3", src: "./assets/part3/p13_img3.png" },
        { type: "image", id: "p3-13-img4", src: "./assets/part3/p13_img4.png" },
        { type: "line", id: "p3-13-6", text: "14" }
      ]
    },
    {
      page: 14,
      items: [
        { type: "line", id: "p3-14-1", text: "* 중국 입국 검역 안내: 중화인민공화국 해관총서 2019년 제5호 공고 요건(전자 마이크로칩, 유효한 검역증명서 등)을 충족해야 합니다. 해관총서 공식 웹사이트(http://www.customs.gov.cn)에서 최신 규정확인" },
        { type: "line", id: "p3-14-2", text: "5. 수속 시 참고 및 안내사항 승객 1인당 1마리, 항공편당 최대2마리(일반석 기준) 제한수량 확인 맨 뒷열 창가좌석으로 우선 배정 (선탑승 후하기 안내할 것) 한-중 노선 PETC 서비스 요금 CNY1,588/1EA 사전결재(EMD) 확인 반려동물 동반 승객은 VIP 라운지 입장이 불가함 승객은 반려동물과 함께 신체 보안검색대 통과 및 케이지는 별도로 X-RAY통과함." },
        { type: "line", id: "p3-14-3", text: "6. 수속 절차 - PETC 예약 및 EDITING 확인 (사전예약 서비스 출발-48시간 전 마감, GO SHOW불가) - PU1,PIL**PETC 1DOG X 5KG X COLL SPCL FORM X GATE S/U INFO OK**" },
        { type: "line", id: "p3-14-4", text: "2750753 特殊服务交接单 MUFM-20-108 SPECIAL SERVICE INFORMATION LIST 航段(上机站目的地) 航班号/机号 日期 Route Flight No./Aircraft No. Date ICN-TAO MU2034/B5234 2026年(YY)7月(MM)23日(DD) 座位号 Passenger Name Seat No. Bag Information 行李(牌)信息 1. KIM/JENNY 51A MU007008 2 3. 说明(Remarks): 1. 如 客自愿放弃已预定的特殊服务,必须告知旅客“由此产生的人身伤亡或意外伤害,航空公司不承 担任何赔偿责任”后,请旅客在本交接单“备注”栏内注明“自愿放弃特殊服务”并签名。 2.服务种类中“2”. \"6\" 注(Notes): \"12\" \"13\" 的旅客,应在其他旅客下机后,安排最后下 PETC 01CAT x 5KG | 服务种类 Service Type(采用“画图”形式选择CIRCLE THE CODE) 重要放客(VVIP/VIP/CIP) ②天成人陪伴儿童(UM) 孕妇(PRGN) 3. 患病旅客(MEDA) 5.残障(疾)旅客(INCP) 客(STCR) 17. 携带、使用便携式氧气浓缩器(PPOC) 8. 轮椅旅客(WCHR WCHC WCHS) 11. 特殊餐食( )填写餐食代码 14. 犯罪嫌疑人(PRSN) 16.额外占座(EXST) 值机员(签字) Check-in JY KIM 17. 服务犬(PETC) 盲人(视觉障碍) (听觉障碍) (BLND/DEAF) 13. 遣返旅客(DEPA/DEPU) 特服员(签字) 乘务员(签字) Ground Cabin 接机员(签字) Arrival 第一联: 机员(白色)第二联:特服员《红色》第三联:乘务员(黄色)第四联:接机员(蓝色) 10. 无陆老年旅客(AGED) 12. 被拒绝入境(INAD) 15.占座行李(CBBG) 18. 其它(OTHS) M" },
        { type: "line", id: "p3-14-5", text: "15" }
      ]
    },
    {
      page: 15,
      items: [
        { type: "line", id: "p3-15-1", text: "UM (Unaccompanied child passenger) 비동반 소아 서비스: 만 5세 ~ 만12세 미만 필수 출발시간 96시간 전 사전 신청 성인요금 적용: CHD 요금 불가하므로 CHD TKT은 CTC 승무원 업무구역과 가까운 곳으로 배치(비상구좌석 배정불가능) 동반자가 다른 CLS로 여행할 경우 UM SVC 해당함 : MU MGR CTC!! 예) 부모 비즈니스 / 아이 일반석 인 경우(동방은 간혹 있는 경우도 있음) RPA 요청시 주의 사항 : 같은 편명의 2명 이상의 UM승객을 SVC 가능함 (단, UM H/D + WCHR H/D 동시에 SVC 불가함) REGISTER ST MODE 320/32C B8237 CC HOST Code Sharing Flight OZ6733,KE5847 ↓ FUNCTION 화면 RK란에 [UM 2Y] 및 ITEM란에 [PIL][UM] 확인 가능 Selected PAX (CTRL+F1) Terminal (CTRL+F2) Seat Map (CTRL+F3) FLTNO. DATE BD ETD ETA LAYOUT GATE TYPE MU550 20250505 1125 1155 1220 JBY146 124 MUM 2Y/ANAD 1Y// CREW:2/6 LD 2304 H/C:76472 Selected Passenger List(Total 1 Passenger(s) Dest YNT) NAME CST BN/SB SN GRP XIN/RUI SHU K BD 061 *32K R2 1 PWPESC BAG ITEM 1/10 ET PSM API PIL AQQ/FCL/KOR PSPT CKIN ASR FBA/1PC UM ↓ DCS상 화면: [UM] 표시 및 [PSM]에 UM 나이, 생년월일 입력, 성별 확인 가능 [PIL] CMT 입력 됨 HBPR: MU550/05MAY25*ICN, 60, HBNB PNR RL PWPESC 1. XIN/RUISHU R2 BN061 *32K KYNT [0060] ASR BAG1/10/0 F1/0 OSR SNR32J-K AQQ/FCL/KOR GOV/FCL/CHN ESTA/Z/CHN U7 FBA/1PC FT TKME/7812413095732/2 PSI-/UMNR-U5//CHLD HK1 22MAY19/UI05 FEMALE/U109 FEMALE/YNT ICN DEP LIO/WENJIE 15063864972 /ICN YNT ARR LIU/WENJIE 15063864972 YNTICN DEP LIUWENJIE 15063864972 /YNT ICN ARR PIAO/YINGSHU 010-2030-3517 /ICN YNT DEP PIAO/YINGSHU 010-2030-3517 PIL-**UI 1PAX X WZ RPA S/U 10:55 X PLZ SPCL FORM CIC SHAML-02APR25-0028-65520 H/D 절차 * E-TKT FARE 확인 * Application Form확인 (UM 인적사항, 비행정보, 출 도착지 보호자 성명/연락처/주소기재) * RPA 신청하기" },
        { type: "image", id: "p3-15-img1", src: "./assets/part3/p15_img1.png" },
        { type: "line", id: "p3-15-2", text: "16" }
      ]
    },
    {
      page: 16,
      items: [
        { type: "image", id: "p3-16-img1", src: "./assets/part3/p16_img1.png" },
        { type: "image", id: "p3-16-img2", src: "./assets/part3/p16_img2.png" },
        { type: "line", id: "p3-16-1", text: "* UM Editing PU1,UM or F4 PAX EDITING 위탁 수하물에 PR TAG & UM전용 수하물 표식 스티커(주황색) 부착 PIL CMT ►PU1,PIL **UM-8YRS X ARRIVAL GUARDIAN 157 6318 4832 X PLZ COLLT SPCL FORM** 비동반 소아 승객용 수하물 표식(TAG)을 위탁수하물 및 휴대수하물 부착 中國東方航空 CHINA EASTERN UM 无成人陪伴儿童 行李 BAGGAGE SPCL FORM NOTES 나이 X HAND CARRY DETAILS 기재 X 도착지 보호자 연락처 기재 X 과거 병력 기록 2750753 特殊服务交接单 MUFM-20-108 SPECIAL SERVICE INFORMATION LIST 航段(上机站 目的地) 航班号/机号 日期 Route Flight No./Aircraft No. Date 天成人 儿童乘机申请书 ICN-YNT MU268/85249 2026年(YY) 8月(MM) 3日(DD) 座位号 Passenger Name Seat No Bag Information 行李(牌)信息 1. TANG/WEI 32A MU744227 2 说明(Remarks): 1. 如 客自愿放弃已预定的特殊服务,必须告知旅客“由此产生的人身伤亡或意外伤害,航空公司不承 担任何赔偿责任”后,请旅客在本交接单“备注”栏内注明“自愿放弃特殊服务”并签名。 2.服务种类中“2\". \"6\" 注(Notes): \"12\" \"13\" 的旅客,应在其他旅客下机后,安排最后下 UM BYRS X 1PC HANDCARRY BLACK X ARR GUARDIAN 188 6655 1700 | 服务种类 Service Type(采用“画图”形式选择CIRCLE THE CODE) 重要放客(VVIP/VIP/CIP) ②天成人陪伴儿童(UM) 孕妇(PRGN) 3. 患病旅客(MEDA) 5.残障(疾)旅客(INCP) 客(STCR) 17. 携带、使用便携式氧气浓缩器(PPOC) 8. 轮椅旅客(WCHR WCHC WCHS) 11. 特殊餐食( )填写餐食代码 14. 犯罪嫌疑人(PRSN) 16.额外占座(EXST) 值机员(签字) Check-in JY KIM 17. 服务犬(PETC) 盲人(视觉障碍) (听觉障碍) (BLND/DEAF) 13. 遣返旅客(DEPA/DEPU) 特服员(签字) 乘务员(签字) Ground Cabin 接机员(签字) Arrival 第一联: 机员(白色)第二联:特服员《红色》第三联:乘务员(黄色)第四联:接机员(蓝色) 10. 无陆老年旅客(AGED) 12. 被拒绝入境(INAD) 15.占座行李(CBBG) 18. 其它(OTHS) M MU UM 파란색 파우치 : 여권 + 탑승권 + SPCL FORM + Application Form" },
        { type: "line", id: "p3-16-2", text: "17" }
      ]
    },
    {
      page: 17,
      items: [
        { type: "image", id: "p3-17-img1", src: "./assets/part3/p17_img1.png" },
        { type: "image", id: "p3-17-img2", src: "./assets/part3/p17_img2.png" },
        { type: "image", id: "p3-17-img3", src: "./assets/part3/p17_img3.png" },
        { type: "line", id: "p3-17-1", text: "CBBG SY 상에 EXST 표시 최대 사이즈 : 40X60X100cm / 최대 무게 : 75kg 가능 무료수하물 혜택 없음 출구좌석, 비상구좌석 앞·뒤열 배정 불가능 CBBG 손님 탑승권 한 장 (CBBG 좌석 포함) 이원구간 승객 수속 가능 PAX 자리지정 : 2-4-2 배열의 경우 복도좌석 (ex.46C) H/D 절차 3-3 배열의 경우 중간좌석 (ex.46B) 수속 CBBG Editing PA1, CBBG12 (악기무게) CBBG 수속 후 탑승권 예시 承运人 MU CARRIER 航班MU268 FLIGHT 目的地 YANTAI CITY TO 日期 08DEC DATE 姓名 SHIN/JIHOONMR NAME 备注ETKT 7815984099650/ REMARKS 常旅客 航班 MU268 FQTV FLIGHT 舱位 序号 日期 Z 035 08DEC CLASS SERIAL NO. DATE 座位 46BX 姓名 SEAT NAME 登机口 130 登机时间 GATE BOARDING TIME 重要提示:航班起飞前20分钟停止登机,请您务必在此之前到达指定登机口登机。 NOTICE: GATE WILL BE CLOSED 20 MINUTES BEFORE DEPARTURE. PIL CMT ►PU1,PIL ** CBBG PAX X PLZ COLLT SPCL FORM ** SPCL FORM작성 1535 SHIN/JIHOONMR 目的地 YNT序号 035 TO SERIAL NO 座位 46B46XXX XXX SEAT ETKT7815984099650/1 常旅客 FQTV 中國東方航空 CHINA EASTERN EXST 사전에 추가로 좌석을 구매해온 승객 PD*,EXST로 조회가능 CBBG와 같은 개념 PA1,EXST50 (무게) SPCL FORM 작성" },
        { type: "line", id: "p3-17-2", text: "18" }
      ]
    },
    {
      page: 18,
      items: [
        { type: "image", id: "p3-18-img1", src: "./assets/part3/p18_img1.png" },
        { type: "line", id: "p3-18-1", text: "EXMO: 임산부 Pregnant 주수 확인 후 MSG 남기기 PU1,MSG ** EXMO 24WEEKS ** 주차별 임산부 탑승 조건 32WEEKS 미만 | 일반 승객과 동일하게 수속 32WEEKS 이상 | 서류 제출 필수 *진단서 or 임신 검사 보고서 (30일 이내 발급 2부) 36WEEKS 미만 | *병원 직인 및 의사 서명 포함 36WEEKS 이상 | 탑승불가 (MU MGR CTC) 진단서 or 임신검사보고서에 반드시 포함 되어야 할 항목 * 이름 / 나이 / 임신 주차 / 출산예정일 * 항공편 정보 및 탑승일 * 탑승 적합 여부 * 기내 특별 배려 필요사항 서류 미 제출시 조치 탑승 위험성에 대해 충분히 고지 → MU MGR CTC → 승객이 동의할 경우 → 中国东方航空股份有限公司 风险告知确认书 (위험고지확인서) 작성 탑승 거절 가능 조건 : 아래 항목 중 하나라도 해당될 경우, 예약 or 탑승거절 가능 * 탑승일 기준 임신 36주 이상 출산예정일이 4주 이내 * 조산 증상이 있는 경우 * 출산 예정일이 불확실하고, 다태아 임신 or 분만 합병증이 예상되는 경우 * 출산 후 7일이 지나지 않은 경우 DEAF / BLND 승객 RPA와 미동행시 SPCL FORM GATE에서 작성 MU MGR CTC: 인상착의 및 연락처 입력 Editing PU1, DEAF or PU1,BLND PIL CMT ►PU1, PIL ** DEAF PAX X NO RPA X PLZ WRITE SPCL FORM ** ►PU1,PIL ** BLND PAX X NO RPA X PLZ WRITE SPCL FORM **" },
        { type: "line", id: "p3-18-2", text: "19" }
      ]
    },
    {
      page: 19,
      items: [
        { type: "image", id: "p3-19-img1", src: "./assets/part3/p19_img1.png" },
        { type: "image", id: "p3-19-img2", src: "./assets/part3/p19_img2.png" },
        { type: "image", id: "p3-19-img3", src: "./assets/part3/p19_img3.png" },
        { type: "line", id: "p3-19-1", text: "DPNA(지적장애인) 승객 단독 탑승시 절차 사전 특별서비스 신청 및 회사 승인 자립 능력 보유 출발지에서 보호자 인도, 도착지에서 보호자 인수 가능 적절한 좌석 배정 (ex. 화장실 인근, 통로석 등) 단, 단체로 여행시 성인 보호자 1명당 지적장애인 2명까지 동반 탑승가능 MU MGR CTC Editing PIL CMT PU1, DPNA1 (현재 시스템상 반영 안됨) ►PU1, PIL ** DPNA PAX X WZ RPA X PLZ COLLT SPCL FORM ** SPCL FORM & SSA FORM 작성 ■ 단일사지골절, 사지 봉합, 성형수술 손님 승객에게 비행 중 신체부상의 악화 및 위험성 안내 면책에 대한 안내 및 위험고지서 작성 (=건강서약서) 수술부위가 심할 경우 아래와 같이 H/D : MU MGR CTC * 승객정보, 발급일, 수술 날짜 및 수술 내용, 의사직인 확인 후 탑승가능 * PIL CMT ►PU1, PIL **PLASTIC SURGERY PAX X CERTIFICATE CHK OK** * 건강서약서 작성 예시 (영문, 중문 버전) 中國東方航 Flight Risk Acknowledgement Form I confirm that I am solely responsible for my own health and fully understand all potential risks related to my health conditions. At the time of purchasing my ticket, I have carefully reviewed the General Conditions of Carriage of China Eastern Airlines/Shanghai Airlines as well as all related risk warning associated with air travel. I am aware that air travel could affect my health condition. After carefully assessing my health status, I have decided to travel on 2026 (Year) 10 (Month) 15 (Day) via Flight Number MU5042, departing from ICN and arriving at PVG and I accept full responsibility for any injuries, losses, or other consequences that may arise from this journey. Passenger Signature: Zhang Passenger Travel ID Number: ED1040740 (여권번호) Date of Signature: 10 (Month) 15 (Day) 2026 (Year) 乘机风险确认书 本人是自己健康的第一责任人,我对自身健康风险负责。 本人在购票时已充分了解东航/上航运输总条件以及乘机风险提示。 本人对航空旅行可能带来的身体状况影响已有明确的认识,经审慎评估自 年 月日的(航班号) 身健康状况,本人决定继续搭乘 从 飞往 ,并愿意自行承担由此可能产生的人 身损害及损失的后果。 乘机人(签字): 旅客乘机证件号码: 签署日期: 年 月 B" },
        { type: "line", id: "p3-19-2", text: "20" }
      ]
    },
    {
      page: 20,
      items: [
        { type: "image", id: "p3-20-img1", src: "./assets/part3/p20_img1.png" },
        { type: "image", id: "p3-20-img2", src: "./assets/part3/p20_img2.png" },
        { type: "line", id: "p3-20-1", text: "- PPOC 에디팅 확인 및 수속 후 배터리 관련 LD INFO PR: MU2040/02AUG26LICN, I 1. SHEN/YULANIS CRS RL DXN78C L3 BN064 31A L TAO WCHR BAG1/15/0 F1/0 OSR AQQ/FCL/KOR GOV/FCL/CHN ESTA/Z/CHN FBA/1PC ET TKNE/7819299560807/1 R31A PSE-/POC FAA PIL-**PPOC/WCHR PAX X NO RPA ONLY TAO APO X PORTABLE 02 LITHIUM ION BATTERY 2PC X PLZ COLL SPCL FORM X NOTOC MGR CTC AT GATE CTC-/CTCE NAYE105//NAVER-COM/CTC T SEL/001-852-6237-4313 YELLOW BALLOON TOUR-CTRIP PSPT-EF1574754/CHN/21NOV60/F/H PAXLST :SHEN/YULAN/ PAX INFO:CHN/DOB/601121/POB//GENDER/F PASSPORT : EF1574754/P/NAT/CHN//290226/CHN/H/A SRC TVT-KOR 00 CLEARED SEC TXI OK TO BOARD PPOC-NN1 CKIN HACK/7819299560807/CHKLEG D...LAG/3781459018/TAO RES AUTO 31JUL0602 NPA ICN22425 AGT28003/02AUG0913 R40C NPA ICN22425 AGT28003/02AUG0913 40C PPOC (Personal Portable Oxygen Concentrator 개인 휴대용 산소발생기) 항공편 출발 -48H 전에 사전신청 PPOC 에디팅 확인 및 수속 후 배터리 관련 LD INFO PR: MU2040/02AUG26LICN, I 1. SHEN/YULANIS CRS RL DXN78C L3 BN064 31A L TAO WCHR BAG1/15/0 F1/0 OSR AQQ/FCL/KOR GOV/FCL/CHN ESTA/Z/CHN FBA/1PC ET TKNE/7819299560807/1 R31A PSE-/POC FAA PIL-**PPOC/WCHR PAX X NO RPA ONLY TAO APO X PORTABLE 02 LITHIUM ION BATTERY 2PC X PLZ COLL SPCL FORM X NOTOC MGR CTC AT GATE CTC-/CTCE NAYE105//NAVER-COM/CTC T SEL/001-852-6237-4313 YELLOW BALLOON TOUR-CTRIP PSPT-EF1574754/CHN/21NOV60/F/H PAXLST :SHEN/YULAN/ PAX INFO:CHN/DOB/601121/POB//GENDER/F PASSPORT : EF1574754/P/NAT/CHN//290226/CHN/H/A SRC TVT-KOR 00 CLEARED SEC TXI OK TO BOARD PPOC-NN1 CKIN HACK/7819299560807/CHKLEG D...LAG/3781459018/TAO RES AUTO 31JUL0602 NPA ICN22425 AGT28003/02AUG0913 R40C NPA ICN22425 AGT28003/0913 40C 탑승가능한 기종인지 여부 MU CTC하여 확인 - FAA(미주연방 항공청)인증마크 체크, 항공기 소지 가능여부 확인 The manufacturer of this POC has determined this device conforms to all applicable FAA acceptance criteria for POC carriage and use on board aircraft. NMEDICAL. EASYPUL 4150 Precision Medical EasyPulse TOC REF PM4400 SN 44008255 Oxyge A02 SN POC 반입신청 서류 확인 (사전신청시 작성하여 소지해야 함) 1. Notification of using Portable Oxygen Concentrator Onboard / POC 사용승객 고지서) 2. Flight Risk Acknowledgement Form (탑승 위험 확인서) 3. 탑승일 기준 10일 이내 발급된 의료증명서 & Medical Certification for Air Travel" },
        { type: "line", id: "p3-20-2", text: "21" }
      ]
    },
    {
      page: 21,
      items: [
        { type: "image", id: "p3-21-img1", src: "./assets/part3/p21_img1.png" },
        { type: "image", id: "p3-21-img2", src: "./assets/part3/p21_img2.png" },
        { type: "image", id: "p3-21-img3", src: "./assets/part3/p21_img3.png" },
        { type: "line", id: "p3-21-1", text: "• SPCL FORM 작성 예시 特殊服务交接单 A 2750753 MUFM-20-108 航段(上机站目的地: 航班号/机号 Route ICN-TAO MU2040/86636 Passenger Name 座位号 Seat No. 1. CHEN/YULAN 31A SPECIAL SERVICE INFORMATION LIST Flight No./Aircraft No. 日期 Date 2026年(YY) 8月(MM) 2日(DD) Baggage Information MU744227 明(Remarks): 预定的特殊服 告知 客“由此产生的人身伤,航空公司不承 栏内注明“自愿放弃特殊服务”并签名。 “12”“13”“14”的旅客,应在其他旅客下机后,安排最后下 Portable Oxygen lithium ion battery In cabin 95Wh 1EA 服务种类 Service Type(采用“画图”形式选择CIRCLE THE CODE) 重要放客(VVIP/VIP/CIP) 2. 无成人陪伴儿童(UM) 患病旅客(MEDA) 4孕妇(PRGN) 5. 残障(疾)旅客(INCP) 携带、使用便携式氧气浓缩器(PPOC) 8. 轮椅旅客(WCHR WCHC WCH 盲人(视觉障碍)/ (听觉障碍)(BLND/DEAF) 无陆老年旅客(AGED) 12. 被拒绝入境(NAD) 11. 特殊餐食( )填写餐食代码 13. 遣返旅客(DEPA/DEPU) 14. 犯罪嫌疑人(PRSN) 3.额外占座(EXST) 17. 服务大(PETC) 值机员(签字) 特服员(签字) Check-in JY KIM Ground Cabin 乘务员(签字) (占座行李(CBBG) 其它(OTHS) 接机员(签字) Arrival 值机员(白色)第二联:特服员(红色) 第三联:乘务员(黄色)第四联:接机员(蓝色) *** PPOC 소지승객 특성상 WCH 신청이 동시에 필요한 경우 SCPL FORM NOTE란에 2가지 항목 모두 Check 후 관련 정보를 기입할 것 ***" },
        { type: "line", id: "p3-21-2", text: "DEPU (Deportee) 강제로 추방되는 승객 각 항공편당 6인 이하로 운송제한 좌석 배정시 3명 이상 같은 열에 배정 불가 맨 뒷열 창가좌석 배정 (좌석 배정시 CTRL CTC) SPCL FORM GATE에서 작성 H/D 절차 * 여권안에 강제퇴거명령서 1부 ATTCH 확인 * DEPU Editing PU1, DEPU PIL CMT ►PU1, PIL ** DEPU PAX X 740-7319 X PLZ WRITE SPCL FORM ** DEPU BAG RI 걸리는 경우 CTC: 740-7378" },
        { type: "line", id: "p3-21-3", text: "22" }
      ]
    },
    {
      page: 22,
      items: [
        { type: "line", id: "p3-22-1", text: "68-1 출국명령서 소지 승객 H/D : MU MGR CTC 68-1 승객은 타 항공사와 다르게 DEPU처리 인솔자 없이 승객이 게이트 및 카운터로 S/U DEPU Editing PU1, DEPU PIL CMT ►PU1,PIL ** 68-1 DEPU PAX X S/U TIME 08:00L X PLZ WRITE SPCL FORM ** CKIN 연락처 확인 철저히 VIP PIL CMT 입력된 승객 MU MGR CTC VIP 여부가 불명확한 경우 반드시 승객 본인의사를 확인 후 MU MGR CTC 체크인 현장에서 중요 승객 발견시 MU MGR CTC 수하물 택(TAG) 부착, 라운지 이용 등 매뉴얼상 절차 누락 방지 PSM에 VIP 입력시 MU MGR CTC 주의사항: [V] 표시는 VIP or 동방만리행 PLATINUM 임으로 ITEM란에서 재확인 ↓ FUNCTION 화면: [V] 표시 및 ITEM란에 [VIP] [PIL] 확인 가능 F3 Check-In or F4 PAX Editing에서 PIL 입력된 사항을 확인 가능 Selected PAX (CTRL+F1) FLTNO. DATE BD Terminal (CTRL+F2) Seat Map (CTRL+F3) ETD ETA LAYOUT V MU2922 20250506 1945 2015 2145 J8Y105 /BAD 46J/ VIP 1Y/D-2123 319/133C B6462 GATE TYPE REGISTER ST MODE Code Sharing Flight ???? OP HOST KE5895 Selected Passenger List(Total 1 Passenger(s) Dest NKG) CST BN/SB SN GRP PNR BAG NAME 1 V KIM/DAEKYUNGMR N NA 41J ME97JH ITEM ET VIP PSN PIL PSPT CKIN ASR FBA/1PC RES" },
        { type: "image", id: "p3-22-img1", src: "./assets/part3/p22_img1.png" },
        { type: "line", id: "p3-22-2", text: "23" }
      ]
    },
    {
      page: 23,
      items: [
        { type: "line", id: "p3-23-1", text: "↓ DCS상 화면: PSM으로 VIP CODE가 입력 PIL CMT로 확인 가능 PR: MU2922/06MAY25NICN, 1 1. KIM/DAEKYUNGIR PSI-/VIP PIL-***VIP PAX X MU DUTY CTC*** CTC-/CTCE BIGLIHGT//GMAIL-COM/CTC CTRIP KOREA CO- LTD DSDT 124594200 KOR PNR RL ME97JH 41J N NKG ADV-PU/NP ASR FBA/1PC ET TKNE/7812876024432/2 R41J I MUC 1A-09APR25-0915-T SEL/86-1502-1941-70" },
        { type: "image", id: "p3-23-img1", src: "./assets/part3/p23_img1.png" },
        { type: "line", id: "p3-23-2", text: "BOND BAG H/D BOND BAG: 통관 요건을 갖추지 못한 물건을 세관에서 잠시 보관해두는 것 '휴대품유치증' 서류에 기입된 물품, 개수, 무게 확인 FBA 초과시 PSM 처리 및 GATE에서 LR처리 함 PIL CMT ►PU1,PIL ** BOND BAG 2PC 32KG ** 수속 후 MU MGR 인계 ↓ 휴대품유치증 서류 예시 (별지 제3호 서식) CERTIFIC ( 계산서) 성 명 MS CUSTODY(TAX INVOICE) XUE MEI 姓名 1970-01-20 EK4208*** Y 001333 TAG 번호 Y 001500 Y 001781 YS 007071 YS 007072 주소 2024-12-27 상업용 물품 또는 판매용(회사용) 물품 「销售用或公司用的物品 순위 号 품명 및 규격 物品名及规格 기타신변장식용품 001 [케리어1 (일본장난감, 화장품 등)] 기타신변장식용품 평가방법 6(1) 040-25-2024-112356 241128006801- ET2673 2024-11-28 白雞 146.00 Kg 세번부호 hs符号 과세가격 征税价格 관세율 (协定关税率) 관세(关税) 주세율 酒税率 주세 酒税 개별소비세율 个别消费税率 개별소비세 个别消费税 교육세율 教育税率 교육세 教育税 (기타세목) 其他税目 가산세 纳税 부가가치세 附加价值税 비고 (면세부호) (免税符号) 원산지(原产地) 1 EA % % 24 KG 1 24 KG 002 [박스1 (일본장난감, 화장 CT % % 8520 98 KG W" },
        { type: "image", id: "p3-24-img2", src: "./assets/part3/p24_img2.png" },
        { type: "line", id: "p3-23-3", text: "24" }
      ]
    },
    {
      page: 24,
      items: [
        { type: "line", id: "p3-24-1", text: "24" }
      ]
    }
  ]
};