window.MANUAL_PART_2 = {
  id: "part-2",
  title: "Part 02. 항공사 특성",
  pages: [
    {
      page: 1,
      items: [
        { type: "line", id: "p2-1-1", text: "Part 02. 항공사 특성" },
        { type: "line", id: "p2-1-2", text: "■ Apis: 여권정보" },
        { type: "line", id: "p2-1-3", text: "Apis 수기입력 화면에서 나오는 방법 CVOF: → Enter" },
        { type: "line", id: "p2-1-4", text: "Apis 수기입력 방법 API 1/PAXLST" },
        { type: "line", id: "p2-1-5", text: "INF Apis 수기입력 방법 API 1/PAXLST, INF (동반여권일때-N/ 아닐때-Y)" },
        { type: "line", id: "p2-1-6", text: "수기입력해야 하는 국가" },
        { type: "line", id: "p2-1-7", text: "몽골 E TYPE 여권은 리더기로 읽혀도 여권번호가 제대로 들어가지 않음" },
        { type: "line", id: "p2-1-8", text: "Ex) 여권번호 E2281792를 리딩하면 \"E\" 제외한 나머지 정보삭제됨" },
        { type: "line", id: "p2-1-9", text: "리딩 후에 꼭 수기입력하고, MSG * MNG E TYPE PP X E2281792 * 입력" },
        { type: "image", id: "p2-1-img1", src: "./assets/part2/p01_img1.png" },
        { type: "line", id: "p2-1-10", text: "ПАСПОРТ PASSPORT МОНГОЛ УЛС E MONGOLIA E2281792 MNG-496 CHP 67070513 Терал Туре Улсын нарийн тов PERENLEI Hap Given name ARIUNBOLD Иргэний хорьк МОНГОЛ УЛС Тарсен он 05 JUL 67 Олгосон он 06 AUG 18 MONGOLIA of M UNBOLD<< 05" },
        { type: "line", id: "p2-1-11", text: "독일 여권 A+숫자 : 리딩 후 수기입력하고, 여권번호 MSG입력" },
        { type: "line", id: "p2-1-12", text: "한국 신여권 OCR 스캐너 장비 Error 주의!" },
        { type: "line", id: "p2-1-13", text: "여권번호 첫 글자 \"M\" → \"N\" or \"H\"로 인식" },
        { type: "line", id: "p2-1-14", text: "숫자 \"0\" → 영문 \"O\"로 인식" },
        { type: "line", id: "p2-1-15", text: "영문 \"B\" → 숫자 \"8\"로 인식" },
        { type: "line", id: "p2-1-16", text: "영문 \"U\" → 숫자 \"0\"로 인식" },
        { type: "line", id: "p2-1-17", text: "1" }
      ]
    },
    {
      page: 2,
      items: [
        { type: "line", id: "p2-2-1", text: "수기입력 : MIDDLE NAME에 \"H\"가 들어가져 있는 경우가 있어 삭제 후" },
        { type: "image", id: "p2-2-img1", src: "./assets/part2/p02_img1.png" },
        { type: "line", id: "p2-2-2", text: "Window1 APXL:1 PAXIST Last Name: SONG Middle Name: Place of Birth: Nationality: KOR Passport Number: H42961345 Type: P Issue Date: Redress NO: Visa Number: First Name: SE JIN Gender: H Date of Birth: 840629 Country of Residence: COR In-transit Passenger (Y/N): N Issue Country: KOR Primary Passport Holder (Y/N): Y Infant Passport (Y/N): N Expiry Date: 230625 Date of Issue: Known Traveler NO: Visa Type: Date of Expiry: Place of Issue: Other Document Number: Type: Date of Issue: Date of Expiry: Place of Issue: Home Address: City: Postal Code: Dest Address: 14426_153RD_COURT City: JAMAICA____ Postal Code: 11434__ TRANSHIT FROM HERE TO UPDATE: State: Country: Contact Phone: (MANDATORY State: NY IF VISIT US) Country: USA Contact Phone: F3 EXIT" },
        { type: "line", id: "p2-2-3", text: "수기입력" },
        { type: "image", id: "p2-2-img2", src: "./assets/part2/p02_img2.png" },
        { type: "line", id: "p2-2-4", text: "FLTNO. DATE BD ETD ETA LAYOUT MU2074 20231223 1410 1440 1615 J12Y168 GATE TYPE REGISTER ST MODE Code Sharing Flight 127 321/325C 88979 CREW:3/7 (IN MO5Y, CH1Y)+CRML3/7 H/C: 149405 TOF/TIF:10411/4879 Selected Passenger List(Total 1 Passenger(s) Dest PKX) NAME ST BN/SB SN GRP SELAMAT/FAZLONM S BD 172 51A J5 CL HOST PNR NX7RJN BAG 2/34 ITEM ET O PSM MSG SPML PSPT CKIN 1. PAX Select (F1) 2. Doc Check (F2) ID Type(1) API Primary ID Type Surname(X) Birth Place(B) Nationality(Y) ID Number(D) Issue Date(V) Redress NO(Z) PAX No. 1 3. Check-In (F3) 4. PAX Editing (F4) 5. Baggage (F5) 6. Seat Map (F6) PAX Name FAZLON BIN SELAMAT Name FNU SGP K1318917D (YY) Resident Country SGP Type P (MM) (DD) SELAMAT/FAZLONMR CKI status BD Gender(G) Male Birth Date(R) 73 In-Transit (N) Yes Issue Country(Q) SGP Known Traveler NO No Primary Passport Holder(H) Yes Female (YY) 01 (MM) 24 (DD) No Expiry Time(E) 26 (YY) 03 (MM) 21 (DD) Infant Passport(P) Yes No Update API(ALT+1) Timatic (ALT+2) INF API(ALT+3) More Info(ALT+4) Refresh API(ALT+5) Crew API(ALT+6) Finish(ALT+0) Ready Agent No. 28002 Host Status Local Login: CKI ATB MSROGRく Time 14 46 Angel F2화면" },
        { type: "line", id: "p2-2-5", text: "2" }
      ]
    },
    {
      page: 3,
      items: [
        { type: "line", id: "p2-3-1", text: "*** 수속시 APIS NOT CLEAR 되는 CASE ***" },
        { type: "line", id: "p2-3-2", text: "1. NOT FOUND or 63 OVERSTAYED MSG 뜨는 경우" },
        { type: "image", id: "p2-3-img1", src: "./assets/part2/p03_img1.png" },
        { type: "line", id: "p2-3-3", text: "1. HU/ZIFANMR -/PAX X DEF CF TRVLG V TAO ADV-PU/NP AQQ/DCL/KOR GOV/FCL/CHN ESTA/Z/CHN FBA/2PC ET TKNE/7819191192758/1 PIL GO TO IMM X OVERSTAY X CLOSE TIME INFO OK X 010 34909 6662 CTC-/CTC MUC 1A-08DEC23-1920-T YTO/416 922-7000 SKYLINK TRAVEL INC PSPT-EH6662506/CHN/21JUNOO/M/ :HU/ZIFAN/ PAXLST PAX INFO : CHN/DOB/000621/POB//GENDER/M PASSPORT : EH6662506/P/NAT/CHN//291030/CHM/MZA EC TXT-KOR 63 OVERSTAYED CONTACT KISAT 82 32 740 7241 3 API ICN51516 AGT28018/20DEC1001/P1" },
        { type: "line", id: "p2-3-4", text: "법무부에 기록이 없는 경우 or 데이터 오류로 인한 경우 처리방법" },
        { type: "line", id: "p2-3-5", text: "법무부 정보분석과로 문의하여 안내에 따라 업무 처리 032-740-7241~3" },
        { type: "line", id: "p2-3-6", text: "2. I-APP 관련 OVERIDE : 강제수속 ENTRY PA1,AQOR" },
        { type: "line", id: "p2-3-7", text: "법무부 CTC 없이 | - 여권에 \"68-1\" 출발 당일 도장 있는 경우" },
        { type: "line", id: "p2-3-8", text: "강제 수속 가능 CASE | 출국 명령서 소지자가 유효기간 내 나가는 경우 (DEPO 포함)" },
        { type: "line", id: "p2-3-9", text: "법무부 CTC 해야하는 CASE | 조선족이 한국 영주권(F5) 비자 발급 후 최초 중국 가는 경우" },
        { type: "line", id: "p2-3-10", text: "| 법무부 CLEAR 후 APIS 새로 입력 후 수속" },
        { type: "line", id: "p2-3-11", text: "3. 중국국적 승객 수속 거절 응답 : MU MGR CTC 후 H/D" },
        { type: "line", id: "p2-3-12", text: "조회 방법 PGR:EB5750969" },
        { type: "image", id: "p2-3-img2", src: "./assets/part2/p03_img2.png" },
        { type: "line", id: "p2-3-13", text: "PGR: EB5750969 DETAIL PASSENGER INFORMATION FOR ID EB5750969 NAME:李岩 ID: EB5750969 STATUS: 旅客已被人民法院限制高消费和相关消费 UPDATE TIME: 2022-08-24 00:10:10 PR: MU560/20MAY23SICN, 1 1. LI/YANKS 碗有问题请与执行法院联系 赔 PNR RL PXXQ8Z S TAO SIPFM AQQ/FCL/KOR GOV/FCL/CHN ESTA/Z/CHN FBA/2PC ET TKNE/7819304859448/1 MARKETING FLIGHT: FM3032 FARE CLASS:S CTC-1045346638//QQ-COM/CTCE 1045346638//QQ-COM/CTC MUC 1A-16MAY23-2018-T SEL/86-1502-1941-70 CTRIP KOREA CO- LTD PSPT-EB5750969/CHN/20JAN93/F/ PAXLST :LI/YAN/ PAX INFO : CHN/DOB/930120/POB//GENDER/F PASSPORT: EB5750969/P/NAT/CHN//271112/CHN/N/A SEC TXT-KOR 00 CLEARED SEC TXT-CHN OK TO BOARD CKIN HK1 SXPS/SHIXINREN API ICN51501 AGT28006/20MAY1334/P1 GOV ICN51501 AGT28006/20MAY1334/ALL API ICN51501 AGT28006/20MAY1334/P1" },
        { type: "image", id: "p2-3-img3", src: "./assets/part2/p03_img3.png" },
        { type: "image", id: "p2-3-img4", src: "./assets/part2/p03_img4.png" },
        { type: "line", id: "p2-3-14", text: "(CTRL+F1) Selecte FLTNO. MU560 DATE 20230520 TYPE Cerminal (CTRL+F2) Sent Map (CTRL+F3) BO ETD ETA LAYOUT 1605 1635 1715J12Y156 GATE 125 REGISTER ST MODE OP HOST Code Sharing Flight FM3032 321/325C 88568 PAX LI/YANMS List(Total 1 Passenger(s) Dest TAO) GRP BN/SB NA Select (F1) 2. Doc Check (F PAX Name LIYA System Error Tips PNR PXXQBZ BAG ITEM ET FBA/2PC API AQQ/FCL/KOR PSPT SIPFM CKIN CODE SXPS CHECKED-IN REJECTED" },
        { type: "line", id: "p2-3-15", text: "3" }
      ]
    },
    {
      page: 4,
      items: [
        { type: "image", id: "p2-4-img1", src: "./assets/part2/p04_img1.png" },
        { type: "line", id: "p2-4-1", text: "LNU / FNU" },
        { type: "line", id: "p2-4-2", text: "LNU: Last Name Unknown / 성이 없는 경우 ex) LIUXIAO→LNU/LIUXIAO" },
        { type: "line", id: "p2-4-3", text: "FNU: First Name Unknown / 이름이 없는 경우 ex) LIUXIAO LIUXIAO/FNU" },
        { type: "line", id: "p2-4-4", text: "3. Check-In (F3) 4. PAX Editing (F4) 5. Baggage (F5) 6. Seat Map (F6) PAX Name LNU Name FNU X Select (F1) 2. Doc Check (F2) Type(1) API PAX No. Primary ID Type Surname (X) Birth Place(B) Nationality(Y) ID Number(D) Issue Date(V) Redress NO(Z) Resident Country ID Type Gender(G) Birth Date(R) In-Transit(N) Male Female Update AP Timatic (A (YY) (MM) (DD) Yes No INE APIKA More Info( Issue Country(Q) Expiry Time(E) Infant Passport(P) Yes (YY) (MM) (DD) No (YY) (MM) (DD) Known Traveler NO Primary Passport Holder(H) Yes No Refresh API Crew API(A Finish(ALT sent No. 28004 Host Status Local Login CKI BTP ATB MSROCR Time 1" },
        { type: "line", id: "p2-4-5", text: "4" }
      ]
    },
    {
      page: 5,
      items: [
        { type: "image", id: "p2-5-img1", src: "./assets/part2/p05_img1.png" },
        { type: "line", id: "p2-5-1", text: "■ APIS VISA 입력 - 독일 VISA" },
        { type: "line", id: "p2-5-2", text: "수속절차" },
        { type: "line", id: "p2-5-3", text: "▶F1에서 이름 search" },
        { type: "line", id: "p2-5-4", text: "▶F2에서 APIS 입력 후 MORE INFO에서 VISA입력" },
        { type: "line", id: "p2-5-5", text: "* APIS 입력 주의 : MR, MS 타이틀 삭제" },
        { type: "line", id: "p2-5-6", text: "1. PAX Select (F) 2. Doc Check (F2) ID Type ) API ( Primary ID Type 3. Check-In (F3) 4. PAX Editing (F4) 5. Baggage (F5) 6. Seat Map (F6) PAX No. 1 PAX Name WU/GUANGYUE CKI status AC Surname(X) Birth Place(B) Nationality(Y) ID Number(D) Issue Date(V) Redress NO(Z) WU Dest Address Dest Add(A) City CHN EB1646932 (YY) (MM) Name GUANGYUE Gender(G) Male Female Birth Date(R) 83 (YY) 09 (MM) 21 (DD) In-Transit (N) Yes No Resident Country CHN ID Type P Issue Country(Q) CHN (DD) Known Traveler NO Primary Passport Holder(H) Yes No Expiry Time(E) 28 (YY) 01 (MM) 22 (DD) Infant Passport(P) Yes No (MANDATORY-IF VISIT US) Phone Update API(ALT+1) Timatic (ALT+2) INF API(ALT+3) Main Info(ALT+4) Refresh API(ALT+5) Crew API(ALT+6) ADC Addition(ALT+Z) ADC Check(ALT+8) Finish(ALT+0) State Country Post VISA ID ID Number(1) YORPMRPZK ID Type V Place of Issue DEU Issue Date 08 (YY) 11 (MM) 05 (DD) Expiry Time 28 (YY) 01 (MM) 22 (DD)" },
        { type: "line", id: "p2-5-7", text: "TWOV 통과 무사증 승객은 입력 불필요" },
        { type: "line", id: "p2-5-8", text: "*** VISA 입력 주의사항 ***" },
        { type: "line", id: "p2-5-9", text: "1) 독일 VISA는 알파벳 'O'가 아닌 숫자 '0'으로 사용" },
        { type: "line", id: "p2-5-10", text: "2) VISA / 거류카드 / 영주카드의 번호 VISA TYPE [V] 입력" },
        { type: "line", id: "p2-5-11", text: "3) VISA 발급일자 / 만료일(년/월/일) 일자 입력" },
        { type: "line", id: "p2-5-12", text: "4) 발급국가 - 3Code" },
        { type: "line", id: "p2-5-13", text: "5" }
      ]
    },
    {
      page: 6,
      items: [
        { type: "line", id: "p2-6-1", text: "APP/GOV/JAPP" },
        { type: "line", id: "p2-6-2", text: "APP 승인 국가 : 두바이, 스리랑카, 라오스, 사우디아라비아, 태국, 싱가폴" },
        { type: "line", id: "p2-6-3", text: "일반 승객 | GOV:#1,APP" },
        { type: "line", id: "p2-6-4", text: "INF | ►GOV:#1,APP,INF" },
        { type: "line", id: "p2-6-5", text: "강제수속 | PA1, OVR/XXX (MU MGR CTC)" },
        { type: "line", id: "p2-6-6", text: "GOV 승인 국가 : 인도네시아, 말레이시아, 홍콩, 미얀마, 영국, 중국, 미국, 캐나다" },
        { type: "line", id: "p2-6-7", text: "인도네시아, 말레이시아, 홍콩, 미얀마 | GOV:#1,ALL/환승지 3Code Ex) GOV:#1,ALL/PVG" },
        { type: "line", id: "p2-6-8", text: "영국 | GOV:#1,DGB, GOV:#1, CHEK, GOV:#1,ALL" },
        { type: "line", id: "p2-6-9", text: "중국 | GOV:#1,DCN / GOV:#1,DCN/환승지 3Code" },
        { type: "line", id: "p2-6-10", text: "미국 | GOV:#1,DUS" },
        { type: "line", id: "p2-6-11", text: "캐나다 | GOV:#1,CHEK GOV:#1,DCA" },
        { type: "line", id: "p2-6-12", text: "EU국가군 EES 사전검증 | 유럽연합 국가군 | PU#1,CKIN/EURO GOV:#1,ALL OR GOV:#1,ALL/PVG" },
        { type: "line", id: "p2-6-13", text: "강제수속 GOV:#1,AQOR/ID (MU MGR CTC)" },
        { type: "line", id: "p2-6-14", text: "JAPP 승인 국가 : 뉴질랜드, 호주" },
        { type: "line", id: "p2-6-15", text: "일반 승객 JAPP 1,APP/M123456/KOR/13MAY82/KIM/EU/P/30DEC33/KOR/M 여권번호 국적 생년월일 성 이름 P 여권만료일 국적 성별" },
        { type: "line", id: "p2-6-16", text: "INFJAPP 1,APPI/M123789/KOR/30APR24/KIM/AGI/P/30NOV34/KOR/F" },
        { type: "line", id: "p2-6-17", text: "* JAPP 승인이 나지 않을 경우 MU MGR CTC" },
        { type: "line", id: "p2-6-18", text: "6" }
      ]
    },
    {
      page: 7,
      items: [
        { type: "image", id: "p2-7-img1", src: "./assets/part2/p07_img1.png" },
        { type: "image", id: "p2-7-img2", src: "./assets/part2/p07_img2.png" },
        { type: "image", id: "p2-7-img3", src: "./assets/part2/p07_img3.png" },
        { type: "line", id: "p2-7-1", text: "*** 홍콩 GOV: 홍콩 통행증 / ID CARD 입력 및 수속절차 ***" },
        { type: "line", id: "p2-7-2", text: "중국인이 가져오는 홍콩 통행증 往来港澳通行证 CE5136062 汪桃桃 WANG, TAOTAO 出生日期 1988.07.19 女 2024.02.27-2034.02.26 中华人民共和国出入境管理局 上海 CSCE51360623<3402269-8807191<0" },
        { type: "line", id: "p2-7-3", text: "수속절차" },
        { type: "line", id: "p2-7-4", text: "홍콩 ID CARD 香港永久性居民身份證 HONG KONG PERMANENT IDENTITY CARD 樂永晴 LOK, Wing Ching 2683365 SAMPLE SAMPLE SAMPLE SAMPLE 2867 3057 2532 出生日期 Date of Birth 03-06-1985 女F ***AZ 簽發日期 Date of Issue 26-11-18 2683365 (5)" },
        { type: "line", id: "p2-7-5", text: "▶F2에서 APIS 입력 후 MORE INFO에서 OTHER ID 입력 Primary ID Type Surname(X) Birth Place(B) Nationality(Y) ID Number(D) Issue Date(V) Redress NO(Z) Dest Address Dest Add(A) City VISA ID WANG CH EB3984110 (YY) API modification done Female Gendent Male Ce(R) 88 (YY) 07 (MM) 19 (DD) (N) Yes No ID Type P Issue Country(Q) CHN (MM) (DD) Known Traveler NO Primary Passport Holder(H) Yes No Expiry Time(E) 27 ( ) 09 (MM) 28 (DD) Infant Passport(P) Yes No Post (MANDATORY-IF VISIT US) Phone State Country ID Number(1) Issue Date (YY) (MM) ID Type (DD) Place of Issue Expiry Time (YY) (MM) (DD) Other ID ID Number(Q) CE5136062 ID Type T Place of Issue Issue Date 24 (YY) 02 (MM) 27 (DD) Expiry Time 34 (YY) 02 (MM) 26 (DD) Dept Add(S)" },
        { type: "line", id: "p2-7-6", text: "홍콩 통행증 TYPE: T // 홍콩 ID CARD TYPE : I" },
        { type: "line", id: "p2-7-7", text: "* MORE INFO가 미리 들어가 있으면 GOV:#1, ALL/PVG Clear 안되는 경우 발생 MORE INFO 정보 지운후, GOV:#1,ALL/PVG 따기" },
        { type: "line", id: "p2-7-8", text: "7" }
      ]
    },
    {
      page: 8,
      items: [
        { type: "line", id: "p2-8-1", text: "▶F10 활성화 후 GOV:#1,ALL/PVG" },
        { type: "line", id: "p2-8-2", text: "►GOV:#1,DCN/PVG" },
        { type: "line", id: "p2-8-3", text: ">GOV:#1, ALL/PVG" },
        { type: "line", id: "p2-8-4", text: "MUL APP/AQQ PROCESSING IN PROGRESS" },
        { type: "line", id: "p2-8-5", text: "*** NAME WANG/TAOT" },
        { type: "line", id: "p2-8-6", text: "RESULT FROM: PVG, TO: HKG, COUNTRY: HKG, DIRECTION: INBOUND, AQQ" },
        { type: "line", id: "p2-8-7", text: "PASSENGER CLEARED TO BOARD" },
        { type: "line", id: "p2-8-8", text: "OK to Board" },
        { type: "line", id: "p2-8-9", text: "RESULT FROM: PVG, TO: HKG, COUNTRY: CHN, DIRECTION: OUTBOUND, AQQ" },
        { type: "line", id: "p2-8-10", text: "PASSENGER CLEARED TO BOARD" },
        { type: "line", id: "p2-8-11", text: "OK to Board" },
        { type: "line", id: "p2-8-12", text: ">GOV:#1, DCN/PVG" },
        { type: "line", id: "p2-8-13", text: "SEGMENT MU 0509" },
        { type: "line", id: "p2-8-14", text: "PVG" },
        { type: "line", id: "p2-8-15", text: "PASSENGER CLEARED TO BOARD" },
        { type: "line", id: "p2-8-16", text: "OK to Board" },
        { type: "line", id: "p2-8-17", text: "HKG IAPI PROCESSING IN PROCESS FOR CHN" },
        { type: "line", id: "p2-8-18", text: "▶통행증 입력 후 TRVL DOC CHK" },
        { type: "image", id: "p2-8-img1", src: "./assets/part2/p08_img1.png" },
        { type: "line", id: "p2-8-19", text: "PR: MU5052/09NOV24SICN、1 1. WANG/TAOTAO QBS FNR RL PJ1BKX S FVG ADV-PU/NP AJQ/FCL/KO GOV/FCL/CHN ESTA/Z/CHN FF/MU 644042527904/C FBA/21 ET TKNE/7812412467951/1 ************** PIL-********** PAX CTC CTRL CTC-SHA MU-07NOV24-1854-MUB2M PSPT-EB3984110/CHN/19JUL88/F/ PAXLST WANG/TAOTAO/ PAX INFO CHN/DOB/880719/POB//GENDER/F PASSPORT -EB3984110/P/NAT/CHN//270928/CHN/N/A TRVL DOC: CE5136062/T/240227/340226/ SEC TXT-KOR 00 CLEARED SEC TXT-CHN OK TO BOARD CKIN HK1 LKCK/7812412467951/1/CHKLEG" },
        { type: "line", id: "p2-8-20", text: "8" }
      ]
    },
    {
      page: 9,
      items: [
        { type: "image", id: "p2-9-img1", src: "./assets/part2/p09_img1.png" },
        { type: "line", id: "p2-9-1", text: "*** 미주 GOV: 수속절차 및 AQQ확인 ***" },
        { type: "line", id: "p2-9-2", text: "수속절차" },
        { type: "line", id: "p2-9-3", text: "▶F1에서 이름 search" },
        { type: "line", id: "p2-9-4", text: "▶F2에서 APIS 입력 후 MORE INFO 미국 주소 입력" },
        { type: "line", id: "p2-9-5", text: "* MORE INFO 입력사항 • DEST ADDRESS 입력 : 주소, 도시, STATE 2Code, COUNTRY 3Code, 우편번호, 연락처 HOME ADDRESS 입력: E-MAIL, 연락처" },
        { type: "line", id: "p2-9-6", text: "ID Type( ) ΑΡΙ Primary ID Type Surname(X) Birth Place(B) Nationality(Y) ID Number(D) Issue Date(V) Redress NO(Z) PAX No. 1 CORTEZ MARTINEZ MEX G23260157 (YY) uiting (4) b. Baggage (F5) 6. Seat Map (F6) PAX Name CORTEZMARTINEZ/DAV CKI status AC Name DAVID Resident Country MEX ID Type P (MM) (DD) Gender(G) Male Date(R) 89 Female Birth In-Transit (N) Yes (YY) 05 (MM) 14 (DD) No Expiry Time(E) 26 (YY) 12 (MM) 20 (DD) Issue Country(Q) MEX Known Traveler NO Primary Passport Holder(H) Yes No Infant Passport(P) Yes No Dest Address Dest Add(A) City KM 105 CARRTIJ-ENS ENSENADA State BC Country MEX Post 22760 (MANDATORY-IF VISIT US) Phone 6461746711 ID Number(1) Issue Date (YY) (MM) ID Type (DD) Place of Issue Expiry Time (YY) (MM) (DD) Other ID ID Number(Q) Issue Date (YY) (MM) ID Type (DD) Place of Issue Expiry Time (YY) (MM) (DD) Home Address Dept Add(S) DCORTEZ012@GMAIL.COM State Country Post Phone 52553697171 City" },
        { type: "line", id: "p2-9-7", text: "►GOV:#1,DCN/PVG" },
        { type: "line", id: "p2-9-8", text: "►PU#1,PSM8201021121234" },
        { type: "line", id: "p2-9-9", text: "►PU#1,CKIN/010 2112 1234" },
        { type: "line", id: "p2-9-10", text: "►GOV:#1, DUS" },
        { type: "line", id: "p2-9-11", text: "▶수속진행" },
        { type: "line", id: "p2-9-12", text: "►PU1,MSG ** ESTA OK ** or ** B1&B2 ** or ** USA PP **등으로 비자 소지여부 입력" },
        { type: "line", id: "p2-9-13", text: "9" }
      ]
    },
    {
      page: 10,
      items: [
        { type: "line", id: "p2-10-1", text: "수기입력 방법 API 1/PAXLST에서 주소입력 (아래 사진 참조)" },
        { type: "image", id: "p2-10-img1", src: "./assets/part2/p10_img1.png" },
        { type: "line", id: "p2-10-2", text: "TravelSky Terminal Emulator - China Eastern et Up Action Keys Window Exit Help Window1 APXL:1 /PAXLST Last Name: SONG Middle Name: Place of Birth: Nationality: KOR Passport Number: First Name: SE JIN_ Gender: H Date of Birth: 840629 Country of Residence: COR In-transit Passenger (Y/N): N H42961345__ Type: P_ Issue Date: Expiry Date: 230625 Primary Passport Holder (Y/N): Y Infant Passport (Y/N): N Issue Country: KOR Redress NO: Visa Number: Known Traveler NO: Visa Type: Date of Expiry: Place of Issue: Other Document Number: Type: Date of Issue: Date of Issue: Date of Expiry: Place of Issue: Home Address: City: Postal Code: Contact State: Phone: Country: Dest Address: 14426_153RD_COURT CHANDATORY City: JAMAICA_ State: NY IF VISIT Country: US) USA Postal Code: 11434_- Contact Phone: TRANSMIT FROM HERE TO UPDATE: F3 EXIT A" },
        { type: "line", id: "p2-10-3", text: "AQQ MSG 확인 Entry PDMU편명/./*PVG,1성" },
        { type: "image", id: "p2-10-img2", src: "./assets/part2/p10_img2.png" },
        { type: "line", id: "p2-10-4", text: "E BDT1105 SD1150 ED1150 SA1315 FT1425 EN C1Y2(12A75AC) BN089 70L VIP BULK 2A FOR GUIBINSHI UP/N JFK NTKR33 FBA/2PC I PSM ASR PSPT AQQ/FCL ESTA/B ET API CTC DOCS DOCA/D L BN126 47C R JFK MFKSG5 FBA/2PC PSH PSPT AQQ/FCL ESTA/Z ET API CTC DOCS DOCA/D" },
        { type: "line", id: "p2-10-5", text: "10" }
      ]
    },
    {
      page: 11,
      items: [
        { type: "line", id: "p2-11-1", text: "VWP(비자 면제 프로그램) 가입 국가에 따른 MSG 유형: TIM Reading 필요" },
        { type: "line", id: "p2-11-2", text: "AQQ 승인 여부 & ESTA MSG | | AQQ/FCL/USA + ESTA/A/USA | 통과 승객 | | 전자비자 신청 승객 or B1/B2 10년 비자와 EVUS 등록 완료 | VWP 비가입 국가 (TIM Reading) | | AQQ/FCL/USA + ESTA/Z/USA | 미국, 캐나다 시민권자 or 미국 영주권자 | | AQQ 미승인 여부 & ESTA MSG | | AQQ/SEL/USA + ESTA/D/USA | B1/B2 10년 비자와 EVUS 미등록 | AQQ/SEL/USA + ESTA/E/USA | B1/B2 10년 비자 소지한 국적이 개인정보 변경 후 EVUS를 갱신하지 않은 상태 | AQQ/SEL/USA + ESTA/B/USA | VWP 가입국가 국민이지만 ESTA를 신청하지 않은 경우 | ESTA/D/USA | 시스템에 데이터가 없거나 검증 실패(검증불가상태) | 그 외 MSG | | AQQ/TCL | 여권 APIS 다시 입력 | AQQ/DTA | DATA 재입력 | ESTA/C | 전자 여권이 아닌 승객 | ESTA/X | DATE 재입력" },
        { type: "line", id: "p2-11-3", text: "** 주의사항 ** 1. ESTA/B 인 경우, 승객이 ESTA 미신청 사유 확인 2. ESTA 대신 비자/비자대용 DOCU가 있는 경우는 OK 3. ESTA가 필요함에도 승객이 인지하지 못하여 오는 경우 ESTA 신청 할수 있도록 INFO or MU MGR 인계 4. ESTA/C 인경우, 전자여권이 아닌 승객이 ESTA 신청하지 않는 경우로 비자 필요 국가의 승객이므로 비자를 가지고 있는지 확인" },
        { type: "line", id: "p2-11-4", text: "** 미국 EVUS개념 : 중국국적자 주의! ** 전자 비자 업데이트 시스템(유효기간 2년 or 여권 or 비자 만료일 중 이른 날짜까지) 유효기간이 10년일 경우 B1/B2 비자 소지자 : EVUS승인 (최소 24H~72H 이내)" },
        { type: "line", id: "p2-11-5", text: "** 미주 수속 중 BLACK LIST인 경우 수속 방법 - 두 구간 모두 NRC 수속 후 ET ASSO ** ►PAMU5042/./Y#1SHIN/BONGKYUNG, URES, ET1 ►PU1,OMU587MLAX, URES, ET2 후에 미주 주소 입력하고, 다시 수속함" },
        { type: "line", id: "p2-11-6", text: "11" }
      ]
    },
    {
      page: 12,
      items: [
        { type: "line", id: "p2-12-1", text: "*** 캐나다 GOV: 수속절차 및 IAPI 응답 ***" },
        { type: "line", id: "p2-12-2", text: "수속절차 ▶F1에서 이름 search 후 F2 APIS Clear ►GOV:#1,DCN/PVG ►PU#1,PSM8201012345678 ►GOV#:1, CHEK ▶ 거주증 소지한 경우 MORE INFO입력 후 CLEAR * PVG-YYZ 구간 FCL B → APIS에 문제는 없으나 전자비자를 신청하지 않은 사람 검사 후 GOV:1,DCA로 검증하기" },
        { type: "image", id: "p2-12-img1", src: "./assets/part2/p12_img1.png" },
        { type: "line", id: "p2-12-3", text: "GOV:#1, CHEK SEGMENT MU 5052 PVG ICN | CITY: ICN KR GOVERMENT CHECK | STATUS: FCL SEGMENT MU 0207 PVG YYZ | CA GOVERMENT CHECK CITY: YYZ CITY PAIR: PVG YYZ NEED USA OVER FLIGHT CHECK | STATUS: FCL Z STATUS: FCL Z" },
        { type: "image", id: "p2-12-img2", src: "./assets/part2/p12_img2.png" },
        { type: "image", id: "p2-12-img3", src: "./assets/part2/p12_img3.png" },
        { type: "line", id: "p2-12-4", text: "►GOV#:1,DCA GOV:#1,CHEK PASSENGER CLEARED TO BOARD SEGMENT MU 0207 PVG YYZ CITY: FVVZ CA GOVERMENT CHECK STATUS: 17 PASSENGER CLEARED TO BOARD ESTA NOT ON FILE" },
        { type: "line", id: "p2-12-5", text: "▶IAPI 시스템 응답 확인 후 수속" },
        { type: "image", id: "p2-12-img4", src: "./assets/part2/p12_img4.png" },
        { type: "line", id: "p2-12-6", text: "|会有如下5种 response 1. PASSENGER CLEARED TO BOARD 2. PASSENGER CLEARED TO BOARD ESTA NOT ON FILE 3. PASSENGER CLEARED TO BOARD Time Out resubmit required 4. PASSENGER CLEARED TO BOARD Insufficient data resubmit required 5. PASSENGER CLEARED TO BOARD Inhibited resubmit required 每种回报的限制: 1.允许接收 2.不允许接收 3.不允许接收,是由于加拿大系统超时,需要重新校验 4.允许接收,但是由于旅客信息不全,需要值机员检查信息 5.不允许接收" },
        { type: "line", id: "p2-12-7", text: "*** JAPP - 뉴질랜드/호주 수속절차 및 JAPP 확인 필요한 구간 GO-SHOW CHK-IN ***" },
        { type: "line", id: "p2-12-8", text: "12" }
      ]
    },
    {
      page: 13,
      items: [
        { type: "image", id: "p2-13-img1", src: "./assets/part2/p13_img1.png" },
        { type: "line", id: "p2-13-1", text: "수속절차 ▶F1에서 이름 search ▶F2에서 APIS Clear 후 APP로 변경하여 Clear (APP DONE 문구 CHK) ►GOV:#1,DCN/PVG ►PU#1,PSM8201012345678 ▶수속진행 * Entry JAPP 1,APP/M12345678/KOR/13MAY82/KIM/EU/P/30DEC33/F ↓ Entry로 JAPP Clear 화면 예시" },
        { type: "image", id: "p2-13-img2", src: "./assets/part2/p13_img2.png" },
        { type: "line", id: "p2-13-2", text: "JAPP COMPLETED SUCCESSFULLY AV C7Y94 PAD COYO 328/14K 6TD/119 POS/GATE BDT1550 SD1620 ED1620 SA1720 FT0200 CAT/000/101 INCL AVHL 1Y 88 DHC 1Y88 PVG SERVICE DESK BEN 1232/65088 AV C22Y175 PAD COYO 330/332C GTD/21 POS/GATE BDT1930 SD2015 ED2015 SA1000 FT1045 CAT/888/888 +CREN C2(9JL) MEL SVCE DESK BEN 1232/65088" },
        { type: "line", id: "p2-13-3", text: "JAPP NOT CLEAR 화면 예시 1) 호주 APP NOT Clear 승객 : 정보 재확인 및 (구)여권 소지 여부 확인 oc Check (F2) 3. Check-It System Error Tips APP FAILED WITH THE FOLLOWING REASONS: 1 KIM APP DO NOT BOARD PAX No. 1 PAX Name 17120 OK Name JUNGMIN Gender(G) F 2) 뉴질랜드 APP NOT Clear 승객 : 정보 재확인 및 (구)여권 소지 여부 확인 X" },
        { type: "line", id: "p2-13-4", text: "13" }
      ]
    },
    {
      page: 14,
      items: [
        { type: "image", id: "p2-14-img1", src: "./assets/part2/p14_img1.png" },
        { type: "image", id: "p2-14-img2", src: "./assets/part2/p14_img2.png" },
        { type: "line", id: "p2-14-1", text: "YOUNGM B NA NKPDXP ET O FBA/2PC API AQQ/FCL/KOR PSPT CKI System Error Tips X APP FAILED WITH THE FOLLOWING REASONS: 1 YOON APP - NZ ETA NOT FOUND 2. Doc Check PAX No. 3) APP 입력시 ITEM 창이 표출 : 승객 이름이 긴 경우 RML2/6 T/S HOT TAG 1555 LD-2309 H/C:22553 senger List(Total 1 Passenger(s) Dest NKG) ME C ST BN/SB SN GRP PNR BAG ITEM AU/MATHILDEEM T NA 03910 OP HOST KE5859 NB2ERG ET O FBA/2PC PSPT CKIN System Error Tips ITEM ect (F1) 2. Doc Check APP PAX No. ID me(X) BEAU ber(N) 22FI51560 Name Nationality FRA Adult(A) MATHILDE EMMA JUL Gender(G) Infant" },
        { type: "line", id: "p2-14-2", text: "PVG 출발 - MU561(SYD) - MU711(AKL) 주의 * 환승시간 8시간 이내 경유 * 탑승권 3장 출력 (ICN-PVG, PVG-SYD, SYD-AKL) * GOV:1,APP/SYD" },
        { type: "line", id: "p2-14-3", text: "JAPP 확인 필요한 이원구간 GO-SHOW CHK-IN 방법 X OK F6) F6) OK APP Check(Al" },
        { type: "line", id: "p2-14-4", text: "14" }
      ]
    },
    {
      page: 15,
      items: [
        { type: "line", id: "p2-15-1", text: "* ICN-PVG / PVG-AKL: 2Flight 모두 GO-SHOW 받아야하는 경우 ▶ETKD:TN/ 티켓번호 ▶PAMU편명/./클래스#1성/이름, URES, ET1→ ICN-PVG 구간 예약 만들기 ►APIS Reading ►PA1 앞구간 수속 ►PU1,APP/여권번호/국적/DOB/성/이름/P/EXP/국적/성별,OMU편명/./클래스목적지, URES → 이원구간 입력하면서 JAPP확인 ►JAPP 1,APP/여권번호/국적/DOB/성/이름/P/EXP/국적/성별→ JAPP 확인 ►ETKD:TN/ 티켓번호 이원구간 ET ASSO (반드시 Ticket 번호로 display) ►PU1,O,URES, ET2 or PU1,O,URES, ET2, OVR/ALL (Ticket OVERRIDE 필요시) ▶전체 OFLD 후 다시 CHK-IN" },
        { type: "line", id: "p2-15-2", text: "APIS / NAME DIFF: DCS와 실제 여권정보 불일치 처리 방법 781 STOCK외 Code share Ticket은 구매처/발권처 통해 변경가능 NAME DIFF는 사용한 티켓 제외 모두 변경이 원칙 INF APIS DIFF 현장에서 수정 불가능→ 구매처 / 발권처 통해 변경 WEB CHK-IN 승객→ OFLD 후 발권 INFO 단순 편도 왕복 / TCI APIS 미입력인 경우 → E-Ticket 번호 or PNR확인 본인 여부 확인한 뒤 APIS Reading 후 수속" },
        { type: "line", id: "p2-15-3", text: "15" }
      ]
    },
{
      page: 16,
      items: [
        { type: "image", id: "p2-16-img1", src: "./assets/part2/p16_img1.png" },
        { type: "line", id: "p2-16-1", text: "• 변경 기준 가이드라인 | 영문이름 수정 기준 | 1. 영문 이름 : 6글자 이내 2. 성과 이름 \"/\" 위치 오류 3. 중국 본토 병음과 홍콩/마카오/대만 병음 표기 차이 4. 개명, 배우자 성 5. 781 한해 변경 (타 항공사, 코드쉐어 항공편 불가)" },
        { type: "line", id: "p2-16-2", text: "수정 불가 | 1. 이름과 여권번호 동시에 수정하는 경우 2. 발음 및 이름 자체가 완전히 다른 경우 3. 다른 승객으로 변경하는 경우 4. 항공권을 일부라도 사용한 경우" },
        { type: "line", id: "p2-16-3", text: "수정 불필요 | 1. 성이 알파벳 1글자인 경우 2. 미들 네임은 생략 가능 3. 영문이름 발권 기준 초과로 이름 스펠링 한 개씩만 반영하여 발권 4. MR/MRS/MISS 등 오류 5. 성별, 여권만료일 오류 6. 북유럽권 국가 움라우트 사용 (Ä, Ö, Ü)" },
        { type: "line", id: "p2-16-4", text: "여권번호 수정 | 1. 1회 수정 가능" },
        { type: "line", id: "p2-16-5", text: "↓ NAME DIFF 화면 예시 NAME LI/JUNXIANG MSTRIN ST BN/SB SN NA GRP PNR BAG ITEM 69D N3 NVSC2Q ET PSM PSPT ASR FBA/1PC System Information X Psr's name in API not accord with booking. PAX Select (F1) 2. Doc Check F6) Type API Primary ID Type Sumame(X) Birth Place(B) Nationality(Y) ID Number(D) Issue Date(V) PAX No. U Name JUNXIANG CHN EN4752869 Resident Country CHN ID Type P (۸۸) (MM) Gender(G) Male Birth Date(R) 18 In-Transit (N) Yes Issue Country(Q) CHN (DD) Expiry Time(E) 29 Female (YY) 09 (MM) 23 (DD) No (YY) 09 (MM) 13 (DD)" },
        { type: "line", id: "p2-16-6", text: "16" }
      ]
    },
    {
      page: 17,
      items: [
        { type: "line", id: "p2-17-1", text: "복수국적자의 이중여권 처리절차 1. 한국 입국 시 사용한 여권국적을 확인 -> 입국한 여권 기준으로 APIS전송 2. 해당 국적의 조합이 한국 + 외국인지, 외국 + 외국인지 여부 재확인 3. 최종목적지 입국 시 사용할 여권 재확인 후 APIS/IPC 재검증 및 승인받음 4. 정보분석과 협조가 불가능한 경우(No Entry Data상태로 Clear되지 않는경우) 반드시 MU MGR CTC" },
        { type: "line", id: "p2-17-2", text: "복수국적자의 APIS전송처리 가이드라인 | 한국 + 외국 국적자 | 1. 한국 여권으로 수속 -> OK 응답 확인 2. 최종목적지 입국을 위한 여권이 외국여권일 경우 -> 외국 여권으로 정보 재전송 * 외국 국적으로 입국한 경우, 해당 외국여권의 APIS 기준으로 IPC검증 실시" },
        { type: "line", id: "p2-17-3", text: "| 외국 + 외국 국적자 | 1. 입국시 사용한 여권으로 수속 2. 도착지에서 사용할 여권으로 재검증 * 재검증 결과가 NOT OK로 표시될 경우-> 정보분석과 연락하여 CLEAR처리 요청 복수여권 소지 승객의 경우, 출입국 간 여권정보 불일치로 수속 불가 사례 발생 - 한국 입국 시 사용한 여권이 아닌경우 입국 기록이 없으므로 NOT OK응답" },
        { type: "line", id: "p2-17-4", text: "• 복수국적자의 승객예약정보는 입, 출국 시 사용여권과 관계없이 APIS DIFF (내용오류)인 경우에만 수정함. 가령 미국여권으로 입국, 이탈리아 여권으로 중국 입국하려는 복수여권 소지자의 예약상 여권정보는 미국, 이탈리아 어느 여권 정보이든 상관없음)" },
        { type: "line", id: "p2-17-5", text: "17" }
      ]
    },
    {
      page: 18,
      items: [
        { type: "line", id: "p2-18-1", text: "■TWOV 무비자 환승 : Transit Without Visa (여권만료 3M 필요)" },
        { type: "line", id: "p2-18-2", text: "TWOV 240시간 적용 47개 공항 (TIMATIC 업데이트 확인 할 것) PEK, PKX, TSN, SJW, SHE, DLC, SHA, PVG, NKG, WUX, YTY, HGH, NGB, WNZ, TXN, FOC, XMN, JJN, WUS, TNA, TAO, YNT, WEH, CGO, WUH, CSX, DYG, CAN, SZX, SWA, HAK, SYX, CKG, KWE, XIA, TYN, HRB, ΚΗΝ, NNG, KWL, BHY, CTU, TFU, KMG, LJG" },
        { type: "line", id: "p2-18-3", text: "2STOP: 중국의 도시 2군데 경유 하는 경우 (예시) ICN-TAO-PVG-CGK * MU5022(ICN - (ICN-TAO XIY) Multi Stop 항공편은 2STOP * 2STOP LIST 작성" },
        { type: "line", id: "p2-18-4", text: "TWOV는 국적마다 다르게 적용될 수 있어 TIM Reading 필수! 필수 조건 : 여권 최소 3개월 이상 남아 있어야 가능함 TWOV 승객 시스템 상에 이원구간 없는 경우 MSG 기재 연결수단 - FLT / TRAIN / BOAT ►PU1,MSG ** TWOV PAX X 연결수단 X 편명 X 날짜/시간 X 출발지-목적지 X Final Docu CHK OK **" },
        { type: "line", id: "p2-18-5", text: "TCI: Through Check-In 국제선, 국내선 수속 전 PSM 연락처입력" },
        { type: "line", id: "p2-18-6", text: "연락처 입력 | ►PU#1,PSM13812341234 → 중국번호 ►PU#1,PSM8201012341234 → 중국국적 외 국가번호 입력" },
        { type: "line", id: "p2-18-7", text: "EXBG & 연락처 입력 | ►PU#1,PSMEXBGOPCMUGOLDMEMBER/13812341234" },
        { type: "line", id: "p2-18-8", text: "▶ TWOV PAX 조건 승객 주의사항(PAX RQ SHRT CHK불가함) 시리아, 파키스탄, 터키, 코소보, 이란, 쿠바, 팔레스타인, 아프가니스탄, 이라크 나이지리아, 이라크, 가나, 예멘, 감비아, 세네갈, 키르기스스탄, 카자흐스탄, 소말리아, 카메룬, 수단, 이집트, 콩고 국적 외 특이 국적 반드시 MU CTC 후 수속 진행 ※ 코소보 공화국(RKS) 등 중국이 독립국가로 인정하지 않는 나라는 반드시 비자가 필요함 ※ 긴급여권, 여행증명서, 여권이외의 서류 소지한 경우 MGR CTC!!" },
        { type: "line", id: "p2-18-9", text: "18" }
      ]
    },
    {
      page: 19,
      items: [
        { type: "line", id: "p2-19-1", text: "| 국제 국내 | GOV (국제선) | 익일 23:59 / 익일 03:00~23:59 OVERNIGHT부착 | | PVG | TCI 연결 가능 MU- | GOV:#1,DCN/PVG | MU/FM/DL/KL/AF MU-MU-KL/AF/DL | | PKX | 현지 도착시간 기준 24H 이내 (MU, FM, KN 동일) 익일 03시 (KN- 당일만 가능) | GOV:#1,DCN/PKX | MU-MU/KN | | TAO | MU2044-MU793 (DXB)만 연결 (그 외 국제연결 X) 익일 03시 | GOV:#1,DCN/TAO | 당일 | | | MU897(SIN) / MU877 (AKL) | HGH | MU869(SGN) / MU711(SYD) **MU711(AKL)** AV 확인 후 SYD-AKL X | GOV:#1,DCN/HGH | 멀티스탑인 경우 → HGH 숏첵 | | | 익일 03시 | NKG | 비자 필요 국적 | GOV:#1,DCN/NKG | 익일 3시 이후 환승 + 입국 시 숏첵 & APP FORM 작성 | | KMG | 익일 03시 | GOV:#1,DCN/KMG | YNT | 익일 03시 X | | 익일 03시 | XIY | I-D-I 연결가능 (목적지 확인) 당일 (MU5022 XIY 연결 X) IST/MXP/SIN/NRT/HKG/BUD/NGO SVO/DXB/HKT/HAN/TAS/PQC/VIE | GOV:#1,DCN/XIY | 1) 2) 3) | MU-MU-MU 국내-국내-국내(당일) → TCI 가능 (EX ICN-PVG-TAO-KMG) 국내-국내-국제(익일03시) → TCI 가능 (EX ICN-PKX-PVG-MEL) 국내선 T/S TAG 부착 중국 무비자 조건으로 XIY경유 승객 CTC국가: 타지키스탄, 파키스탄, 시리아, 튀르키예, 아프가니스탄 ** | PVG-561(SYD)-711(AKL): 탑승권 / 수하물 모두 TCI | | + 그 외 PVG-SYD행 편명 : BAG AKL / BP → SYD | | + SYD-AKL 타항공사 이용하는 경우 MGR CTC (단, AUS ETA 없을시) | **TCI 연결 규정**" },
        { type: "line", id: "p2-19-2", text: "19" }
      ]
    },
    {
      page: 20,
      items: [
        { type: "image", id: "p2-20-img1", src: "./assets/part2/p20_img1.png" },
        { type: "line", id: "p2-20-1", text: "↓ AV 화면 예시1 >AV IU5069 AV:MU5069/20FEB DEP TIME ARR TIME WEEK FLY GROUND TERM TYPE MEAL DISTANCE PVG 1700 CGK 2245 FRI 06:45 T1/3 33L D 4444 31 TOTAL JOURNEY TIME 06:45 PVGCGK JA CA DA QA I1 OS WA PA YA BA MA EA HA KA LA NA RA SS. VS TS GS ZS X5 MEMBER OF SKYTEAM" },
        { type: "line", id: "p2-20-2", text: "↓AV 화면 예시2 (BUS) >AV HU1049 AV:MU1049/20FEB 81 PVG 1635 WUB 1935 TOTAL JOURNEY TIME 03:00 PVGWUB MEMBER OF SKYTEAM WEEK FLY GROUND TERM TYPE MEAL DISTANCE FRI 03:00 / BUS 100" },
        { type: "line", id: "p2-20-3", text: "IATI 항공사 - DL/AF/KL/KN | 출항항공사 | MCT | | DL | 80 | 전구간 수속 → 최대 3구간 | | | 수하물 최종 목적지까지 위탁 PVG | AF KL | 120 | 국제선 환승 TAG 국제 익일3시 | PKX | KN | 90 | 국제 현지도착시간 기준 24H 이내 국내 : 익일3시" },
        { type: "line", id: "p2-20-4", text: "HOT TAG: 승객 검색 → ET CHK → 출발지 시간 확인" },
        { type: "line", id: "p2-20-5", text: "TAG 구간 | 환승유형 및 MCT PVG | I-I, I-D 80분 TAO | I-D, I-1 80분 PKX | 1-1 60분 / I-D 80분 KMG | I-1 120분 / I-D 85분 NKG | I-I, I-D 110분 HGH | 1-1 120분 YNT | -D 90분 I XIY | I-I, I-D 90분" },
        { type: "image", id: "p2-20-img2", src: "./assets/part2/p20_img2.png" },
        { type: "image", id: "p2-20-img3", src: "./assets/part2/p20_img3.png" },
        { type: "line", id: "p2-20-6", text: "中國東方航空 CHINA EASTERN 急转联运 INTEALINE BAGGAGE TIGHT CONNECTION" },
        { type: "line", id: "p2-20-7", text: "20" }
      ]
    },
    {
      page: 21,
      items: [
        { type: "image", id: "p2-21-img1", src: "./assets/part2/p21_img1.png" },
        { type: "line", id: "p2-21-1", text: "TCI 수속시 주의 사항 1) 긴급 여권 중국 입국 불가→ TCI인 경우 CTC 2) APIS Reading시 6개월 팝업창 주의 깊게 보기 Passport psr valid the month Type(1) mame(X) Birth Place(B) Nationality(Y) Number(D Issue Date(V) Redress NO(Z) (F5) 6. Seat Map (F6) PAX No <6M> HAN Name MEILING Gender(G) Male Ferr Date(B) 89 CN E55214811 Resident Country ID Type P (YY) (MM) (DD) Transit(N) Yes (YY) 02 (MM) 22] (DD) No Issue Country(Q) [CN Primary Passport Holder(日) Known Traveler NO Yes No Expiry Time(E) 25 (YY) 07 (MM) 09 (DD) Passport(P) Yes" },
        { type: "line", id: "p2-21-2", text: "3) PVG 푸동 → Short Check-In 한 경우 탑승권 서명받기 ► BP Reprint ▶승객에게 서명받기 (중국인 → 중국어, 외국인 → 영어) * 탑승권 작성: 自愿放弃联程手续 ▶MU MGR 전달 * MSG CMT PU1,MSG PAX RQ SHORT CKIN N SIGN OK * 익일 or BUS 이동시 작성하지 않음 * OVERNIGHT Short Check-In 역시 서명 받아야 함" },
        { type: "line", id: "p2-21-3", text: "TCI 수속 CASE | TCI CHK-IN 가능 ICN - PVG -MU561(SYD)- | 환승시간 8시간 이내 경유 MU711(AKL) | 탑승권 3장 GOV:1,APP/SYD MU757(오클랜드-부에노스아이레스) | 오클랜드 환승시 NZeTA (뉴질랜드전자여행허가) 필요" },
        { type: "line", id: "p2-21-4", text: "21" }
      ]
    },
    {
      page: 22,
      items: [
        { type: "line", id: "p2-22-1", text: "| MU-MU 구간 수속 | BAG 최종 목적지 MU-MU-수속 불가한 항공사(SYD) 항공사 예시 : MU-MU-QF | ** EB 발생시 H/D 절차 SYD까지 BAG ADD 발권 안내 BAG 삭제 | 최종 목적지까지 BAG ADD | 모로코 국적 MU MGR CTC FM871(PVG-MRS-CMN) | 마르세유 T2 환승시 주의 : 국제선 환승시 프랑스 입국 후 후속 수속 진행 | 국내 연결가능 도시 제3국 여정 있는 경우 MU-MU-MU (국내) | : TCI 수속 가능 TAO/NKG / PVG / PKX / KMG | 예시) ICN-TAO-PVG-CSX 당일-당일-당일 국내선 환승 TAG 부착 | 예시) ICN-PKX-PVG-MEL MU-MU-MU(국제) | 당일-당일-익일3시 → 국내선 환승 TAG 부착 : 첫 구간 기준으로 환승택 부착(*EB는 국제적용) KMG/TAO 주의 국제-국제 TCI 불가 | KMG(곤명) 예시) ICN-KMG-DAC (TCI 가능) ICN-TAO-KMG-SIN (TCI 가능) 국내-국제 TCI 가능(당일) | ICN-TAO-SYD (TCI 불가능) TAO(청도) 예시) MU5022 (ICN-TAO-XIY) | ICN-TAO or ICN-XIY구간 확인 ICN-TAO-XIY 분리발권 TCI 가능→ BP 2장 / BAG XIY 탑승권 2장 발급 시 MU CTC | TWOV경우 : ICN-TAO, TAO-XIY | ICN-TAO-XIY-제3국 → 2STOP ICN-TAO-XIY-PVG-제3국 → 3STOP | 익일 국제선 환승시/Short CHK-IN : 입국 신고서 작성 무비자 입국신고서 : APPLICATION FORM 난징 (NKG) | 업무 절차 : AGENT 수속후 MGR CNTR INFO APPLICATION FORM작성 → MGR 직접사진촬영 → 승객에게 APP FORM 전달 우시 (WUX) | 도착 후 법무부에 신청서 작성 INFO 제 3국 TKT 소지 하얼빈 (HRB) | 무비자 입국신고서 작성 전달: APPLICATION FORM IN BOUND 예시) HND - ICN - PVG Display ►PD*,I" },
        { type: "line", id: "p2-22-2", text: "22" }
      ]
    },
    {
      page: 23,
      items: [
        { type: "line", id: "p2-23-1", text: ">PR1 ↓I/B 승객 화면 예시 PR: MU2034/26JAN26MICN, 1 1. OERNDRUP/NICKLASS+ PNR RL 52L MTZJY3 M TAO ADV-PU/NP ASR FF/AF 5169363451/C FBA/2PC ET TKNE/7816056765032/1 R52L PSI-//DOCS HK1/////02JAN00/M//OERNDRUP/NICKLAS/SVANEBERG //DOCS HK1/////02JANOO/M//OERNDRUP/NICKLAS SVANEBERG MR ASCB XXN98/AMERICAN EXPRESS MARINE CPH 4543682422 IATA 1720350CK2 //SEMN BOUND TO/FROM MORTEN MAERSK/DK FLAG CMP WW1ΑΡΜΜ PIL-** PAX OBD AF264 X ETA 11:12 X 1/22 1PC AF/136374 CTC-/CTC I/AF264/25JAN ΝΑΜ RES AUTO 26JAN1114 MOD ICN34739 AGT28036/26JAN1117/PSI L CDG" },
        { type: "image", id: "p2-23-img1", src: "./assets/part2/p23_img1.png" },
        { type: "line", id: "p2-23-2", text: "In Bound 묶여있는 승객 CNTR S/U시 수속절차 → 우선, 전 구간에서 부친 BAG있는지 인터뷰 가방을 찾아서 왔는지, 찾지 않고 왔는지 인터뷰 T/S CNTR CTC 032)744-2291 많은 CASE들이 있기 때문에 우선 T/S CNTR CTC BAG 찾아서 온 경우 | BAG 안 찾고 온 경우 ►PW1,1,XRES → I/B 삭제 ►PW1,1,XRES → I/B 삭제 ►F2 APIS Reading ►F2 APIS Reading ▶F3 수속 ▶F3 수속 ►F5 BAG ADD | ► F5 Manual TAG 심기 * Entry PU1,1/20,T/항공사/123456/목적지" },
        { type: "line", id: "p2-23-3", text: "23" }
      ]
    },
    {
      page: 24,
      items: [
        { type: "image", id: "p2-24-img1", src: "./assets/part2/p24_img1.png" },
        { type: "image", id: "p2-24-img2", src: "./assets/part2/p24_img2.png" },
        { type: "line", id: "p2-24-1", text: "Web/Mobile Check-in WEB Check-in 탑승권 MOBILE(APP) Check-in 탑승권 004 首尔仁川 12:40 成功 保存到本地 青岛胶东" },
        { type: "line", id: "p2-24-2", text: "[주의사항] MU/FM 항공기 출발시간 48시간 전 ~ 1시간 전 마감 모바일 및 프린트 된 종이로 출국장 진입 불가 : CNTR S/U 후 MU탑승권으로 출력 명령어 : PD*, WEB Web/Mobile 가능구간 : PVG, NKG, TAO, YNT, WEH, KMG, HRB, WUX APIS 재입력 및 VISA MSG / 환승시 PSM입력 (WEB승객만 PSM 추후 입력가능)" },
        { type: "line", id: "p2-24-3", text: "WEB Check-in system 화면예시 ↓ F10 검은창 화면 >FSN 27A PR: FUO09/2014NOGICM CMOZA 1. CAI/MINGLONG PATO DE FRONDO BN003 *27A W PVG WEB UPGS BAG1/5/0 OSR/31A FOR GOV/FCL/CHN FF/MU 620261986550/V/ 2 ET TKNE/7812417409639/1 ESTA/Z/CHN FBA/1PC IET SNR27A JISG-BP BY 23879 YJ A/EMDA-7814564014152/1-C CTC-LAPLANTTA//SINA-COM/CTC SHA MU-08JAN26-1921-MUB2M PSPT-EE3324986/CHN/23NOV88/ /H PAXLST :CAI/MINGLONG/ PAX INFO:CHN/DOB/881123/POB//GENDER/M PASSPORT:EE3324986/P/NAT/CHN//280920/CHN/H/A SHIN/EUNJ" },
        { type: "image", id: "p2-24-img3", src: "./assets/part2/p24_img3.png" },
        { type: "image", id: "p2-24-img4", src: "./assets/part2/p24_img4.png" },
        { type: "line", id: "p2-24-4", text: "↓ Function창 화면 E AC 004 21B DA3 PBGYS7 ET SPML FBA/20KG API AQQ/FCL/KOR WEB PSPT CKIN" },
        { type: "line", id: "p2-24-5", text: "24" }
      ]
    },
    {
      page: 25,
      items: [
        { type: "line", id: "p2-25-1", text: "Web check-in H/D" },
        { type: "image", id: "p2-25-img1", src: "./assets/part2/p25_img1.png" },
        { type: "line", id: "p2-25-2", text: "(F1) 2. Doc Check (F2) 3. Check-In (F3) 4. PAX (F4) 5. Bag (F5) Map (F6) CKI AC XBT(G) Onward Fit No. Fit Date Clas Dept Dest Seat URES TCI(I) SSR Code(R) Options PAX No. 1 Bag PAX Name DING/JAMESS Pieces/Weight(P) Dest(D) Seat Seat(S) Window[W] SNR(N) Back[A] Aisle [1] Right[R] Front[F] Left[L] Gender(E) M XBP(X) AQOR(Q) FQTV(E) ET Cancel Pax(ALT+1) OutBound(ALT+2) T+3) UPG/DNG(ALT+4) 5) Reprint(ALT+6) PAZ(ALT+8) Finish(ALT+ )" },
        { type: "line", id: "p2-25-3", text: "1. 단구간 ICN-YNT 여정 승객 : F1 편명 ASSIGN → F2 APIS → F3 Reprint (ALT+6) MSG * BP BY 28003 수속직원이름 * 2. 연결불가능 다구간 ICN-WEH-CAN 여정 승객 : ICN-WEH만 수속해온 CASE : F1 편명 ASSIGN F2 APIS F3 Reprint (ALT+6) → MSG * BP BY 28003 이름 * 2-1. 연결불가능 다구간 ICN-WEH-CAN 여정 승객 : 전체 수속해온 CASE : F3 Reprint (ALT+6) → 뒷구간 BP 폐기 → MSG * BP BY 28003 이름 X PAX NOT HLD 2ND BP * 3. 다구간 ICN-PVG-CGO 여정 승객 : 전체 수속해온 CASE : F1 편명 ASSIGN → F2 APIS → F3 Reprint (ALT+6) → MSG * BP BY 28003 수속직원이름 * 3-1. 다구간 ICN-PVG-CGO 여정 승객 : 전체 수속해왔지만, Short Check-in 원하는 CASE : F3 Reprint (ALT+6)→ 뒷구간 BP 폐기 → MSG * BP BY 28003 이름 X PAX NOT HLD 2ND BP X PAX RQ SHT CHK-IN N SIGN OK * 3-2. 다구간 ICN-PVG-CGO 여정 승객 : 앞구간만 수속했고, THU CHK-IN 원하는 CASE : F3 Reprint (ALT+6) → 뒷구간 수속 → MSG * BP BY 28003 이름 * 3-3. 다구간 ICN-PVG-CGO 여정 승객 : 뒷구간만 수속되어 있는 CASE : Ticket은 순서대로 사용해야 하기 때문에 승객에게 WEB CHK-IN 한 뒷구간 OFLD 요청 → 앞구간부터 수속 다시 진행 → WEB SIGN으로 수속한게 아니여서 BP MSG 안넣음" },
        { type: "line", id: "p2-25-4", text: "25" }
      ]
    },
    {
      page: 26,
      items: [
        { type: "image", id: "p2-26-img1", src: "./assets/part2/p26_img1.png" },
        { type: "image", id: "p2-26-img2", src: "./assets/part2/p26_img2.png" },
        { type: "line", id: "p2-26-1", text: "Seamless Check-in : 동방항공/에어프랑스(AF) 네덜란드항공(KL) 공동운항편 전자탑승권 코드쉐어 (Code Share) 항공편을 이용하는 승객이 표면적으로는 하나의 항공사 시스템만을 통해 여정 전체의 체크인 절차를 처리할 수 있도록 구현된 시스템 WEB 체크인 탑승권 APP 탑승권 CHINA EASTERN SHANGHAN APLES 网上值机登机牌 电子登机牌 4 MU1552(KL0895 实际承运) 04月18日 自FROM 至TO 姓名 NAME(常旅客 FQTV) 序号 SERIAL NO. AMS PVG SHANGHAI/PVG PARIS CDG/CDG AMSTER... SHANGHAI 登机时间 登机口 座位号 舱位等级 登机口 BOARDING GATE 18 登机时间 BOARDING TIME 座位号 SEAT NO. 20:40 14:19 ZONE Economy 2 航班号 FLIGHT/日期 DATE/舱位 CLASS 会员号 MEMBER ID AF0111(MJ1501)/17Apr/YwWr 常旅客 FQTV Elite Plus Sky Priority ▲ 请到达机场后再次核对登机口信息 Please recheck the boarding gate information at the airport 乘机人 票号" },
        { type: "line", id: "p2-26-2", text: "26" }
      ]
    },
    {
      page: 27,
      items: [
        { type: "image", id: "p2-27-img1", src: "./assets/part2/p27_img1.png" },
        { type: "line", id: "p2-27-1", text: "■ GO-SHOW 경우 경우 NO REC: TKT상 OK로 확약되어 있으나 승객의 예약을 찾을 수 없거나 CNXL된 GO-SHOW : 승객이 사전 예약없이 남은 좌석을 기대하고 공항에 SHOW UP한 1) GO-SHOW : F1 → ALT+3 → E-Ticket 번호 입력 → 방향키로 Coupon번호 선택 1. PAX Select (F1) 2. Doc Check (F2) 3. Check-In (F3) 4. PAX Editing (F4) 5. Baggage (F5) 6. Seat Map (F6) Flight Number(E) CA102 Select Pax By Name(E) Seat No.(S) Flight Date 20140421 Departure HKG AgentAirline [CA Advanced Option(D) List By Pax List(T) ALL(A) ACC NACC Class(L) BN(B) Class(C) Foid Type(X) PSPT Number BAG/PNR/SB(B) BAG Numbe▾ Type(T) ET NO Agent Airline(D) CA ET List-All NO. ENAME 2 3 BERTIN/ARNAUD ET Info ETKD:TN/9994652027755 ISSUED BY: GALILEO EAR: NON-END PENALTY APPLY ID Number (N) 9994652027755 Index(1) 999-4652027755 Select PAX(S) ORG/DST: HKG/HKG Add URES PAX LIST(ALT+1) OutBound(ALT+2) ETKT(ALT+3) ORESTALT Selected List(ALT+5) InBound Fit(ALT+6) ET History(X) View Ticket(V) DATE Show All Records(A) LT NO DEPT DEST STATUS CA102 20140421 HKG PEK OPEN F CA183 20140421 PEK HND OPEN F CA0422 20140427 NRT PEK OPEN F Add URES Record(U) Route Print(P) ARL-I TOUR CODE: PASSENGER: BERTIN ARNAUDMR EXCH: CONJ TKT: 999-4652027755/56 FM: 1HKG CA 102 U 21APR 1245 OK UPR14HK 21APR4/21APR4 2PC OPEN FOR USE EVPHOC 10 X TO: 2PEK CA 183 U 21APR 1710 OK UPR14HK 21APR4/21APR4 2PC OPEN FOR USE T31 RL:ND3YLL /SVPHGC 10 TO: HND VOID VOID D VOID VOID VOID OTO: 4NRT CA 0422 S 27APR 0850 OK SHRXHK /05MAY4 2PC OPEN FOR USE T1T3 RL: ND3YLL /SVPHGC10 TO: PEK FC: HKG CA X/BJS Q4.25 CA TYO 86.97 CA X/BJS CA HKG 155.91 NUC247.13END ROE7.76074 XT 4001160SW468YR64YQ FARE TAX: OTAL: HKD 1920 FOP: 120ΗΚΤΟΙ 228CN 732XT HKD 3000 TKTN: 999-4652027755 2) NET GO-SHOW" },
        { type: "line", id: "p2-27-2", text: "27" }
      ]
    },
    {
      page: 28,
      items: [
        { type: "line", id: "p2-28-1", text: ": F1 ALT+4→ TYPE선택 → Blanks 입력 → Add URES RECORD 1. PAX Select (F1) 2. Doc Check (F2) 3. Check-In (F3) 4. PAX Editing (F4) 5. Baggage (F5) 6. Seat Map (F6) Date 20130808 Flight No.(E) HU498 Dest PEK Input(K) All passenger list [PAX TOTAL 18, show 18+1,Boarded0+0]Refresh time[15:33:34] NAME 1BA/YUXINMRS C ST BN/SB SN GRP J NA C3 1DING/JAME+ IAC 001 14G 1DING/SHUA+ U NA 456789 V 1GAO/ZHUY+ INA B2 1HU/RONGKAI U NA 1JIANG/WEI U NA 1LEI/TONG U NA 1LI/HANG I NA A2 1LI/WENY+ I NA A2 ORD PEK NVXL7P ORD PEK NZEYYC ORD PEK NZEYYC 10 11 UCYND+ F NA ORD PEK MI WWRE ITEM ET PSM FBA/2PC ASR NRS FF IO PSM AQOR FBA/2PC ET I PSM FBA/2PC ASR NR FF VIP PSM FBA/2PC PSPT FF PSM FBA/2PC ET FBA/2PC PSPT ASR NR ET PSM FBA/2PC ASR NRS ET FF I PSM FBA/2PC PSP ET PSM FBA/2PC PSPT AS IPSM FRA/2PC PSPT ASR+ URES Tybe Fill URES passenger info URES (U) Flight No.(F) HU498 Notice Add senser Name NREC(N) Flight Date(D) 20130808 Dest PEK Cis Seat BES passenger one first can specify seat.info/Alt+1) FFNo INF Name Batch(P) 1 Gender Add URES Record(A) View Seatmap(S) REGISTER ST MODE OP HOST Cancel(ESC) Code Sharing Flight KA1102,CX6102 FLINO. DATE BD ETID LIA LATOUT ITPE CA102 20140421 1205 1245 1600 C16Y118 ???? 321/322F Selected Passenger List Total 1 Passenger(s) Dest PEK) NAME CST BN/SB SN 190 GRP BERTIN/ARNAUDMR U DL PNR NDJYLL BAG ITEM ET O PSM FBA/2PC PSPT ASR" },
        { type: "image", id: "p2-28-img1", src: "./assets/part2/p28_img1.png" },
        { type: "image", id: "p2-28-img2", src: "./assets/part2/p28_img2.png" },
        { type: "line", id: "p2-28-2", text: "Retrieve ET ID Type(T) ET NO Agent Airline(D) CA ET List-All NO. ET NAME ID Number(N) 9994652027755 Index(1) ET History(X) View Ticket(V) Show All Records(A) PAX Select(ALT+1) Refresh(ALT+2) ETKT(ALT+3) URES(ALT+4) Selected List(ALT+5) Reset PD(ALT+6) FOID 1 1 BERTIN/ARNAUD 2 3 ET FLT NO. 999-4652027755 CA102 DATE 20140421 DEPT DEST STATUS 20140421 HKG PEK OPEN F CA183 20140421 PEK HND OPEN F CA0422 20140427 NRT PEK OPEN F ET Info Select PAX(S) Coupon(C) 1 ET Link(E) Add URES Record(U) Route Print(P) ccept Pax(ALT+1) DutBound(ALT+2) ETKT(ALT+3) PG/DNG(ALT+4) Seat Map(ALT+5) print( LT+B) ETKD:TN/9994652027755 ISSUED BY: GALILEO ORG/DST: HKG/HKG ARL-I E/R: NON-END/PENALTY APPLY TOUR CODE: PASSENGER: BERTIN/ARNAUDMR EXCH: Other CONI TET: 999-4652027755/56 Gender(E) M FQTV(E) ΧΒΡ(Χ) AQOR(Q) 9994652027755/1 ET TAX: TOTAL: HKD 732XT 3000 TKTN: 999-4652027755 PAZ(ALT+8) Finish(ALT+0) 17:03" },
        { type: "line", id: "p2-28-3", text: "28" }
      ]
    },
    {
      page: 29,
      items: [
        { type: "line", id: "p2-29-1", text: "3) GO-SHOW (Entry VER) : GSH 늘리는 Entry GSY1 (일반석) // GSW1 (슈퍼이코노미) // GSJ1 (비즈니스) ▶ETKD:TN/ 티켓번호 편명/날짜/구간 상태 OPEN FOR USE 확인 ►PAMU550V#1성/이름, URES, ET1→ Ticket Class대로 심기 ►APIS Reading 3-1) GO-SHOW 받을때 FORMAT 뜨는 경우 ▶PAMU편명클래스목적지#1성/이름, URES ►APIS Reading ►PA1 ►PW-1→ ET ASSO 안되어 있기 때문에 OFLD ►ETKD:TN/ 티켓번호 → Ticket DISPLAY ►PA1,URES, ET1 → ET ASSO 4) MU5022 GO-SHOW 수속절차 : XIY GSH 늘리는 Entry GSYTAO1 ▶ETKD:TN/ 티켓번호 → 편명/날짜/구간 상태 OPEN FOR USE 확인 ►PAMU5022/./YTAO#1성/이름, URES, ET1 ►PAMU5022/./YXIY#1성/이름, URES, ET1 5) 이원구간 GO-SHOW 수속절차 ►SEMU587/./TPVGYYC → 이원구간 SEAT MAP 확인 ►Ticket DISPLAY ►PU1,OMU587/./TYYC,URES, ET2, 좌석지정 이원구간 EDT PU1, OMU257YJFK, URES * 이원구간 삭제 PW1,O,XRES" },
        { type: "line", id: "p2-29-2", text: "29" }
      ]
    },
    {
      page: 30,
      items: [
        { type: "line", id: "p2-30-1", text: "ID: STAFF 개념 (수속 전 MU MGR CTC → ID LIST 작성 AUTH 후 수속진행) 주의사항 * G CLS는 사전에 예약이 되어 있는 경우도 있으므로, 먼저 이름 조회 진행 * SY화면에서 SA로 표기되어 있음 * SBY로 떨어지는 경우 JC:1 구별방법 : 동방 IDX CLS (이코노미) - YID90X1 // O CLS (비즈니스) - JMUSTBX 타항공사 IDG CLS (이코노미) - TIDZL2R2" },
        { type: "line", id: "p2-30-2", text: "↓X CLS ID Ticket ETKD: 1 ISSUED BY: CHINA EASTERN AIRLINES E/R: NONECHGP21906A0K TOUR CODE: PASSENGER: JIANG/WEI EXCH: 0 FM:1ICN MU ORG/DST: SEL/SHA ARL-I 5052 X 28JAN 0855 O YID90X1 1 T1 RL: BG:2/20K BN:65 TO: PVG FC: H FARE: TAX: /29MAYO 2PC LIFT/BOARDED INVOL ENDO 29NOV19SEL MU SHA37-10NUC37-10END ROE1198-345180 XT 168-00BP CNY 200.00|FOP:CASH(CNY) EXEMPTYQIOI: ORG/DST: SEL/SHA ARL-I" },
        { type: "image", id: "p2-30-img1", src: "./assets/part2/p30_img1.png" },
        { type: "line", id: "p2-30-3", text: "↓O CLS ID Ticket ETKD:1 ISSUED BY: CITTAA E/R: NON-END 'STAND BY ONLY/STBX TOUR CODE: PASSENGER: ZHAO/YIXUAN EXCH: 781-2413036412 FM:1ICN MU CONT TUT 5042 0 28DEC 1255 OK JMUSTBX 1 T1 RL: BG:1/23K BN:282 /27DEC5 2PC LIFT/BOARDED INVOL ENDO TO: PVG" },
        { type: "image", id: "p2-30-img2", src: "./assets/part2/p30_img2.png" },
        { type: "line", id: "p2-30-4", text: "↓G CLS ID Ticket ETKD:PP/EC6233225 ISSUED BY: CHINA EASTERN AIRLINES E/R: NONECHGSS1157022 TOUR CODE: PASSENGER TANG/JIA RUI EXCH: O FM: 1NKG MU ORG/DST: NKG/NKG ARL-I CONJ TKT: 579 G 13AUG 0810 OK YIDZL2R2 / INVOL ENDO T21 RL:MJMFDE O TO:2ICN MU 580 G 18AUG 1215 RQ YIDZL2R2 1 TO RIMTMEDE BG:1/13K BN:30 2PC USED/FLOWN 2PC OPEN FOR USE" },
        { type: "image", id: "p2-30-img3", src: "./assets/part2/p30_img3.png" },
        { type: "line", id: "p2-30-5", text: "30" }
      ]
    },
    {
      page: 31,
      items: [
        { type: "line", id: "p2-31-1", text: "FUNCTION ID GO-SHOW 수속 : F1 ALT+3→ ET번호 입력 방향키로 Coupon번호 선택 Add URES ►E-Ticket ASSO한 후 F2 DOCU로 자동 전환됨 ►F10 PA1, IDSA Entry ID GO-SHOW 수속 : 여권번호 조회로 Ticket 번호 확인 가능 ▶ETKD:TN/ 티켓번호 편명/날짜/구간 상태 OPEN FOR USE 확인 ▶PAMU편명/./X#1성/이름, URES, ET1, IDSA ► PA1, IDSA" },
        { type: "line", id: "p2-31-2", text: "31" }
      ]
    },
    {
      page: 32,
      items: [
        { type: "line", id: "p2-32-1", text: "Z변경 (편명변경) : CNTR에서 FLT 550 손님예약을 다른 편명으로 변경 예시) MU550 → MU268 (LEVEL 82으로만 가능) Original Flight ►FT MU550 ►RN KIM/EU ►APIS Reading ►PA1,ZMU268YYNT MU268로 편명 변경됨 New Flight Assign ►FT MU268 ►RN KIM/EU ►APIS Reading → APIS정보 재전송 ▶필요시 좌석 변경 Ticket 문제시 OVERRIDE ►PA1,OVR/DATE → 날짜가 매치가 안될때 사용 ►PA1,OVR/ALL → E-Ticket CPN 앞구간 미사용으로 수속 안될 경우 PAPER Ticket (FIM 수속): ET 없이 수속 ►PAMU550/./Y#1KIM/EUNJINMS, URES → FIM Y CLASS (할인 없는 Ticket)" },
        { type: "line", id: "p2-32-2", text: "32" }
      ]
    },
    {
      page: 33,
      items: [
        { type: "image", id: "p2-33-img1", src: "./assets/part2/p33_img1.png" },
        { type: "image", id: "p2-33-img2", src: "./assets/part2/p33_img2.png" },
        { type: "line", id: "p2-33-1", text: "여러 CASE 수속 POS 미군 수속 절차 여권 & 미군 ID CARD HARNESS TONY ANDREWI JUL2023 We the People Of the United States, HARNE ARNESS. TONY ANDREWJAMES W LEAVE FORM 1. CONTROL HUMBER Park View B-301, 171-24 010-6617-1784 HUR ID DIVARTY 315-757-1904 TOS CHARGEABLE LEAVE RE UNTERED STAMPES OF AMERICA REQUEST EWJAMES.1266869084 SUPERVISOR APPROVING AUTHOR TONY UNITED SDF AMERICA SEE PAGE SI NON CHARGEABLE A MANDER CAVEDATE APPROVED NAME APPROVAL AUTHORITY NATURE TORATURE RETURN AUTHORITY SOMATURE SIGNATURE SIGNATURE of State USA on sm will travel to Jakarta P<USAHARNESS<<TONY<ANDREW<JAMES 6835890421USA8411176M3210042719107855<897322 1) 필요서류 : 여권, ID CARD, LEAVE FORM, Return Ticket 2) 승객 여권이랑 ID CARD 디테일 확인 3) LEAVE FORM 시작하는 날짜, 끝나는 날짜 확인 4) Retun Ticket 확인시 LEAVE FORM 기간안에 돌아오는지 확인 5) APIS Reading시 여권번호 → ID CARD 번호 만료일 → ID CARD 만료일 수기 입력 후 Clear * APP Clear시 여권정보입력 6) MSG에 여권정보 입력 ►PU1,MSG ARMY PAX X USA PP 여권번호 X 여권만료일 X LEAVE FORM OK * *** LEAVE FORM가 없을 시 1층 A입국장 근처에 미군부서 발급처 INFO" },
        { type: "line", id: "p2-33-2", text: "33" }
      ]
    },
    {
      page: 34,
      items: [
        { type: "line", id: "p2-34-1", text: "그룹 (2명이상) 승객 수속 : POOLING 할 경우 PD*, GRIR, NGRP, NAPI ▶PA1-2 수속한 경우 ►PU1-2,0 → 2번째 구간도 함께 수속해야 함 (SYSTEM은 GRP으로 되어 있는 승객의 경우 첫 구간을 수속하는 방식으로 승객의 POOLING을 인지하게 되어 이원구간도 같은 방식으로 수속을 해야 수속이 됨 처음 구간을 POOLING으로 수속한 경우, 다음 구간도 POOLING으로 수속 MSG 뜸) 1개의 PNR에 2명의 손님이 물려있는 경우 ►PD: HU5042/07APR17 ICN, 1 TAN/PE 330/332C GTD/121 POS/GATE BDT1225 SD1255 ED1255 SA1400 FT0205 CAT/000/000 DHC 1Y(KR) 1. 2TAN/PEIT+ B PVG NYSSØR FBA/2PC O PSH MSG **** DUE TO PVGAPO ATC PLZ RE-CHK FIDS AT GATE **** TAN/PEIF+ ↑ 위에 같은 상태일 경우 ▶PA#1P1 → 분리한 후 수속 진행 ►GOV:#P1,DCN/PVG ADV-PU/NP PCTC ET CTC B PVG NYSSOR O ADV-PU/NP ET" },
        { type: "image", id: "p2-34-img1", src: "./assets/part2/p34_img1.png" },
        { type: "line", id: "p2-34-2", text: "34" }
      ]
    },
{
      page: 35,
      items: [
        { type: "line", id: "p2-35-1", text: "BAG: 무료수하물 Free Baggage Allowance | FBA | 기내수하물 | 라운지 | TAG" },
        { type: "line", id: "p2-35-2", text: "First Class (F/CLS) | 3PC * 32KG | 2PC * 10KG | | First PR + PR" },
        { type: "line", id: "p2-35-3", text: "Business Plus Class (U/CLS) | 2PC * 32KG | 2PC * 8KG | 본인 | PR" },
        { type: "line", id: "p2-35-4", text: "Business Class (C/CLS) | 2PC * 32KG | 2PC * 8KG | | PR" },
        { type: "line", id: "p2-35-5", text: "Super economy Class (W/CLS) / Economy Class (Y/CLS) | 2PC * 23KG FBA 확인 | 1PC * 8KG | X | PR X" },
        { type: "line", id: "p2-35-6", text: "INF | 1PC * 10KG | | 위탁수하물 1PC 외 유모차 가능" },
        { type: "line", id: "p2-35-7", text: "* 비즈니스 FBA 1PC 또는 이코노미 OPC or 3PC 있는 경우도 있음" },
        { type: "line", id: "p2-35-8", text: "* 이코노미 WT CONCEPT Ticket도 있음 → MU CTC" },
        { type: "line", id: "p2-35-9", text: "* INF 수하물 규정은 10kg이지만, 23kg까지 Waiver 가능→ PSM처리" },
        { type: "line", id: "p2-35-10", text: "* 기내수하물 SIZE: 20cm X 40cm X 55cm" },
        { type: "line", id: "p2-35-11", text: "리튬 배터리 규정 1) 휴대폰, 카메라, 노트북, Mobile power, 전자담배의 리튬배터리는 반드시 휴대 2) 단락 방지 조치 : 지퍼백, 배터리 단자 부분에 절연테이프 부착 3) 일회용 전자담배 15개 미만 (단, 보조배터리 있는 경우 상이하므로 MGR CTC) 4) 무선고데기 규정 일체형 - 기내, 위탁수하물 모두 불가(단, 비행기 모드 되는 경우 기내 휴대만 허용)탈착형 - 본체만 위탁수하물 가능 / 배터리는 단락방지 조치 후 기내 휴대만 허용 5) 제한용량 100Wh 이하 | 1-5개 가능 (6-20개 소지시 MGR CTC) 100Wh 초과 160Wh 이하 | 사용하지 않은 완제품 2개 MU 승인필요 (수속 후 CTC) APPROVAL LETTER 작성 160Wh 초과 | 운송불가 예시) 8000mAh 21V 배터리 소지 8000X21 1000 = 168Wh로 | 운송불가" },
        { type: "line", id: "p2-35-12", text: "35" }
      ]
    },
    {
      page: 36,
      items: [
        { type: "image", id: "p2-36-img1", src: "./assets/part2/p36_img1.png" },
        { type: "image", id: "p2-36-img2", src: "./assets/part2/p36_img2.png" },
        { type: "image", id: "p2-36-img3", src: "./assets/part2/p36_img3.png" },
        { type: "image", id: "p2-36-img4", src: "./assets/part2/p36_img4.png" },
        { type: "image", id: "p2-36-img5", src: "./assets/part2/p36_img5.png" },
        { type: "image", id: "p2-36-img6", src: "./assets/part2/p36_img6.png" },
        { type: "image", id: "p2-36-img7", src: "./assets/part2/p36_img7.png" },
        { type: "image", id: "p2-36-img8", src: "./assets/part2/p36_img8.png" },
        { type: "image", id: "p2-36-img9", src: "./assets/part2/p36_img9.png" },
        { type: "image", id: "p2-36-img10", src: "./assets/part2/p36_img10.png" },
        { type: "image", id: "p2-36-img11", src: "./assets/part2/p36_img11.png" },
        { type: "image", id: "p2-36-img12", src: "./assets/part2/p36_img12.png" },
        { type: "line", id: "p2-36-1", text: "동방만리행 (Eastern Miles) 멤버등급 Platinum - ELITE PLUS (Glory, Medallion, Permanent) Gold - ELITE PLUS (Exclusive, Permanent) Silver - ELITE (Exclusive, Permanent) 中國東方航空 東京 终身白金卡 Glory Platinum 6030 8370 4499 复制 wDong Xiaohang 尊享金 Exclusive Gold 成就白金 Medallion Platinum 6030 8370 4499 复制 Dong Xiaohang VALID THRU 2025/12/04 恒久白金 Permanent Platinum 6030 8370 4499 复制 MDong Xiaohang VAID THRU 2025/12/04 <中国東方航空 白金卡 6030 8370 4499 复制 MDong Xiaohang VALID THRU 2025/12/04 CHINA EASTERN Base 6030 8370 4499 复制 Mr. Dong Xiaohang VAUD THRU 2025/12/04 GOLD (2026.06.01부 개편) Silver - ELITE (Exclusive, Permanent) 尊享 Exclusive Siver 6030 8370 4499 6030 8370 4499 制 PLATINUM Dong Xiaohang VAUD THRU 2025/12/04 Dong Xiaohu THRU 2025/12/04 PLATINUM 恒久金 Permanent Gold 恒久银 Permanent Silver 6030 8370 4499 复制 Dong Xiaohang VAID THRU 2025/12/04 6030 8370 4499 制 Mr. Dong Xiaohang VALID THRU 2025/12/04 BUTE PLUS GOLD 银卡 6030 8370 4499 Dòng XiaohangVIUD THRU 2025/12/04 6030 8370 4499 复制 w. Dong Xiaohang VALD THRU 2025/12/04 Junior 东方小飞人 Flying Explorer DUTC SEVER ELITE SILVER" },
        { type: "line", id: "p2-36-2", text: "36" }
      ]
    },
    {
      page: 37,
      items: [
        { type: "image", id: "p2-37-img1", src: "./assets/part2/p37_img1.png" },
        { type: "image", id: "p2-37-img2", src: "./assets/part2/p37_img2.png" },
        { type: "image", id: "p2-37-img3", src: "./assets/part2/p37_img3.png" },
        { type: "image", id: "p2-37-img4", src: "./assets/part2/p37_img4.png" },
        { type: "image", id: "p2-37-img5", src: "./assets/part2/p37_img5.png" },
        { type: "image", id: "p2-37-img6", src: "./assets/part2/p37_img6.png" },
        { type: "image", id: "p2-37-img7", src: "./assets/part2/p37_img7.png" },
        { type: "image", id: "p2-37-img8", src: "./assets/part2/p37_img8.png" },
        { type: "image", id: "p2-37-img9", src: "./assets/part2/p37_img9.png" },
        { type: "image", id: "p2-37-img10", src: "./assets/part2/p37_img10.png" },
        { type: "line", id: "p2-37-1", text: "FQTV 및 Sky Team 혜택 회원 | 등급 | 추가 FBA 1PC | 동방항공 라운지 | 대한항공 라운지 | 우선수속 및 탑승 | TAG | PLATINUM(V) | | | 본인+1 GUEST | | First PR + PR | | | 본인+1 | | | 동방만리행 | GOLD(G) | 32KG | GUEST (F/C CLS시) | 본인+1 | GUEST | PR | | | (Y CLS시 본인만) | | | SILVER(S) ELITE PLUS(*2) | CLASS FBA에 따름 BUSINESS:32KG | 본인 본인+1 | GUEST | 본인 | PR PR | 스카이팀 | ELITE(*1) | ECONOMY:23KG | | | 본인 | 180STOCK ->PR" },
        { type: "line", id: "p2-37-2", text: "SYSTEM상 MU MEMBER 표시 ** MU PLATINUM ** ↓ FUNCTION 화면: [V]표시 및 ITEM [FF] 확인 가능 Selected PAX (CTRL+F1) Terminal (CTRL+F2) Seat Map (CTRL+F3) FLTNO. DATE BD ETD ETA LAYOUT GATE TYPE REGISTER ST MODE MU5034 20250505 1550 1620 1730 J31W32Y2 124 330/33LJ B1066 OP HOST Code Sharing Flight FM3072,KE5885 (IN VO1Y CH1Y)+CRML13 LD 2115 Selected Passenger List(Total 1 Passenger(s) Dest PVG) NAME CST BN/SB SN GRP PNR BAG ITEM BU/CHAO L AC 145 33F MB3 NVMJQG 1/23 ET FF PSPT CKIN 1 V" },
        { type: "image", id: "p2-37-img11", src: "./assets/part2/p37_img11.png" },
        { type: "line", id: "p2-37-3", text: "↓ DCS 화면 : 마일리지 번호 뒤 [V] 및 [*2] 표시되어 확인 가능 PR: MU5034/05MAY25LICN, 1 1. BU/CHAO PNR RL NVMJQG MB3 BN145 33F CRS RL KTL2G9 L PVG M1/0 BAG1/23/0 OSR SNR33F AOO/FCI/KOR COV/RCL/CUN ESTA/Z/CHN FF/MU 610404940332/V/*2 FBA/1PC CTC-13601852404-SYSTEM/CTC 021-51069999/CTC SHA/SHA/T 021-34064880/SHANGHAI HUACHENG IKNE/7816404546188/2 95010/CTC SHA717-25JAN25-1313-T SOUTHWEST COMPAN/CTC T" },
        { type: "image", id: "p2-37-img12", src: "./assets/part2/p37_img12.png" },
        { type: "line", id: "p2-37-4", text: "37" }
      ]
    },
    {
      page: 38,
      items: [
        { type: "line", id: "p2-38-1", text: "** MU GOLD ** ↓ FUNCTION 화면: [G]표시 및 ITEM [FF] 확인 가능 (IN VO1Y CH1Y)+CRML13 LD 2115 FLTNO. DATE | BD | ETD | ETA | LAYOUT | GATE | TYPE | REGISTER ST MODE Code Sharing Flight MU5034 20250505 | 1550 | 1620 | 1730 | J31W32Y2 | 124 | 330/33LJ | OP HOST B1066 | FM3072,KE5885 Selected Passenger List(Total 1 Passenger(s) Dest PVG) NAME | C | ST | BN/SB | SN | GRP | PNR | BAG | ITEM GHE/DAN | L | AC | 087 | 35L | | PXTMDW | | ET FF MSG PSPT CKIN" },
        { type: "image", id: "p2-38-img1", src: "./assets/part2/p38_img1.png" },
        { type: "line", id: "p2-38-2", text: "↓ DCS 화면 : 마일리지 번호 뒤 [G] 및 [*2] 표시되어 확인 가능 >PR1 PR: MU5034/05MAY25LICN, 1 1. HE/DAN PNR RL PXTMDW BN087 35L MSG-BP BY 24081 YH CTC-SHA MU-22FEB25-0901-MUB2M DSDT FM7070501" },
        { type: "image", id: "p2-38-img2", src: "./assets/part2/p38_img2.png" },
        { type: "line", id: "p2-38-3", text: "** MU SILVER ** L PVG WEB R35L AQQ/FCL/KOR GOV/FCL/CHN ESTA/Z/CHN FF/MU 643024816944/G/ 2 FBA/1PC ET TKNE/7812413767537/3 ↓ FUNCTION 화면: [S]표시 및 ITEM [FF] 확인 가능 ↓ DCS 화면 : 마일리지 번호 뒤 [S] 및 [*1] 표시되어 확인 가능 Selected | PAX (CTRL | +F1) | Terminal (CTRL+F2) | Seat Map (CTRL+F3) FLTNO. | DATE | BD | ETD | ETA LAYOUT | GATE TYPE REGISTER ST MODE Code Sharing Fli MU5034 | 20250505 | 1550 | 1620 | 1730 | J31W32Y2 124 330/33LJ B1066 OP HOST FM3072,KE5885 (IN VO1Y CH1Y)+CRML13 LD 2115 Selected Passenger List(Total 1 Passenger(s) Dest PVG) | NAME | C ST | BN/SB SN | | | GRP | PNR | BAG | ITEM | S | CAI/YUEFENG | KAC | 026 | | 32C | BB2 | MCQB7N | 1/18 | ETIFF | MSG ASVC PSPT CKIN" },
        { type: "image", id: "p2-38-img3", src: "./assets/part2/p38_img3.png" },
        { type: "line", id: "p2-38-4", text: "PR: M05034/05MAY25KICN, 1 1. CAI/YUEFENG MSG-BP BY 28004 BE* PNR RL MCQB7N CRS RL KWCROD BB2 BN026 32C K PVG WEB ASR BAG1/18/0 OSR AQQ/FCL/KOR GOV/FCL/CHN ESTA/Z/CHN FF/MU 660230325701/S/*1 FBA/1PC ΕΙ ΙΚΝΕ/7816408248195/3 R32C ASVC-A/0B5/SEAT/A 32C CNY150-0 A/EMDA-7814563122370/1-C" },
        { type: "image", id: "p2-38-img4", src: "./assets/part2/p38_img4.png" },
        { type: "line", id: "p2-38-5", text: "38" }
      ]
    },
    {
      page: 39,
      items: [
        { type: "line", id: "p2-39-1", text: "Sky Team 항공사 * 유효한 Sky Team 카드 및 모바일 카드에 표시된 유효기간 내에 맞춰 서비스 제공 * 카드 or 모바일 등급과 DCS 시스템에 표시된 등급이 일치하지 않는 경우 → 둘중 더 높은 등급에 맞추어 서비스 제공 * 카드 or 모바일로 확인 불가시 DCS 시스템에 표출되는 등급과 동일하게 서비스 제공 항공사 | 항공사 코드 | 항공사 | 항공사 코드 중국동방항공&상해항공 | MU & FM | KLM | KL 대한항공 아에로멕시코 델타 항공 에어 프랑스 베트남 항공 사우디아 항공 아르헨티나 항공 | KE AM DL AF VN SV AR | 에어 에우로파 케냐 항공 항공 항공 항공 항공 스칸디나비아항공 타롬 중화 중동 샤먼 | UX KQ RO CI ME MF SK 가루다 인도네시아 항공 | GA | 러시아 항공 | SU 버진 애틀랜틱 항공 | VS | | 기타 제휴 항공사 QF (콴타스 항공), EY(에티하드 항공), JL(일본 항공) 적립만 가능" },
        { type: "line", id: "p2-39-2", text: "39" }
      ]
    },
    {
      page: 40,
      items: [
        { type: "line", id: "p2-40-1", text: "PSM: 추가 FBA혜택에 맞춰 BAG ADD한 경우 입력 주의사항 : 입력 시 띄어쓰기 없으며, 오타주의. MU PLATINUM / GOLD / SILVER ►PU1,PSMEXBGOPCMUPLATINUMMEMBER ►PU1, PSMEXBGOPCMUGOLDMEMBER ►PU1, PSMEXBGOPCMUSILVERMEMBER Sky Team ELITE PLUS / ELITE ►PU1, PSMEXBGOPCELITEPLUS ►PU1, PSMEXBGOPCELITE 마일리지는 MU / 혜택은 Sky Team ►PU1, PSMEXBGOPCELITEPLUSDL1234567890 INF 동반승객 | 유모차 | ►PU1, PSMEXBGOPCBBSTRL ►PU1,PSMEXBGOPCSPRTBBSTRL INF BAG 10kg초과 | ►PU1,PSMEXBGOPCHUANCHONGQI INF BAG 10kg초과 & 유모차 | PU1, PSMEXBGOPCHUANCHONGQIBBSTRL 동행이 있는 경우 | ►PU1, PSMEXBGOPCTONGXINGPNR MU DUTY AUTH PAX | ►PU1, PSMEXBGOPCAUTHBYICNAPOMGR OWN WCHR | ►PU1, PSMEXBGOPCOWNWCHR TAO/YNT GOLF 프로모션 (2026동계26.10.25~27.03.27) | ►PU1, PSMEXBG0PCTSXL2026-5892 기내 수하물 무료 위탁 10kg 미만 캐리어 | ►PU1, PSMEXBGOPCKECANGYICHU" },
        { type: "line", id: "p2-40-2", text: "40" }
      ]
    },
    {
      page: 41,
      items: [
        { type: "line", id: "p2-41-1", text: "★ ICN - WEH 노선 골프백 무료 추가 위탁 프로모션 변경지침 기존 프로모션에 적용되었던 인천-위해 노선은 2026년 11/13발권분부터 적용대상에서 제외됨. 업무처리 절차 1. ETKD:1,H Ticket issued date 확인 ETKD: 1, H T PROCESSING IN PROGRESS ETKD:1, H TKTN:7813926107721 NAME: HWANG/SANG HEE MS IATA OFFC: 17334144 ISSUED: 310CT26 RVAL: 00 21 11NOV/1254/95000 CAIN 1 MU2018/13NOV26/V/ICNWEH 310CT/1741/17334144 TRMK JONGRO3GIL 17 CTRIP KOREA CO. LTD" },
        { type: "image", id: "p2-41-img1", src: "./assets/part2/p41_img1.png" },
        { type: "line", id: "p2-41-2", text: "2. 적용가능한 경우 PSM, MSG 코멘트 모두 처리할 것 PU1, PSMEXBG0PCTSXL2026-5892 PU1, MSG TKT ISSUED 31OCT2026 1. HWANG/SANGHEEMS 02 BN006 44A MSG-KOR PP X TKT ISSUED 310CT26 PSI-EXBGOPCTSXL2026-5892 ASR OSR AQQ/FCL/KOR GOV/FCL/CHN ESTA/Z/CHN FBA/1PC ET TKNE/7813926107721/1 R44A GOFA7048//DAUM-ND1/CIC MUC 1A-310CT26-1735-T SEL/86-1502-1941- CTRIP KOREA CO- LTD PSPT-M676X6367/KR/210CT70/F/H PAXLST :HWANG/SANGHEE/" },
        { type: "image", id: "p2-41-img2", src: "./assets/part2/p41_img2.png" },
        { type: "line", id: "p2-41-3", text: "41" }
      ]
    },
    {
      page: 42,
      items: [
        { type: "line", id: "p2-42-1", text: "크기초과 | 158cm이상 203cm 이하 : 1000CNY/PC 203cm초과 : 2000CNY/PC 1PC 추가 : 1000CNY 한-중 PC초과 | 2번째 초과수하물부터 : 2000CNY 1PC 추가: 1200CNY 한-중-제3국 | 2번째 초과수하물부터 : 2000CNY 무게초과 | 23kg초과 32kg이하 : 1000CNY/PC→ 1PC 32kg 초과 불가능!" },
        { type: "line", id: "p2-42-2", text: "EB 요금 (계산 단위는 CNY이나 중국위안 현금으로 결재 불가함) 결재가능 수단: KRW현금, 카드, WeChat Pay, Alipay, Apple Pay 예시) 일반승객 가방3개 부치는 경우 - FBA 1PC인 CASE 첫 번째 추가 가방 : 1000CNY, 두 번째 추가 가방 : 2000CNY = 3000CNY 예시) 일반승객 가방4개 부치는 경우 - FBA 1PC인 CASE 첫 번째 가방 : 1000CNY, 두 번째 가방 : 2000CNY, 세 번째 가방 : 2000CNY = 5000CNY 순서) EXPC입력 → BAG ADD → 발권 CNTR INFO (실제 무게와 크기로 입력)" },
        { type: "line", id: "p2-42-3", text: "1PC 초과 | ►PU1,EXPC2/23KG-158LCM/13KG-158LCM 1PC 길이초과 (203cm이하) | PU1, EXPC2/23KG-158LCM/20KG-202LCM 1PC 무게초과 (32kg이하) | ►PU1,EXPC1/30KG-158LCM V-UP | ►PU1,UPG(U,O,W)V, SNR자리, ASVC/PDUG,QZ SEAT 구매 | ►PA1,SNR31A,ASVC/SEAT EMD 취소 | ►PW1,EXPC EMD 확인 | ►EMKD:TN/ EMD 번호" },
        { type: "line", id: "p2-42-4", text: "• EXPC항목 최대 12개까지 입력 가능 (5개 이상-> SHOW ETERM 창 클릭 후 입력) 줄 바꿈 할 경우 다음 라인에 입력하기 전 (하이픈)넣고 이어서 입력하기. eTerm 3-144.243.182.198-[SESSION 1 (RID=43, SID=51,DID=70)/5042] File Edit Network View Settings Tools Window Help Device Test TS X51234567897 PU1, EXPC 2/23KG-158LCM/23KG-158LCM/23KG-158LCM/23KG-158LCM/23KG-158LCH/23KG-158 -CM/23K-158LCM/23KG-158LCM/23KG-158LCM/23KG-158LCH/23KG-158LCH/23KG-158LCH" },
        { type: "image", id: "p2-42-img1", src: "./assets/part2/p42_img1.png" },
        { type: "line", id: "p2-42-5", text: "42" }
      ]
    },
    {
      page: 43,
      items: [
        { type: "image", id: "p2-43-img1", src: "./assets/part2/p43_img1.png" },
        { type: "line", id: "p2-43-1", text: "EB 징수방법 (작은 탑승권에 요금지불 사유만 작성하기) BOARDING PASS IPC 초과 (사유) 요금 지불 순서 1) 모든 BAG ADD 후 EMD 입력 (BAG TAG 부착 안함) 2) BP Reprint 후 작은 탑승권에 내용 기재 航班 MU268 *작은 탑승권 기재 사항 FLIGHT 日期 27MAR 1PC 초과, OVER WT, V-UP, SEAT 구매 등 DATE 姓名 NAME SINGYUMR TO YNT SERIAL NO.003 座位 41L XXXXXX SEAT 3) 승객 발권카운터 안내 (여권, 탑승권 HLD 안함) ETKT 7811618799425/14) 승객 가방 전부 빼서 결제 후 비즈니스 라인업 INFO" },
        { type: "line", id: "p2-43-2", text: "특수수하물 규정 및 H/D 방법 : 승객이 일반&특수수하물 동시에 휴대한 경우 비용계산은 각 EB중 낮은 비용으로 징수 : 특수수하물 위탁 시 크기(길이)초과 기준은 제일 긴 한변의 길이 무게는 최대 32kg (미주 45kg이하) **동/상항 특수 수하물 초과 수하물 요금 징수 규정(2026년 1월 버전/개수제)** 특수수하물 종류 | 무료수하물 내 포함여부 | 초과종류 | 最长边尺寸 | 미주 | 한국 일본 유럽 대양주 | 기타 국가 자전거 골프 낚시 볼링 아이스하키 스쿠버 양궁 사격 악기 스키/수상스키 | 최대 1개까지만 무료 수하물 허용량에 포함 규격 초과일 경우, 본 규정에 따라 규격 초과 수하물 요금 지불 | PC만 초과 | 길이 203cm 이하 | 1000 | 2000 | 1000 크기만 초과 | 길이 203cm 초과 시, 단 반드시 운송인의 허가 필요 | 1000 | 1000 | 1000 PC와 크기 초과 | 길이 203cm 초과 시, 단 반드시 운송인의 허가 필요 | 2000 | 3000 | 2000 패러글라이딩 서핑보드 투창 장대높이뛰기 | 불가 | 길이 203cm 이하 | 1000 | 2000 | 1000 | 길이 203cm 초과 시, 단 반드시 운송인의 허가 필요 | 3500 | 4000 | 3000 윈드서핑 카약 | 불가 | 크기/규격의 정도 구분없이 반드시 운송인의 허가 필요 | 4500 | 6000 | 4000" },
        { type: "image", id: "p2-43-img2", src: "./assets/part2/p43_img2.png" },
        { type: "line", id: "p2-43-3", text: "43" }
      ]
    },
    {
      page: 44,
      items: [
        { type: "line", id: "p2-44-1", text: "구매좌석 31A,J: 선착순 1명 (BSCT 사전지정, PLAT 일행) 31B,J,K,L: PLAT 무료 GOLD, SILVER, 타항공사 : PAY! (단, GOLD 일행 원할시 CTC) 시스템상 $ 표시 좌석 : 구매가능 (31W $ & 비상구 $) 구매 Entry PA1, SNR31A,ASVC/SEAT 구매가격 MU PLATINUM | MU GOLD | MU SILVER | 일반(ECONOMY) 무료 | 180CNY | 240CNY | 300CNY 마일리지(FFP) 무료 | 3000 FFP | 3000 FFP | 3000 FFP 노선 | L/E | W/A | G/T 한국 중국 | 300CNY/3000 FFP | 150CNY/1500 FFP | 50CNY/500 FFP 2023年东上航各机型”优选座位”销售范围 机型 | L | E | W | A | G | | 备注 919 319 | 31BKL 31BKL | 39ABCJKL 40ABCJKL 37ABCJKL | 32-37 AL 32-35 AL | 32-37CJ 32-35CJ | 32-37BK 32-35BK | | 320 | 31BKL 31BKL | 38ABCJKL 39ABCJKL 39ABCJKL 40ABCJKL | 32-36AL 32-36AL | 32-36CJ 32-36CJ | 32-36BK 32-36BK | | 148,32C, 14K 141 321 | 31BKL | 32BCJK 33ABCKL 46ABCJKL | 34-38AL | 34-38CJ | 34-38BK | 39-40 ABCJKL | 323 | 31BKL | 34ABCJKL 47BCJK 48AL | 32AL 35-38AL | 32-33 35-38CJ | 32-33 35-38BK | 39-40 ABCJKL | 325 | 31BKL | 36ABCJKL 47BCJK 48AL | 32-33AL 37-38AL | 32-34 37-38CJ | 32-34 37-38BK | 39-40 ABCJKL | 737 | 31BKL | 39ABCJKL | 32-36AL | 32-36 CJ | 32-36BK | | 738 | 31BKL | 41ABCJKL | 32-36AL | 32-36 CJ | 32-36 BK | 37-38 ABCJKL | 73D | 31C 32KL | 42ABCJKL | 32A 33-36AL | 33-36CJ 32C | 328 33-36BK | 37-38 ABCJKL | 73E | 31BKL | 40ABCJKL 41ABCJKL 41ABCJKL 42ABCJKL | 32-36AL | 32-36 CJ | 32-36 BK | 37-38 ABCJKL | 73E1 73E2,BJ,737/12C 73H | 31BKL | 39ABCJKL 40ABCJKL | 32-36AL | 32-36 CJ | 32-36 BK | 37 ABCJKL | 73N | 31BKL | 39ABCJKL 40ABCJKL | 32-36AL | 32-36 CJ | 32-36 BK | 37 ABCJKL | 73A | 31BKL | 38ABCJKL | 32-36AL | 32-36 CJ | 32-36 BK | | 73B | 31BKL | 37ABCJKL 38ABCJKL | 32-35AL | 32-35 CJ | 32-35 BK | | 73G | 31BKL | 39ABCJKL | 32-35AL | 32-35 CJ | 32-35 BK | | 32L | 31BKL | 38ABCJKL 39ABCJKL | 32-36AL | 32-36CJ | 32-36BK | | 73L | 31BKL | 42ABCJKL | 32-37 AL | 32-37 CJ | 32-37BK | 38-39ABCJKL | 73M | 31BKL | 42ABCJKL | 32-37 AL | 32-37 CJ | 32-37BK | 38-39ABCJKL | 73V | 6B CJKL | 41ABCJKL 42ABCJKL | 7-8 31-36AL | 7 31-36CJ | 7-8 31-36BK | 37-38ABCJKL | 33L | 61FG | 61AL | 31L 32-39AL | 31-39CJ 31-36DH | 31-36FG | 37-39DFGH | 332 | 31CFGHJL 61FG | 61AL | 32-39AL | 32-39CJ 32-36DH | 32-36FG | 37-39DFGH | 33E 33H | 31H 32CDHJL 61FG 31CDGJLH 61FG 31H 32CDHJL 61FG | 61AL 61AL | 33-39 AL 32-39AL 33-39AL | 33-39CJ 33-36DH 32-39CJ 32-36DH 33-39CJ 33-36DH | 33-36FG 32-36FG 32-36FG | 37-39DFGH 37-39DFGH 37-39DFGH | 330/33FJ 330/33GJ 333 | 31CJL 34FGH 61GH | 61ACL | 32-39AL | 32-39CJ 35-39DH | 35-39FG | 40-42 ACDFGHJL | 773 | 31FGH 61FGH | 32BCJKL 61ABKL | 33-38.AL | 32DH 33-38CJDH | 32FG 33-388FGK | 39-40ABCD FGHJKL | 359 | 31BCFHJKL 62DH | 61BK 62AL | 32-37 AL | 32-37CDHJ | 32-37BFK | 38-39ABCDFHJKL | 789 | 31CDHJKL 61DH | 61ABKL | 32-38AL | 32-38CDHJ | 32-388FK | 39-40ABCDFHJKL 41DFH | ARJ | 31CJKL | 47AKL | 32-36AL | 33-36CJ | 32-36K | | " },
        { type: "image", id: "p2-44-img1", src: "./assets/part2/p44_img1.png" },
        { type: "line", id: "p2-44-2", text: "44" }
      ]
    },
    {
      page: 45,
      items: [
        { type: "line", id: "p2-45-1", text: "SEAT UP GRADE: PR TAG, 기내식, 라운지 제공 성인과 CHD는 V-UP 요금동일하며, INF는 비즈니스로 Ticket 새로 구매해야함 환불 수수료 : 업그레이드 요금에서 40,000KRW (약 200CNY) 차감 출발 12시간 전부터 공항 카운터 구매 가능 CTRL CTC 후 MGR와 J MEAL 제공 여부 확인 SY BKG 현황 및 MEAL 확인 : 비즈니스 MEAL 제공불가 PIL CMT PU1, PIL ** NO MEAL INFO OK ** & 서약서 GO-SHOW 늘려있는지 확인 후 수속 진행 * GO-SHOW 늘려달라고 CTC시 Code Share 승객 편명 함께 INFO 승객의 모든 가방은 HLD → V-UP 후 가방 ADD 무료수하물 기준 : 업그레이드 후 클래스에 따른 무료 수하물 기준 PAY UP시 FBA 반영되지 않아 PSM 입력 PU1, PSMEXBGOPCUPGPAX" },
        { type: "line", id: "p2-45-2", text: "V-UP/I-UP / DNG Entry | 자발적 업그레이드 V-UP Voluntary - upgrade | 비자발적 업그레이드 I-UP Involuntary - upgrade 1) 승객이 비용 지불 후 업그레이드 요청 | 1) 항공사 사정(만석)으로 무료 업그레이드 2) Entry ►PU1,UPGUV,SNR자리,ASVC/PDUG,QZ ►PU1,UPGOV,SNR자리, ASVC/PDUG,QZ ►PU1,UPGWV,SNR자리, ASVC/PDUG,QZ | 2) Entry ►PU1,UPGO ►PU1,UPGW 자발적 다운그레이드 | 비자발적 다운그레이드 ▶PU1,DNG+원래CLS, (QZ) Ex) PU1, DNGV,QZ | ▶PU1,DNG+원래CLS, (QZ) Ex) PU1,DNGV,QZ" },
        { type: "line", id: "p2-45-3", text: "45" }
      ]
    },
    {
      page: 46,
      items: [
        { type: "line", id: "p2-46-1", text: "요금 * 일반석 / 프리미엄 이코노미 → 일등석 한국 | 적용구간 출발 - 편도 직항 | 예약 CLASS (X CLASS 제외) | 승급 비용 | 승급 후 CLS | 한국 - 중국 | J/C/D/Q/I W/P/Y/M/E/H/K/L/N/R/S/V/T/Z/G | 20만원 35만원 | U * 일반석 / 프리미엄 이코노미 → 비즈니스석 적용구간 한국 출발 - 편도 직항 | 예약 CLASS (X CLASS 제외) | 승급 비용 | 승급 후 CLS 한국 - 중국 | W/Y/B/M/E/H | 11만원 | (비산동지역) | P/K/L/N/R | 18만원 | | S/V/T/G/Z | 21만원 | Ο 한국 - 중국 | W/Y/B/M/E/H | 4만원 | (산동지역) | P/K/L/N/R | 6만원 | YNT, TAO, WEH | S/V/T/G/Z | 10만원 | * 일반석 → 프리미엄 이코노미 적용구간 한국 출발 - 편도 직항 | 예약 CLASS (X CLASS 제외) | 승급 비용 | 승급 후 CLS 한국 - 중국 | 일반석 | 4만원 | W" },
        { type: "line", id: "p2-46-2", text: "46" }
      ]
    },
    {
      page: 47,
      items: [
        { type: "line", id: "p2-47-1", text: "1인 다좌석(一人多座) 구매 (일반석 해당) 상품명: 1인다좌석(一人多座) 2026.05.12일부 시행 판매 시점: 항공편 수속 마감 2시간 전부터 판매 가능 (MU DUTY 가 탑승률 확인 후 판매 여부 최종 결정하므로 구매를 원하는 승객은 MU CTC필)) 이용 대상: 당사 실제 운항 직항편 승객 (단, UM, 유아, 코드쉐어 및 특수서비스 승객 제외) 판매 제한 좌석: 일반석 첫 열, 비상구, 팔걸이 고정석은 판매 제외 노선 구분 | 좌석 1개 | 좌석 2개 | 좌석 3개 국제 중단거리 노선(한국) | 600 | 800 | 1,000 *당일 시스템 환율 (XS FSC)을 적용하여 CNY 금액을 KRW로 수동 환산. 핸들링 절차 1. 승객으로부터 좌석구매 문의 있을 시 MU DUTY MGR 에게 가능 여부 문의 2. 구매 가능함을 전달받았을 경우, 승객의 배정좌석과 추가구매 좌석을 MU MGR 에게 전달한다. (D, Z Block은 수속직원 level로 지정 불가하므로 MU 협조 필요함) 3. 정상 수속 후 탑승권 RE-Issue 하여 작은 탑승권 부분에 추가좌석구매 45J 라고 기입함. 4. 좌석 구매갯수에 맞게 ASVC 입력 EX) 45K승객이 추가로 45J 좌석 1개를 구매했을 경우 : PU1,ASVCA/1B5/SEAT/1*45J/// EX) 45K승객이 추가로 45JL 좌석 2개를 구매했을 경우 PU1,ASVCA/1B5/SEAT/2*45JL/// 5. 발권카운터로 결재 안내 후 승객 탑승권 큰 부분과 작은 부분 모두 여백에 '추가좌석45J'라고 기재" },
        { type: "line", id: "p2-47-2", text: "47" }
      ]
    },
    {
      page: 48,
      items: [
        { type: "line", id: "p2-48-1", text: "EMD DISPLAY 방법 1) EMKD:TN/7814560839365 2) OPEN으로 변경 Entry ASVC:1,1/1/0 ►PR: HU5834/17JAN20SICN,1 1. KIM/HYUNGHOOMR ►EHKD:TN/7814568839365 ►EMKD:TN/7814568839365 ISSUED BY: MU E/R: PASSENGER: KIM/HYUNGHOOHR CONJ TKT: PNR RL PXV7PX BN149 36A S PVG BAG1/23/8 SNR36A GOV/FCL/CHN 1 0B5 E 36A KRW33788-8 A B 36A17JAN207813744973738C1 ICNPVG HU5834 FARE: KRW 33700.8 FOP:CC TOTAL: KRW 33788.8 |EHTN:7814568839365 EQUIV-FARE PD: KRW 33788.8 1 TAX: KRW 8.8 101: EMD-A RFIC:A 8 ARL-1 LIFTED/BOARDED 승객 DISPLAY 후 PR1했을 경우 EMD 확인 : EMD 들어있는 경우 → EMKD:TN/ EMD번호 OPEN FOR USE 확인 ↓ 사전에 1PC 800CNY 구매한 손님 PR: MU2044/200CT19VICN,1 1. MENG/QIONGMS PNR RL MCHPHT 47A V TAO GOV/FCL/CHN ESTA/Z/CHN API AQQ/FCL/KOR FBA/2PC PSM-//DOCS HK1/////12SEP84/F//MENG/QIONG ASVC- C/OAA/PDBG/1PC CNY888 A/EMDA-7814560888186/1 LIL-SEL 081-852-6231-4313 H SEL/001-852-6237-4313 - A PSPT-E00590316/CHN/12SEP84/F/ PAXLST MENG LOLONG ET TKNE/7819595265368/1 R47A ASR H/LIL NUC TH 110C9-1510-P A/CTC T SEL/001-852-6237-4313 A" },
        { type: "image", id: "p2-48-img1", src: "./assets/part2/p48_img1.png" },
        { type: "line", id: "p2-48-2", text: "↓ 마일리지로 자리 구매해온 경우 - FFP2000 확인 PNR RL HA14 BN005 356 ►PR: HUS034/13JAN20GICN,1 1. CHENG/HAO HUHTYS HSG-BP BY 28008 HJY** G PVG WEB API BAG1/16/8 OSR GOV/FCL/CHN ESTA/Z/CHN AQQ/FCL/KOR FF/HU 643815588178/C FBA/2PC ET TKNE/7812404434974/2 SNR35G ASVC-A/8B5/SEAT/L 31J FFP2000 A MU643015580178/ENDA-7814560976627/1-C LIL-13128488712 PSPT-EA0745541/CHN/13JUN91/M/" },
        { type: "image", id: "p2-48-img2", src: "./assets/part2/p48_img2.png" },
        { type: "line", id: "p2-48-3", text: "↓ 33700KRW 현금으로 자리 구매함 (환율에 따라 매일 가격 다름 주의) PR: H05034/17JAN20SICN,1 1. KIM/HYUNGWOOMR HSG-***220CT20/ BN149 36A PNR RL PXV7PX S PVG BAG1/23/8 SNR36A ESTA/Z/CHN API AQQ/FCL ET TKNE/7813744973738/ ASVC- A/8B5/SEAT/E 36A KRW33700.0 A/EMDA-7814568839365/1-C CTC-JACOB-KIN//GEMESEN-COM-IKIM/HYONGHOOMR/CTC HDQ 18-16JAN20 815 5100 HLT HYUNJOO HAN/CTC P SELAH 818 8658" },
        { type: "image", id: "p2-48-img3", src: "./assets/part2/p48_img3.png" },
        { type: "image", id: "p2-48-img4", src: "./assets/part2/p48_img4.png" },
        { type: "line", id: "p2-48-4", text: "48" }
      ]
    },
    {
      page: 49,
      items: [
        { type: "image", id: "p2-49-img1", src: "./assets/part2/p49_img1.png" },
        { type: "image", id: "p2-49-img2", src: "./assets/part2/p49_img2.png" },
        { type: "line", id: "p2-49-1", text: "STOCK NAME TAG: 승객이 정보 기입하여 수하물에 부착 * 환승택 : 국제선 빨간색 / 국내선 파란색 (단, MU-MU만 부착) I-D-I 연결 승객의 경우 첫구간 기준 (파란색)부착함 * 뒷면) 환승승객은 모든 휴대수하물과 위탁수하물에 대해 세관검사를 진행한다는 내용 해당내용 동의에 대한 연결편명, 승객 여권번호, 서명, 연락처, 날짜 작성 (연락처 없으면 NIL 작성) 中國東方航空 International ANGHAI AIRLINES Domestic CHINA EASTERN ANGHAI AIRLINES 处贴 STICK HERE 黏贴处 STICK HERE OVERNIGHT TAG: 03:00-23:59 MU/FM 탑승하는 국내·국제 국내환승 TAG + OVERNIGHT TAG // 국제환승 TAG + OVERNIGHT TAG 隔夜中转 Overnight 中國東方航空 CHINA EASTERN 上海航空公司 SHANGHAI AIRLINES" },
        { type: "image", id: "p2-49-img3", src: "./assets/part2/p49_img3.png" },
        { type: "line", id: "p2-49-2", text: "49" }
      ]
    },
    {
      page: 50,
      items: [
        { type: "image", id: "p2-50-img1", src: "./assets/part2/p50_img1.png" },
        { type: "image", id: "p2-50-img2", src: "./assets/part2/p50_img2.png" },
        { type: "line", id: "p2-50-1", text: "환승 스티커 파란색 : 국내선 // 분홍색 : 국제선 : 환승시간이 부족하거나 특수 상황에서 환승객 흉부에 부착안내 PR TAG 갈색: FCLS/MU PLATINUM FIRST CLASS PRIORITY 中國東方航空 CHINA EASTERN 中 TRANSCHINA SERVICE 中國東方航 노란색 : FCLS / C CLS / MU PLATINUM / MU GOLD / MU SILVER / 180STOCK ELITE / ELITE PLUS SKY ORITY LR TAG: 밥솥, 믹서기 등 새 전자제품 부칠 때 반드시 면책 서명 받을 것 LATE BAG처리시 BAG 해당 편명으로 연결되지 않을 수 있다는 INFO 후 서명 易碎品或包装不符合要求 免除责任 在图上标出破损部位 易腐 □旅客晚交运行李 超大 超重 □交运时行李有破损 ○锁或拉链损坏 ○把手或福包 破损 侧面 两端 ○箱体变形 ○箱体有凹痕 顶部 底部 航空公司在承运旅客行李时,对上述原因造成的行李损 失,不承担运输赔偿责任。 旅客签名: ○箱包被挤压 边角破损 ○有划 ○雨淋或水溅" },
        { type: "image", id: "p2-50-img3", src: "./assets/part2/p50_img3.png" },
        { type: "image", id: "p2-50-img4", src: "./assets/part2/p50_img4.png" },
        { type: "line", id: "p2-50-2", text: "KG HEAVY 부착 HEAVY TAG: 26kg이상의 위탁 수하물에" },
        { type: "image", id: "p2-50-img5", src: "./assets/part2/p50_img5.png" },
        { type: "line", id: "p2-50-3", text: "50" }
      ]
    },
    {
      page: 51,
      items: [
        { type: "image", id: "p2-51-img1", src: "./assets/part2/p51_img1.png" },
        { type: "image", id: "p2-51-img2", src: "./assets/part2/p51_img2.png" },
        { type: "line", id: "p2-51-1", text: "환승 시간이 SHORT TIME일 경우 BAG에 부착 中國東方航空 CHINA EASTERN 急转联运 INTEALINE BAGGAGE TIGHT CONNECTION 수하물 운송 위험고지서 : 2COPY(첫장 -> MU MGR / 두번째 장 -> 승객) : 스포츠장비, 자전거, 악기 및 특수 수하물과 고가품 접수 시 파손가능성에 대한 면책서 Dear passengers: CHINA EASTERN AIRLINES BAGGAGE TRANSPORTATION TIPS China Eastern Airlines assures that every piece of checked baggage will be handled with utmost care. Nevertheless, given the complexity of air baggage transportation and potential baggage collision caused by air turbulence. Please carefully evaluate the following items are placed in checked baggage. High-value items GUITAR Fragile or easily damaged items Perishable items out-of-print videos、printed materials and manuscripts etc important documents and materials travel documents and other items that require special care medicines that need to be taken during travel liquors If such items included in checked baggage are loss or damaged , China Eastern Airlines is liable for them only as common checked baggage. please consider carefully. Thank you for your comprehension! #50A MU5042/10SEP 26 Passenger Name: CHEN/WEI Travel Document Number: CHINA EASTERN 乐器/易碎 FRAGILE ↑ 해당 위탁 수하물에 부착" },
        { type: "image", id: "p2-51-img3", src: "./assets/part2/p51_img3.png" },
        { type: "line", id: "p2-51-2", text: "51" }
      ]
    },
    {
      page: 52,
      items: [
        { type: "image", id: "p2-52-img1", src: "./assets/part2/p52_img1.png" },
        { type: "image", id: "p2-52-img2", src: "./assets/part2/p52_img2.png" },
        { type: "image", id: "p2-52-img3", src: "./assets/part2/p52_img3.png" },
        { type: "line", id: "p2-52-1", text: "IATA지정 항공 위험물 운송규정 DGR (Dangerous Goods Regulations) 위탁불가 EXPLOSIVES 1 FLAMMABLE GAS 2 DANGEROUS TOXIC GAS 2 NON-FLAMMABLE> GAS 2 COMBUSTIBLE 3 OXIDIZER 5.1 FC ORGANIC PEROXIDE 5.2 POISON 6 CORROSIVE 8 RADIOACTIVE INFECTIOUS SUBSTANCE 9 tries UN3481 UN 3481 +86 755 8322146 • 실제 카운터에서 DGR표기 미확인으로 위탁 거절된 수하물 예시 (위와 같은 DGR표식이 있는 수하물은 실제 내용물과 상이하더라도 위탁이 불가함)" },
        { type: "line", id: "p2-52-2", text: "52" }
      ]
    }
  ]
};