const QUESTIONS = [
  {
    "question": "1. Pojazd jest usuwany z drogi na koszt właściciela w przypadku:",
    "answers": [
      " pozostawienia pojazdu w miejscu, gdzie jest to zabronione i utrudnia ruch lub w inny sposób zagraża bezpieczeństwu",
      " przekroczenia dozwolonej prędkości o więcej niż 50 km/h w obszarze zabudowanym",
      " braku płynu do spryskiwaczy oraz niesprawnego sygnału dźwiękowego",
      " kierowania pojazdem przez osobę, która nie posiada przy sobie fizycznego dokumentu prawa jazdy, lecz posiada uprawnienia wpisane w systemie CEPiK"
    ],
    "correct": 0
  },
  {
    "question": "1A. Pojazd jest usuwany z drogi na koszt właściciela w przypadku:",
    "answers": [
      " pozostawienia pojazdu nieoznakowanego kartą parkingową, w miejscu przeznaczonym dla pojazdu kierowanego przez osoby niepełnosprawne",
      " postoju na chodniku przy pozostawieniu 1,5 m szerokości dla pieszych, ale bez zachowania 10 m odległości od skrzyżowania",
      " parkowania w strefie płatnego parkowania bez uiszczenia opłaty, jeżeli pojazd nie utrudnia ruchu",
      " kierowania pojazdem nieposiadającym ważnych badań technicznych, jeśli stan techniczny nie zagraża bezpieczeństwu ruchu"
    ],
    "correct": 0
  },
  {
    "question": "1B. Pojazd jest usuwany z drogi na koszt właściciela w przypadku kierowania nim przez osobę nieposiadającą uprawnienia do kierowania pojazdami albo której zatrzymano prawo jazdy i:",
    "answers": [
      " nie ma możliwości zabezpieczenia pojazdu poprzez przekazanie go osobie znajdującej się w nim i posiadającej uprawnienie do kierowania tym pojazdem",
      " kierujący odmówił przyjęcia mandatu karnego za popełnione wykroczenie",
      " pojazd jest zarejestrowany na firmę (leasing), a nie na osobę fizyczną",
      " kierujący nie posiada przy sobie dowodu rejestracyjnego, mimo że dane pojazdu znajdują się w bazie CEPiK"
    ],
    "correct": 0
  },
  {
    "question": "1C. Pojazd jest usuwany z drogi na koszt właściciela w przypadku:",
    "answers": [
      " pozostawienia pojazdu w miejscu obowiązywania znaku wskazującego, że zaparkowany pojazd zostanie usunięty na koszt właściciela",
      " zaparkowania pojazdu na drodze wewnętrznej, która nie jest objęta strefą ruchu ani strefą zamieszkania",
      " nieczytelnych tablic rejestracyjnych spowodowanych silnym zabrudzeniem błotem",
      " przewożenia pasażera w liczbie przekraczającej liczbę miejsc określoną w dowodzie rejestracyjnym"
    ],
    "correct": 0
  },
  {
    "question": "2A. Podczas kontroli drogowej policjant zatrzyma prawo jazdy za pokwitowaniem w razie przewożenia autobusem liczby osób przekraczającej liczbę miejsc określoną w dowodzie rejestracyjnym o co najmniej:",
    "answers": [
      " 5 osób",
      " 3 osoby",
      " 7 osób",
      " 10 osób"
    ],
    "correct": 0
  },
  {
    "question": "2B. Podczas kontroli drogowej policjant zatrzyma prawo jazdy za pokwitowaniem w razie przewożenia samochodem osobowym lub ciężarowym liczby osób przekraczającej liczbę miejsc określoną w dowodzie rejestracyjnym o co najmniej:",
    "answers": [
      " 2 osoby",
      " 1 osobę",
      " 4 osoby",
      " 5 osób"
    ],
    "correct": 0
  },
  {
    "question": "3A. Uczestnik ruchu może zostać wpuszczony do pojazdu Policji w celu okazania przebiegu zarejestrowanego wykroczenia lub:",
    "answers": [
      " umożliwienia uiszczenia grzywny nałożonej mandatem karnym w formie bezgotówkowej",
      " w celu ogrzania się, jeżeli temperatura powietrza spadnie poniżej 0 stopni Celsjusz",
      " przeprowadzenia rozmowy pouczającej, jeśli uczestnik ruchu wyrazi na to zgodę",
      " podpisania notatki urzędowej o braku zastrzeżeń co do sposobu przeprowadzenia interwencji"
    ],
    "correct": 0
  },
  {
    "question": "3B. Uczestnik ruchu może zostać wpuszczony do pojazdu Policji, jeżeli jest to konieczne do przeprowadzenia czynności w sprawie o przestępstwo lub wykroczenie, a także w celu:",
    "answers": [
      " poddania badaniu w celu ustalenia zawartości w organizmie alkoholu, jeżeli wykonanie tej czynności w innych warunkach byłoby niemożliwe lub mogłoby zakłócić porządek",
      " sprawdzenia w systemie informatycznym, czy pojazd posiada aktualne badania techniczne",
      " okazania kierującemu taryfikatora mandatów w wersji papierowej",
      " sporządzenia dokumentacji fotograficznej uszkodzeń pojazdu przez policjanta"
    ],
    "correct": 0
  },
  {
    "question": "4. Policjant zatrzymał dowód rejestracyjny pojazdu zarejestrowanego na Ukrainie z powodu nieokazania przez kierującego dokumentu stwierdzającego zawarcie umowy ubezpieczenia OC. W takim przypadku odpowiedni organ Policji zatrzymany dokument:",
    "answers": [
      " przekazuje do przedstawicielstwa państwa, w którym pojazd jest zarejestrowany",
      " przesyła do Starosty właściwego ze względu na miejsce kontroli",
      " deponuje w jednostce Policji do czasu opłacenia składki przez kierującego, nie dłużej jednak niż przez 7 dni",
      " przekazuje do Ubezpieczeniowego Funduszu Gwarancyjnego"
    ],
    "correct": 0
  },
  {
    "question": "5A. Policjant umundurowany po zatrzymaniu pojazdu podaje kierującemu stopień, imię i nazwisko oraz przyczynę zatrzymania, a ponadto:",
    "answers": [
      " okazuje legitymację służbową na żądanie kontrolowanego uczestnika ruchu",
      "  okazuje legitymację służbową bez wezwania",
      " ma obowiązek podać numer identyfikacyjny (boczny) radiowozu",
      " wręcza kierującemu pisemne pouczenie o przysługujących mu prawach"
    ],
    "correct": 0
  },
  {
    "question": "5B. Policjant nieumundurowany po zatrzymaniu pojazdu podaje kierującemu stopień, imię i nazwisko oraz przyczynę zatrzymania, a ponadto:",
    "answers": [
      " okazuje legitymację służbową bez wezwania",
      " okazuje legitymację służbową wyłącznie na żądanie kontrolowanego",
      " okazuje samą odznakę policyjną (\"blachę\") bez konieczności okazywania legitymacji",
      " podaje wyłącznie numer służbowy, a legitymację okazuje tylko w przypadku wystawienia mandatu"
    ],
    "correct": 0
  },
  {
    "question": "6. Policjant może kierować pojazdem osoby kontrolowanej (w zakresie posiadanego uprawnieni w celu sprowadzenia go w miejsce bezpieczne, jeżeli pojazd został zatrzymany w wyniku działań pościgowych lub:",
    "answers": [
      " zachodzi uzasadnione podejrzenie, że kierujący znajduje się w stanie nietrzeźwości lub po użyciu alkoholu",
      " pojazd nie posiada aktualnych badań technicznych, ale nie zagraża bezpieczeństwu ruchu",
      " kierujący nie posiada przy sobie dowodu rejestracyjnego",
      " kierujący odmówił przyjęcia mandatu karnego i zachowuje się agresywnie"
    ],
    "correct": 0
  },
  {
    "question": "7. Policjant zatrzymał pojazd Policji w miejscu zabronionym poza obszarem zabudowanym w celu przeprowadzenia czynności kontrolnych. Takie zachowanie jest:",
    "answers": [
      " dozwolone, jeżeli jest to konieczne dla prowadzenia czynności kontrolnych i nie zagraża bezpieczeństwu ruchu drogowego",
      " dozwolone wyłącznie w obszarze zabudowanym przy zachowaniu szczególnej ostrożności",
      " zabronione, chyba że policjant włączył niebieskie sygnały błyskowe",
      " dozwolone tylko wtedy, gdy zatrzymywany pojazd stwarzał bezpośrednie zagrożenie dla życia lub zdrowia"
    ],
    "correct": 0
  },
  {
    "question": "8A. W przypadku zatrzymania pojazdu do kontroli drogowej przez policjanta, kierujący tym pojazdem ma obowiązek zatrzymać pojazd oraz:",
    "answers": [
      " trzymać ręce na kierownicy",
      " przygotować dokumenty i położyć je na podszybiu",
      " niezwłocznie wysiąść z pojazdu i udać się w stronę radiowozu",
      " włączyć światła mijania oraz oświetlenie wnętrza pojazdu"
    ],
    "correct": 0
  },
  {
    "question": "8B. Podczas kontroli drogowej kierujący pojazdem, na polecenie kontrolującego policjanta, ma obowiązek:",
    "answers": [
      " wyłączyć silnik pojazdu i włączyć światła awaryjne",
      " wyłączyć silnik pojazdu i zgasić wszystkie światła zewnętrzne",
      " wysiąść z pojazdu i otworzyć bagażnik w celu sprawdzenia wyposażenia obowiązkowego",
      " przekazać kluczyki do pojazdu policjantowi"
    ],
    "correct": 0
  },
  {
    "question": "9A. Policjant jest uprawniony do uniemożliwienia dalszego kierowania pojazdem, jeżeli stwierdzi:",
    "answers": [
      " kierowanie pojazdem przez osobę znajdującą się w stanie nietrzeźwości lub w stanie po użyciu alkoholu albo środka działającego podobnie do alkoholu",
      " brak aktualnej gaśnicy w pojeździe, mimo posiadania ważnych badań technicznych",
      " że kierujący nie posiada przy sobie papierowej wersji polisy OC, mimo że pojazd jest zarejestrowany w Polsce",
      " przekroczenie prędkości o 20 km/h w terenie niezabudowanym"
    ],
    "correct": 0
  },
  {
    "question": "9B. Policjant jest uprawniony do uniemożliwienia korzystania z pojazdu, gdy stwierdzi, że jego stan techniczny, ładunek, masa lub nacisk osi:",
    "answers": [
      " zagrażają bezpieczeństwu lub porządkowi ruchu, powodują uszkodzenie drogi albo naruszają wymagania ochrony środowiska",
      " nieznacznie odbiegają od norm producenta, co wpływa jedynie na zużycie paliwa",
      " powodują dyskomfort akustyczny dla kierującego, ale mieszczą się w normach hałasu zewnętrznego",
      " utrudniają odczytanie numeru VIN na podszybiu, przy czym tabliczka znamionowa jest czytelna"
    ],
    "correct": 0
  },
  {
    "question": "9C. Policjant jest uprawniony do uniemożliwienia korzystania z pojazdu zarejestrowanego w kraju niebędącym państwem członkowskim UE, jeżeli:",
    "answers": [
      " kierujący nie okazał dokumentu potwierdzającego zawarcie umowy obowiązkowego ubezpieczenia OC lub dowodu opłacenia składki za to ubezpieczenie",
      " pojazd nie posiada oznaczenia kraju, z którego pochodzi (nalepki PL/UA itp.), mimo czytelnych tablic",
      " kierujący posiada międzynarodowe prawo jazdy, ale nie posiada prawa jazdy krajowego",
      " kierujący nie posiada przy sobie Karty Polaka, mimo polskiego pochodzenia"
    ],
    "correct": 0
  },
  {
    "question": "9D. Policjant jest uprawniony do uniemożliwienia dalszego kierowania pojazdem w przypadku:",
    "answers": [
      " kierowania pojazdem przez osobę nieposiadającą wymaganych dokumentów uprawniających do kierowania lub używania pojazdu",
      " braku posiadania przy sobie dowodu osobistego przez pasażera pojazdu",
      " gdy kierujący wniósł sprzeciw co do nałożenia mandatu karnego",
      " braku posiadania przy sobie dowodu rejestracyjnego, jeżeli pojazd jest zarejestrowany w Polsce (dane są w CEPiK)"
    ],
    "correct": 0
  },
  {
    "question": "10A. Wobec osoby posiadającej immunitet dyplomatyczny lub konsularny policjant nie może korzystać z uprawnienia w zakresie:",
    "answers": [
      " żądania poddania badaniu w celu ustalenia zawartości w organizmie alkoholu lub środka działającego podobnie do alkoholu",
      " legitymowania w celu ustalenia tożsamości",
      " zatrzymania pojazdu do kontroli drogowej",
      " zwrócenia uwagi na popełnione wykroczenie"
    ],
    "correct": 0
  },
  {
    "question": "10B. Podczas kontroli drogowej pojazdu kierowanego przez osobę korzystającą z immunitetu dyplomatycznego, policjant nie ma prawa do:",
    "answers": [
      " sprawdzania stanu technicznego, wyposażenia, ładunku, wymiarów, masy lub nacisku osi pojazdu",
      " sprawdzenia tożsamości kierującego na podstawie dokumentu dyplomatycznego",
      " wydania polecenia do zatrzymania pojazdu",
      " sporządzenia notatki służbowej z przebiegu interwencji"
    ],
    "correct": 0
  },
  {
    "question": "10C. Jeżeli kierującym pojazdem jest osoba posiadająca immunitet dyplomatyczny, policjant nie może:",
    "answers": [
      " zatrzymać dokumentów stwierdzających uprawnienie do kierowania pojazdem lub jego używania",
      " poprosić o okazanie dokumentów",
      " ustalić danych personalnych kierującego",
      " przekazać informacji o zdarzeniu dyżurnemu jednostki Policji"
    ],
    "correct": 0
  },
  {
    "question": "11. Pojazd może być unieruchomiony przez zastosowanie urządzenia do blokowania kół w przypadku pozostawienia go:",
    "answers": [
      " w miejscu, gdzie jest to zabronione, lecz nie utrudnia ruchu lub nie zagraża bezpieczeństwu",
      " na przejściu dla pieszych lub przejeździe dla rowerzystów",
      " w tunelu, na moście lub wiadukcie",
      " w miejscu, gdzie jest to zabronione i utrudnia ruch lub w inny sposób zagraża bezpieczeństwu"
    ],
    "correct": 0
  },
  {
    "question": "12A. Policjant zatrzyma prawo jazdy za pokwitowaniem, jeżeli kierujący:",
    "answers": [
      " znajduje się w stanie nietrzeźwości lub w stanie po użyciu alkoholu albo środka działającego podobnie do alkoholu",
      " nie posiada zapiętych pasów bezpieczeństwa, a był już wcześniej karany za to wykroczenie",
      " przekroczył dopuszczalną prędkość o 20 km/h w strefie zamieszkania",
      " korzysta z telefonu komórkowego wymagającego trzymania słuchawki lub mikrofonu w ręku"
    ],
    "correct": 0
  },
  {
    "question": "12B. Policjant zatrzyma prawo jazdy za pokwitowaniem w przypadku:",
    "answers": [
      " stwierdzenia zniszczenia prawa jazdy w stopniu powodującym jego nieczytelność",
      " braku aktualnego badania technicznego pojazdu, którym porusza się kierujący",
      " nieokazania przez kierującego fizycznego dokumentu prawa jazdy (brak dokumentu przy sobie)",
      " stwierdzenia, że fotografia w prawie jazdy jest nieaktualna, mimo że dokument jest czytelny i ważny"
    ],
    "correct": 0
  },
  {
    "question": "12C. Policjant zatrzyma prawo jazdy za pokwitowaniem w przypadku:",
    "answers": [
      " podejrzenia podrobienia lub przerobienia prawa jazdy",
      " zmiany adresu zamieszkania kierowcy, która nie została jeszcze odnotowana w dokumencie",
      " zmiany nazwiska kierowcy w wyniku zawarcia związku małżeńskiego (przed upływem 30 dni)",
      " zgłoszenia przez kierowcę zagubienia dokumentu w systemie CEPiK, jeśli kierowca fizycznie posiada dokument"
    ],
    "correct": 0
  },
  {
    "question": "12D. Policjant zatrzyma prawo jazdy za pokwitowaniem w przypadku ujawnienia czynu polegającego na:",
    "answers": [
      " kierowaniu pojazdem z prędkością przekraczającą dopuszczalną o więcej niż 50 km/h na obszarze zabudowanym",
      " kierowaniu pojazdem z prędkością przekraczającą dopuszczalną o więcej niż 30 km/h poza obszarem zabudowanym",
      " nieustąpieniu pierwszeństwa pieszemu znajdującemu się na przejściu dla pieszych",
      " wyprzedzaniu na linii podwójnej ciągłej, jeżeli nie spowodowało to zagrożenia bezpieczeństwa ruchu"
    ],
    "correct": 0
  },
  {
    "question": "12E. Policjant może zatrzymać prawo jazdy za pokwitowaniem (fakultatywnie) w razie:",
    "answers": [
      " uzasadnionego podejrzenia, że kierowca popełnił przestępstwo lub wykroczenie, za które może być orzeczony zakaz prowadzenia pojazdów",
      " przekroczenia prędkości o 45 km/h na autostradzie",
      " braku opłaconej składki ubezpieczenia OC przez posiadacza pojazdu zarejestrowanego w Polsce",
      " przewożenia dziecka w foteliku bezpieczeństwa zainstalowanym tyłem do kierunku jazdy na przednim siedzeniu przy aktywnej poduszce powietrznej"
    ],
    "correct": 0
  },
  {
    "question": "12F. Policjant zatrzyma prawo jazdy za pokwitowaniem, gdy upłynął termin ważności:",
    "answers": [
      " prawa jazdy",
      " dowodu rejestracyjnego pojazdu",
      " polisy ubezpieczenia OC",
      " badania technicznego pojazdu"
    ],
    "correct": 0
  },
  {
    "question": "13. Policjant ujawnił kierującego samochodem osobowym, który na obszarze zabudowanym przekroczył dozwoloną prędkość o 57 km/h. W związku z tym policjant zatrzymał kierującemu prawo jazdy i wydał pokwitowanie, które uprawnia do kierowania pojazdem przez okres:",
    "answers": [
      " 24 godzin od chwili zatrzymania prawa jazdy",
      " 7 dni od chwili zatrzymania prawa jazdy",
      " 3 dni od chwili wystawienia pokwitowania",
      " do momentu wydania decyzji administracyjnej przez starostę"
    ],
    "correct": 0
  },
  {
    "question": "14A. Policjant w trakcie wykonywania czynności służbowych ma prawo do legitymowania osób w celu:",
    "answers": [
      " ustalenia ich tożsamości",
      " sprawdzenia ich statusu majątkowego dla celów podatkowych",
      " ustalenia ich poglądów politycznych lub wyznania",
      " wyłącznie w celu wręczenia mandatu karnego"
    ],
    "correct": 0
  },
  {
    "question": "14B. Policjant jest uprawniony do pobierania odcisków linii papilarnych lub wymazu ze śluzówki policzków w celu identyfikacji osób o nieustalonej tożsamości oraz osób usiłujących ukryć swoją tożsamość, jeżeli:",
    "answers": [
      " ustalenie tożsamości w inny sposób nie jest możliwe",
      " osoba ta wyrazi na to pisemną zgodę w obecności adwokata",
      " osoba ta jest podejrzana o wykroczenie drogowe, a posiada przy sobie dokument tożsamości",
      " komendant powiatowy Policji wydał pisemne zarządzenie w tej sprawie"
    ],
    "correct": 0
  },
  {
    "question": "14C. Policjant ma prawo do obserwowania i rejestrowania przy użyciu środków technicznych obrazu i dźwięku w trakcie interwencji:",
    "answers": [
      " w miejscach innych niż publiczne, podczas prowadzenia działań kontrterrorystycznych oraz w policyjnych środkach transportu",
      " wyłącznie w miejscach publicznych, bez możliwości rejestrowania dźwięku",
      " tylko w pomieszczeniach dla osób zatrzymanych, pod warunkiem uzyskania zgody prokuratora",
      " wyłącznie po uprzednim poinformowaniu osoby nagrywanej i uzyskaniu jej zgody na przetwarzanie danych RODO"
    ],
    "correct": 0
  },
  {
    "question": "14D. Instytucje państwowe, organy administracji rządowej i samorządu terytorialnego, do których policjant zwrócił się o niezbędną pomoc w ramach wykonywania czynności służbowych:",
    "answers": [
      " są obowiązane do udzielenia tej pomocy w zakresie swojego działania i obowiązujących przepisów prawa",
      " mogą odmówić pomocy, jeżeli nie posiadają wystarczających środków finansowych",
      " udzielają pomocy tylko wtedy, gdy policjant posiada pisemne upoważnienie od prokuratora",
      " są obowiązane do pomocy tylko w sytuacjach klęski żywiołowej"
    ],
    "correct": 0
  },
  {
    "question": "14E. Policjant jest uprawniony do dokonywania kontroli osobistej, a także przeglądania zawartości bagaży i sprawdzania ładunków m.in. w razie:",
    "answers": [
      " istnienia uzasadnionego podejrzenia popełnienia czynu zabronionego pod groźbą kary",
      " rutynowych działań sprawdzających, nawet bez istnienia jakiegokolwiek podejrzenia",
      " odmowy przyjęcia mandatu karnego przez sprawcę wykroczenia drogowego, w ramach represji",
      " swobodnego uznania policjanta, bez konieczności występowania przesłanek ustawowych"
    ],
    "correct": 0
  },
  {
    "question": "14F. Policjant ma prawo do wydawania osobom poleceń określonego zachowania się (np. \"proszę odsunąć się\", \"proszę wyłączyć silnik\") w granicach niezbędnych do wykonywania czynności służbowych lub:",
    "answers": [
      " w granicach niezbędnych do ochrony przed zatarciem śladów przy zabezpieczaniu miejsca zdarzenia",
      " w celu wymuszenia przyznania się do winy osoby rozpytywanej",
      " w celu skrócenia czasu interwencji, nawet jeśli narusza to godność osoby kontrolowanej",
      " wyłącznie w sytuacjach, gdy występuje bezpośrednie zagrożenie życia policjanta"
    ],
    "correct": 0
  },
  {
    "question": "15. W przypadku korzystania z profesjonalnego dowodu rejestracyjnego przez osobę do tego nieuprawnioną policjant zatrzymuje ten dokument i może zezwolić na dalsze używanie pojazdu przez okres:",
    "answers": [
      " 7 dni, określając warunki tego używania w pokwitowaniu",
      " 24 godzin, określając warunki tego używania w pokwitowaniu",
      " 3 dni, pod warunkiem wniesienia kaucji",
      " 12 godzin, nakazując powrót do siedziby przedsiębiorcy"
    ],
    "correct": 0
  },
  {
    "question": "16. Policjant nieumundurowany nie jest uprawniony do zatrzymania kierującego pojazdem:",
    "answers": [
      " poza obszarem zabudowanym",
      " na obszarze zabudowanym w porze dziennej",
      " na obszarze zabudowanym w porze nocnej",
      " na drodze ekspresowej w obszarze niezabudowanym"
    ],
    "correct": 0
  },
  {
    "question": "17A. W przypadku zatrzymania pojazdu do kontroli drogowej w wyniku prowadzonych działań pościgowych, policjant:",
    "answers": [
      " nie ma obowiązku podawania kierującemu stopnia, imienia i nazwiska oraz przyczyny zatrzymania",
      " ma obowiązek podać stopień, imię i nazwisko, ale może pominąć przyczynę zatrzymania",
      " ma obowiązek przedstawić się dopiero po założeniu kajdanek osobie zatrzymanej",
      " musi okazać legitymację służbową przed podjęciem jakichkolwiek czynności"
    ],
    "correct": 0
  },
  {
    "question": "17B. Standardowo policjant po zatrzymaniu pojazdu podaje kierującemu stopień, imię i nazwisko oraz przyczynę zatrzymania. Przepisu tego nie stosuje się w razie:",
    "answers": [
      " zatrzymania pojazdu w wyniku prowadzonych działań pościgowych",
      " zatrzymania pojazdu do rutynowej kontroli trzeźwości (tzw. \"trzeźwy poranek\")",
      " zatrzymania pojazdu, którym kieruje funkcjonariusz innej służby mundurowej",
      " gdy kierujący zachowuje się agresywnie, ale nie podjęto pościgu"
    ],
    "correct": 0
  },
  {
    "question": "18. Przedsiębiorca posiadający siedzibę w Polsce, zajmujący się dystrybucją pojazdów niezarejestrowanych, może wykonywać jazdy testowe na podstawie profesjonalnego dowodu rejestracyjnego przez okres:",
    "answers": [
      " 30 dni od dnia wypełnienia blankietu, nie dłużej jednak niż do dnia wygaśnięcia decyzji o profesjonalnej rejestracji",
      " 14 dni od dnia rozpoczęcia jazdy testowej",
      " 6 miesięcy, jeżeli pojazd posiada ważne ubezpieczenie OC",
      " 7 dni roboczych, z wyłączeniem świąt i dni wolnych od pracy"
    ],
    "correct": 0
  },
  {
    "question": "19. Kierujący pojazdem uprzywilejowanym ma bezwzględny obowiązek stosować się do:",
    "answers": [
      " poleceń i sygnałów dawanych przez osoby kierujące ruchem lub upoważnione do jego kontroli",
      " ograniczeń prędkości w strefach zamieszkania",
      " zakazów wyprzedzania na przejściach dla pieszych",
      " nakazu jazdy po prawej stronie jezdni"
    ],
    "correct": 0
  },
  {
    "question": "20. Zgodnie z Kodeksem postępowania karnego, prawo do ujęcia osoby na gorącym uczynku przestępstwa lub w pościgu podjętym bezpośrednio po nim, jeżeli zachodzi obawa ukrycia się tej osoby, przysługuje:",
    "answers": [
      " każdemu obywatelowi (tzw. ujęcie obywatelskie)",
      " wyłącznie funkcjonariuszom Policji i Żandarmerii Wojskowej",
      " tylko pracownikom ochrony licencjonowanej",
      " wyłącznie funkcjonariuszom służb państwowych po godzinach służby"
    ],
    "correct": 0
  },
  {
    "question": "21A. Przeszukanie pomieszczenia mieszkalnego na podstawie samej legitymacji służbowej policjanta (bez postanowienia sądu lub prokurator może nastąpić:",
    "answers": [
      " w przypadkach niecierpiących zwłoki, jeżeli postanowienie sądu lub prokuratora nie mogło zostać wydane",
      " w każdej sytuacji, jeżeli policjant uzna to za stosowne dla dobra śledztwa",
      " tylko wtedy, gdy właściciel mieszkania wyrazi na to ustną zgodę",
      " wyłącznie w porze nocnej, między godziną 22:00 a 6:00"
    ],
    "correct": 0
  },
  {
    "question": "21B. Jeżeli przeszukanie nastąpiło bez uprzedniego postanowienia sądu lub prokuratora (tzw. przeszukanie \"na blachę\"), należy wystąpić do sądu lub prokuratora o zatwierdzenie tej czynności:",
    "answers": [
      " niezwłocznie",
      " w terminie 7 dni od daty czynności",
      " w terminie 14 dni, jeżeli znaleziono dowody przestępstwa",
      " tylko na wniosek osoby, u której dokonano przeszukania"
    ],
    "correct": 0
  },
  {
    "question": "21C. Postanowienie sądu lub prokuratora w przedmiocie zatwierdzenia przeszukania wykonanego bez wcześniejszego nakazu należy doręczyć osobie, u której dokonano przeszukania:",
    "answers": [
      " w terminie 7 dni od daty czynności, na zgłoszone do protokołu żądanie tej osoby",
      " w terminie 7 dni od daty czynności, z urzędu (automatycznie)",
      " w terminie 30 dni od daty czynności, na pisemny wniosek adwokata",
      " niezwłocznie po zakończeniu czynności przeszukania"
    ],
    "correct": 0
  },
  {
    "question": "22. Przeszukanie pomieszczenia zajętego przez wojsko może nastąpić jedynie w obecności:",
    "answers": [
      " dowódcy lub osoby przez niego wyznaczonej",
      " funkcjonariusza Żandarmerii Wojskowej",
      " prokuratora do spraw wojskowych",
      " dwóch świadków przybranych spośród żołnierzy"
    ],
    "correct": 0
  },
  {
    "question": "23. Jeżeli przy przeszukaniu pomieszczenia nie ma na miejscu gospodarza lokalu, to wówczas do przeszukania należy przywołać:",
    "answers": [
      " przynajmniej jednego dorosłego domownika lub sąsiada",
      " sołtysa lub administratora budynku",
      " funkcjonariusza Policji z innego patrolu",
      " jakiegokolwiek przechodnia, który zgodzi się być świadkiem"
    ],
    "correct": 0
  },
  {
    "question": "24. W czasie prowadzenia czynności przeszukania pomieszczeń, zgodnie z Kodeksem postępowania karnego, za porę nocną uważa się czas od godziny:",
    "answers": [
      " 22:00 do godziny 6:00",
      " 23:00 do godziny 5:00",
      " 22:00 do godziny 5:00",
      " od zachodu do wschodu słońca"
    ],
    "correct": 0
  },
  {
    "question": "25. Dokumentem uprawniającym do dokonania przeszukania (zarówno w trybie zwykłym, jak i niecierpiącym zwłoki) jest:",
    "answers": [
      " postanowienie sądu lub prokuratora, nakaz kierownika jednostki lub legitymacja służbowa funkcjonariusza",
      " wyłącznie postanowienie sądu rejonowego",
      " pisemne upoważnienie wydane przez komendanta wojewódzkiego Policji",
      " ustne polecenie oficera dyżurnego jednostki Policji"
    ],
    "correct": 0
  },
  {
    "question": "26. Jeżeli wydania rzeczy żąda Policja, osoba, która rzecz wyda, ma prawo złożyć wniosek o sporządzenie i doręczenie jej postanowienia sądu lub prokuratora o zatwierdzeniu zatrzymania rzeczy. Doręczenie to powinno nastąpić w terminie:",
    "answers": [
      " 7 dni od zatrzymania rzeczy",
      " 14 dni od zatrzymania rzeczy",
      " 30 dni od daty złożenia wniosku",
      " niezwłocznie, nie później niż w ciągu 48 godzin"
    ],
    "correct": 0
  },
  {
    "question": "27A. Osobie zatrzymanej przysługuje zażalenie na zatrzymanie, które wnosi się do:",
    "answers": [
      " sądu",
      " prokuratora nadrzędnego",
      " komendanta jednostki, która dokonała zatrzymania",
      " Rzecznika Praw Obywatelskich"
    ],
    "correct": 0
  },
  {
    "question": "27B. W zażaleniu na zatrzymanie osoba zatrzymana może domagać się zbadania:",
    "answers": [
      " zasadności, legalności oraz prawidłowości zatrzymania",
      " wyłącznie legalności zatrzymania",
      " tylko tego, czy zatrzymanie nie przekroczyło 48 godzin",
      " winy lub niewinności w zakresie zarzucanego czynu"
    ],
    "correct": 0
  },
  {
    "question": "28A. Zatrzymanemu przysługuje prawo do skorzystania z pomocy adwokata lub radcy prawnego, w tym do:",
    "answers": [
      " bezpośredniego kontaktu z adwokatem lub radcą prawnym oraz rozmowy z nim",
      " kontaktu z adwokatem wyłącznie w obecności funkcjonariusza Policji prowadzącego czynności",
      " skorzystania z porady prawnej dopiero po przedstawieniu zarzutów przez prokuratora",
      " kontaktu telefonicznego z adwokatem trwającego nie dłużej niż 5 minut"
    ],
    "correct": 0
  },
  {
    "question": "28B. Jeżeli osoba zatrzymana nie włada w wystarczającym stopniu językiem polskim, przysługuje jej prawo do:",
    "answers": [
      " korzystania z bezpłatnej pomocy tłumacza",
      " korzystania z pomocy tłumacza na własny koszt",
      " odmowy udziału w czynnościach do czasu nauczenia się języka polskiego",
      " żądania przeprowadzenia czynności w języku angielskim, niezależnie od narodowości"
    ],
    "correct": 0
  },
  {
    "question": "28C. W kwestii składania wyjaśnień co do przyczyn zatrzymania, osoba zatrzymana ma prawo do:",
    "answers": [
      " złożenia oświadczenia i odmowy złożenia oświadczenia",
      " odmowy złożenia oświadczenia wyłącznie za zgodą prokuratora",
      " złożenia oświadczenia tylko w obecności psychologa",
      " zachowania milczenia, pod warunkiem przyznania się do winy"
    ],
    "correct": 0
  },
  {
    "question": "28D. Po zakończeniu czynności zatrzymania i sporządzeniu dokumentacji, zatrzymanemu przysługuje prawo do:",
    "answers": [
      " otrzymania odpisu protokołu zatrzymania",
      " wglądu do protokołu zatrzymania bez prawa otrzymania jego kopii",
      " otrzymania kserokopii notatników służbowych policjantów dokonujących zatrzymania",
      " wykonania zdjęcia protokołu własnym telefonem komórkowym"
    ],
    "correct": 0
  },
  {
    "question": "28E. W przypadku zatrzymania obywatela państwa obcego, przysługuje mu prawo do nawiązania kontaktu z urzędem konsularnym lub przedstawicielstwem dyplomatycznym, a także do:",
    "answers": [
      " zawiadomienia tego urzędu o zatrzymaniu",
      " natychmiastowego zwolnienia za poręczeniem ambasadora",
      " żądania przekazania go organom ścigania jego kraju w ciągu 24 godzin",
      " odmowy poddania się polskiemu prawu karnemu na zasadzie immunitetu turystycznego"
    ],
    "correct": 0
  },
  {
    question: "29. Rodzaje mandatów karnych to:",
    answers: [
      "mandat karny kredytowany, gotówkowy oraz zaoczny",
      "mandat karny terminowy, bezgotówkowy oraz administracyjny",
      "mandat karny zwykły, nadzwyczajny oraz skarbowy",
      "mandat karny uproszczony, procesowy oraz sądowy"
    ],
    correct: 0
  },
  {
    question: "30. Policjant Wydziału Ruchu Drogowego zatrzymał do kontroli drogowej poza obszarem zabudowanym obywatela Ukrainy przebywającego czasowo na terytorium RP, który przekroczył dozwoloną prędkość o 25 km/h. Policjant w tej sytuacji może nałożyć mandat karny:",
    answers: [
      "gotówkowy",
      "kredytowany",
      "zaoczny",
      "administracyjny"
    ],
    correct: 0
  },
  {
    question: "31A. Policja ma prawo zatrzymać osobę ujętą na gorącym uczynku popełnienia wykroczenia lub bezpośrednio potem, jeżeli:",
    answers: [
      "zachodzą podstawy do zastosowania wobec niej postępowania przyspieszonego",
      "osoba ta odmówiła przyjęcia mandatu karnego, posiadając przy sobie dokument tożsamości",
      "wykroczenie jest zagrożone karą nagany",
      "sprawca wyraził skruchę, ale nie posiada przy sobie gotówki na opłacenie mandatu"
    ],
    correct: 0
  },
  {
    question: "31B. Policja ma prawo zatrzymać osobę ujętą na gorącym uczynku popełnienia wykroczenia lub bezpośrednio potem, jeżeli:",
    answers: [
      "nie można ustalić jej tożsamości",
      "sprawca jest osobą niepełnosprawną",
      "wykroczenie zostało popełnione w miejscu publicznym, a sprawca posiada stałe miejsce zamieszkania",
      "sprawca jest nietrzeźwy, ale jego tożsamość została ustalona i przekazano go pod opiekę rodziny"
    ],
    correct: 0
  },
  {
    question: "32. Sprawca wykroczenia, który został zatrzymany przez Policję, ma prawo wnieść zażalenie w celu zbadania zasadności i legalności tej czynności do:",
    answers: [
      "sądu (sądu rejonowego)",
      "prokuratora rejonowego",
      "komendanta powiatowego (miejskiego) Policji",
      "wojewody właściwego ze względu na miejsce zatrzymania"
    ],
    correct: 0
  },
  {
    question: "33. W razie odmowy przyjęcia mandatu karnego przez sprawcę wykroczenia, policjant musi:",
    answers: [
      "wystąpić do sądu z wnioskiem o ukaranie",
      "zatrzymać sprawcę do czasu uiszczenia grzywny",
      "nałożyć mandat karny w podwójnej wysokości",
      "pouczyć sprawcę i odstąpić od dalszych czynności prawnych"
    ],
    correct: 0
  },
  {
    question: "34. Jeżeli mandat karny kredytowany nałożył policjant, to sprawca wykroczenia powinien uiścić grzywnę na rachunek bankowy:",
    answers: [
      "w terminie 7 dni od daty przyjęcia mandatu",
      "w terminie 14 dni od daty przyjęcia mandatu",
      "w terminie 30 dni od daty uprawomocnienia się mandatu",
      "niezwłocznie, nie później niż w ciągu 48 godzin"
    ],
    correct: 0
  },
  {
    question: "35. Mandat karny zaoczny staje się prawomocny z chwilą:",
    answers: [
      "uiszczenia uprawnionemu organowi grzywny we wskazanym terminie",
      "pokwitowania jego odbioru przez sprawcę",
      "wystawienia mandatu przez funkcjonariusza",
      "upływu 7 dni od daty wystawienia, niezależnie od wpłaty"
    ],
    correct: 0
  },
  {
    question: "36. Prawomocny mandat karny kredytowany może uchylić:",
    answers: [
      "sąd właściwy do rozpoznania sprawy, na którego obszarze działania została nałożona grzywna",
      "prokurator rejonowy nadzorujący jednostkę Policji, która nałożyła mandat",
      "komendant wojewódzki Policji w drodze decyzji administracyjnej",
      "wojewoda w trybie nadzoru nad postępowaniem mandatowym"
    ],
    correct: 0
  },
  {
    question: "37. Prawomocny mandat karny (niezależnie od rodzaju) może uchylić:",
    answers: [
      "sąd właściwy do rozpoznania sprawy, na którego obszarze działania została nałożona grzywna",
      "organ wyższego rzędu nad organem mandatowym (np. Komendant Główny Policji)",
      "Samorządowe Kolegium Odwoławcze",
      "Rzecznik Praw Obywatelskich na wniosek ukarane"
    ],
    correct: 0
  },
  {
    question: "38. Przeszukania zamieszkałych pomieszczeń:",
    answers: [
      "można dokonać w porze nocnej tylko w wypadkach niecierpiących zwłoki",
      "nie można dokonać w porze nocnej pod żadnym warunkiem",
      "można dokonać w porze nocnej w każdej sprawie o przestępstwo ścigane z urzędu",
      "można dokonać w porze nocnej tylko za pisemną zgodą właściciela lokalu"
    ],
    correct: 0
  },
  {
    question: "39A. Przeszukania osoby dokonuje się m.in. w celu znalezienia rzeczy mogących stanowić dowód w sprawie lub podlegających zajęciu w postępowaniu karnym, jeżeli:",
    answers: [
      "istnieją uzasadnione podstawy do przypuszczenia, że osoba może je posiadać",
      "osoba ta była karana w przeszłości, nawet jeśli nie ma związku z bieżącą sprawą",
      "osoba ta znajduje się w miejscu publicznym po godzinie 22:00",
      "policjant wykonuje rutynową kontrolę drogową bez uzasadnionego podejrzenia"
    ],
    correct: 0
  },
  {
    question: "39B. Przeszukania osoby i odzieży na niej należy dokonywać:",
    answers: [
      "w miarę możności za pośrednictwem osoby tej samej płci",
      "zawsze za pośrednictwem osoby tej samej płci, bez żadnych wyjątków",
      "wyłącznie w obecności lekarza lub biegłego",
      "zawsze w obecności dwóch świadków przybranych"
    ],
    correct: 0
  },
  {
    question: "40A. Prawomocny mandat karny podlega niezwłocznie uchyleniu, jeżeli grzywnę nałożono na osobę, która popełniła czyn zabroniony:",
    answers: [
      "przed ukończeniem 17 lat",
      "przed ukończeniem 18 lat, ale posiadała już prawo jazdy",
      "przed ukończeniem 21 lat, jeżeli sprawca jest uczniem lub studentem",
      "w stanie po użyciu alkoholu, co wyłącza postępowanie mandatowe"
    ],
    correct: 0
  },
  {
    question: "40B. Prawomocny mandat karny podlega uchyleniu, jeżeli sprawca nie popełnił wykroczenia, ponieważ działał w obronie koniecznej, czyli:",
    answers: [
      "odpierał bezpośredni bezprawny zamach na jakiekolwiek dobro chronione prawem",
      "działał w celu uchylenia bezpośredniego niebezpieczeństwa grożącego dobru chronionemu prawem, jeżeli niebezpieczeństwa nie można było inaczej uniknąć",
      "działał pod wpływem błędu co do oceny sytuacji, usprawiedliwionego okolicznościami",
      "działał na rozkaz przełożonego, który był zobowiązany wykonać"
    ],
    correct: 0
  },
  {
    question: "40C. Prawomocny mandat karny podlega uchyleniu, jeżeli sprawca nie popełnił wykroczenia, ponieważ działał w stanie wyższej konieczności, tzn. w celu uchylenia bezpośredniego niebezpieczeństwa grożącego dobru chronionemu prawem, jeżeli:",
    answers: [
      "niebezpieczeństwa nie można inaczej uniknąć, a dobro poświęcone nie przedstawia wartości oczywiście większej niż dobro ratowane",
      "niebezpieczeństwo zostało wywołane przez samego sprawcę, ale nieumyślnie",
      "dobro poświęcone przedstawia wartość równą lub wyższą niż dobro ratowane",
      "sprawca działał w obronie własnej czci lub nietykalności cielesnej"
    ],
    correct: 0
  },
  {
    question: "40D. Prawomocny mandat karny podlega uchyleniu, jeżeli sprawca nie popełnił wykroczenia z powodu niepoczytalności, co oznacza, że:",
    answers: [
      "z powodu choroby psychicznej, upośledzenia umysłowego lub innego zakłócenia czynności psychicznych nie mógł w czasie czynu rozpoznać jego znaczenia lub pokierować swoim postępowaniem",
      "znajdował się w stanie nietrzeźwości, który ograniczał jego zdolność postrzegania",
      "działał pod wpływem silnego wzburzenia usprawiedliwionego okolicznościami",
      "nie znał przepisów prawa, gdyż te uległy zmianie w ciągu ostatnich 30 dni"
    ],
    correct: 0
  },
  {
    question: "41A. W przypadku zatrzymania osoby ujętej na gorącym uczynku popełnienia wykroczenia, czas zatrzymania liczy się od chwili:",
    answers: [
      "jej ujęcia (faktycznego pozbawienia wolności)",
      "przywiezienia jej do jednostki Policji",
      "rozpoczęcia sporządzania protokołu zatrzymania",
      "osadzenia jej w pomieszczeniu dla osób zatrzymanych (PDOZ)"
    ],
    correct: 0
  },
  {
    question: "41B. Czas zatrzymania osoby ujętej na gorącym uczynku popełnienia wykroczenia co do zasady nie może przekroczyć:",
    answers: [
      "24 godzin",
      "48 godzin",
      "72 godzin",
      "12 godzin"
    ],
    correct: 0
  },
  {
    question: "41C. Czas zatrzymania osoby ujętej na gorącym uczynku popełnienia wykroczenia, gdy zachodzą podstawy do zastosowania wobec niej postępowania przyspieszonego, nie może przekroczyć:",
    answers: [
      "48 godzin",
      "24 godzin",
      "72 godzin",
      "5 dni"
    ],
    correct: 0
  },
  {
    question: "42. Jeżeli środek oddziaływania wychowawczego (np. pouczenie) jest niewystarczający, policjant wobec sprawcy wykroczenia:",
    answers: [
      "nakłada grzywnę w drodze mandatu karnego albo kieruje wniosek o ukaranie do sądu",
      "stosuje karę aresztu do 14 dni w trybie administracyjnym",
      "stosuje ponownie środek oddziaływania wychowawczego, ale w formie pisemnej nagany",
      "zatrzymuje sprawcę do wyjaśnienia na okres 24 godzin bez sporządzania dokumentacji"
    ],
    correct: 0
  },
  {
    question: "43. Do stopni policyjnych w korpusie podoficerów Policji należą:",
    answers: [
      "sierżant, starszy sierżant, sierżant sztabowy",
      "posterunkowy, starszy posterunkowy, sierżant",
      "młodszy sierżant, sierżant, starszy sierżant",
      "sierżant, starszy sierżant, młodszy aspirant"
    ],
    correct: 0
  },
  {
    question: "44. Zgodnie z ustawą o Policji, w strukturze stopni policyjnych rozróżniamy następujące korpusy:",
    answers: [
      "szeregowych, podoficerów, aspirantów, oficerów młodszych, oficerów starszych oraz generałów",
      "szeregowych, podoficerów, chorążych, oficerów młodszych i starszych",
      "posterunkowych, sierżantów, aspirantów, oficerów i generałów",
      "kadetów, szeregowych, podoficerów, aspirantów i oficerów"
    ],
    correct: 0
  },
  {
    question: "45. Termin \"organizacja hierarchiczna\" użyty w przepisach policyjnych oznacza stan wewnętrznego zorganizowania Policji w systemie podporządkowania, a także:",
    answers: [
      "wzajemnych uprawnień i obowiązków organów Policji oraz policjantów i pracowników Policji",
      "wyłącznej odpowiedzialności karnej przełożonych za decyzje podwładnych",
      "obowiązku wykonywania każdego rozkazu, nawet jeśli prowadzi on do popełnienia przestępstwa",
      "podziału terytorialnego kraju na rejony służbowe i rewiry dzielnicowych"
    ],
    correct: 0
  },
  {
    question: "46. Zgodnie z przepisami o organizacji jednostek Policji, termin \"komórka organizacyjna\" oznacza:",
    answers: [
      "wyodrębnioną część struktury organizacyjnej (np. wydział, sekcja, zespół)",
      "jednostkę organizacyjną Policji posiadającą własny budżet (np. KWP)",
      "samodzielny patrol pełniący służbę w terenie",
      "pomieszczenie przeznaczone do pełnienia służby dyżurnej"
    ],
    correct: 0
  },
  {
    question: "47A. Zgodnie z zarządzeniem w sprawie funkcjonowania organizacji hierarchicznej w Policji, organizacja ta ma na celu zapewnienie:",
    answers: [
      "jednolitości, sprawności, szybkości, ekonomiczności i efektywności czynności służbowych",
      "całkowitej kontroli nad życiem prywatnym funkcjonariuszy poza godzinami służby",
      "możliwości dowolnego dobierania podwładnych przez przełożonych bez względu na ich kompetencje",
      "maksymalizacji biurokracji w celu dokładnego dokumentowania każdego ruchu policjanta"
    ],
    correct: 0
  },
  {
    question: "47B. Organizacja hierarchiczna w Policji ma na celu zapewnienie zdolności struktur organizacyjnych Policji do:",
    answers: [
      "działań uporządkowanych",
      "działań spontanicznych i improwizowanych",
      "konkurowania między wydziałami o lepsze wyniki statystyczne",
      "samodzielnego kreowania polityki karnej państwa"
    ],
    correct: 0
  },
  {
    question: "47C. Organizacja hierarchiczna w Policji ma na celu zapewnienie ustalenia odpowiedzialności indywidualnej w przypadku naruszenia prawa, bezczynności pomimo obowiązku działania albo:",
    answers: [
      "wykonania zadań służbowych w sposób wadliwy",
      "wykonania zadań służbowych zgodnie z procedurą, ale bez osiągnięcia zamierzonego efektu",
      "skorzystania z przysługującego prawa do urlopu wypoczynkowego w terminie niewygodnym dla przełożonego",
      "odmowy wykonania rozkazu, który prowadziłby do popełnienia przestępstwa"
    ],
    correct: 0
  },
  {
    question: "48. Termin \"przełożony\", użyty w zarządzeniu w sprawie funkcjonowania organizacji hierarchicznej w Policji, oznacza policjanta lub pracownika Policji uprawnionego do kierowania przebiegiem służby lub pracy innego policjanta lub pracownika Policji:",
    answers: [
      "z racji zajmowanego stanowiska albo na podstawie odrębnego przepisu lub upoważnienia",
      "wyłącznie z racji posiadania wyższego stopnia policyjnego",
      "wyłącznie z racji posiadania dłuższego stażu służby",
      "na podstawie nieformalnej umowy między funkcjonariuszami"
    ],
    correct: 0
  },
  {
    question: "49A. Zgodnie z regulaminem musztry, policjant oddaje honory osobom cywilnym, takim jak Prezydent RP, Prezes Rady Ministrów oraz:",
    answers: [
      "Marszałkowie Sejmu i Senatu",
      "wszyscy posłowie i senatorowie",
      "wojewodowie i starostowie",
      "prezesi sądów okręgowych i apelacyjnych"
    ],
    correct: 0
  },
  {
    question: "49B. Zgodnie z regulaminem musztry, policjant oddaje honory Ministrowi:",
    answers: [
      "Spraw Wewnętrznych",
      "Sprawiedliwości",
      "Obrony Narodowej (jeśli nie występuje w mundurze)",
      "Finansów"
    ],
    correct: 0
  },
  {
    question: "50. Zgodnie z zasadami organizacji hierarchicznej w Policji, przedstawienie własnych spraw przełożonemu odbywa się poprzez:",
    answers: [
      "zachowanie drogi służbowej",
      "bezpośrednie wystąpienie do Komendanta Głównego Policji z pominięciem bezpośrednich przełożonych",
      "złożenie anonimowego wniosku do skrzynki skarg i wniosków",
      "kontakt z przełożonym wyższego szczebla za pośrednictwem mediów społecznościowych"
    ],
    correct: 0
  },
  {
    question: "51A. Policjant może pominąć drogę służbową w przypadku uzyskania informacji mogących świadczyć o popełnieniu przez innego policjanta lub pracownika Policji:",
    answers: [
      "przestępstwa ściganego z oskarżenia publicznego lub przestępstwa skarbowego",
      "wykroczenia drogowego zagrożonego jedynie mandatem karnym",
      "przewinienia dyscyplinarnego mniejszej wagi",
      "naruszenia zasad etykiety towarzyskiej"
    ],
    correct: 0
  },
  {
    question: "51B. Drogę służbową można pominąć, przekazując odpowiednio kolejnemu wyższemu przełożonemu informacje o naruszeniu dyscypliny służbowej, finansów publicznych lub zasad etyki zawodowej przez:",
    answers: [
      "bezpośredniego przełożonego",
      "podwładnego lub kolegę z patrolu",
      "pracownika cywilnego z innej komórki organizacyjnej",
      "funkcjonariusza innej służby mundurowej"
    ],
    correct: 0
  },
  {
    question: "51C. W sprawach niecierpiących zwłoki (innych niż naruszenia dyscypliny przez przełożonego) można pominąć drogę służbową, jednakże o fakcie tym należy:",
    answers: [
      "niezwłocznie poinformować pominiętego przełożonego",
      "poinformować pominiętego przełożonego w terminie 7 dni",
      "nie informować nikogo, aby nie generować zbędnej biurokracji",
      "sporządzić notatkę urzędową wyłącznie do akt własnych"
    ],
    correct: 0
  },
  {
    question: "51D. Drogę służbową można pominąć przekazując do Biura Spraw Wewnętrznych Policji (BSW KGP) spostrzeżenia dotyczące:",
    answers: [
      "spraw z zakresu właściwości rzeczowej tego biura",
      "propozycji zmian w umundurowaniu policjantów",
      "wniosków o przyznanie nagrody rocznej dla wyróżniających się policjantów",
      "skarg na jakość wyposażenia kwaterunkowego jednostki"
    ],
    correct: 0
  },
  {
    question: "52A. Zgodnie z regulaminem musztry, umundurowanemu policjantowi zabrania się noszenia ozdób, z wyjątkiem niezbędnych rzeczy osobistych, do których zalicza się:",
    answers: [
      "zegarek na pasku w kolorze czarnym albo na bransolecie w kolorze srebrnym lub złotym oraz obrączkę",
      "zegarek na pasku w dowolnym kolorze oraz sygnet rodowy",
      "bransoletkę medyczną w kolorze czerwonym oraz łańcuszek z krzyżykiem noszony na wierzchu munduru",
      "smartwatch w jaskrawym kolorze oraz pamiątkowy pierścień"
    ],
    correct: 0
  },
  {
    question: "52B. W przypadku policjantów-kobiet, regulamin musztry dopuszcza (jako wyjątek od zakazu noszenia ozdónoszenie biżuterii w postaci:",
    answers: [
      "niedużego pierścionka i małych kolczyków lub klipsów",
      "dużych kolczyków kół oraz naszyjnika z pereł",
      "bransoletki na kostce nogi oraz widocznego łańcuszka na szyi",
      "dwóch pierścionków na każdej dłoni oraz kolczyka w nosie"
    ],
    correct: 0
  },
  {
    question: "52C. Zgodnie z regulaminem musztry, umundurowanemu policjantowi zabrania się noszenia lub eksponowania elementów naruszających powagę munduru, w szczególności:",
    answers: [
      "reklamówek i siatek na zakupy, okularów w jaskrawych oprawkach oraz widocznego tatuażu",
      "teczki na dokumenty w kolorze czarnym, okularów przeciwsłonecznych w czarnych oprawkach oraz plecaka taktycznego",
      "parasola w kolorze czarnym, rękawiczek skórzanych oraz szalika w kolorze granatowym",
      "telefonu komórkowego w etui w kolorze czarnym przypiętego do pasa"
    ],
    correct: 0
  },
  {
    question: "52D. W kwestii fryzury policjantów-mężczyzn, regulamin musztry stanowi, że włosy powinny być:",
    answers: [
      "krótko ostrzyżone, przy czym dopuszcza się noszenie krótkiego i schludnego zarostu",
      "całkowicie zgolone, a noszenie zarostu jest zabronione",
      "dowolnej długości, pod warunkiem że są czyste i zadbane",
      "spięte w kucyk, jeżeli ich długość przekracza linię kołnierza"
    ],
    correct: 0
  },
  {
    question: "52E. W przypadku policjantów-kobiet, jeżeli włosy są dłuższe niż do ramion, powinny być one na czas wykonywania zadań służbowych:",
    answers: [
      "krótko upięte lub związane",
      "rozpuszczone, ale starannie uczesane",
      "zaplecione w warkocz sięgający pasa",
      "schowane pod czapką służbową bez konieczności wiązania"
    ],
    correct: 0
  },
  {
    question: "52F. Zgodnie z regulaminem musztry, umundurowanemu policjantowi zabrania się:",
    answers: [
      "noszenia piercingu, intensywnego makijażu oraz malowanych paznokci",
      "noszenia delikatnego makijażu dziennego podkreślającego urodę",
      "używania bezbarwnego lakieru do paznokci",
      "noszenia soczewek kontaktowych korygujących wzrok"
    ],
    correct: 0
  },
  {
    question: "53. Dokumentem regulującym musztrę w Policji jest:",
    answers: [
      "Zarządzenie Nr 7 Komendanta Głównego Policji z dnia 1 marca 2013 r.",
      "Ustawa z dnia 6 kwietnia 1990 r. o Policji",
      "Rozporządzenie Ministra Spraw Wewnętrznych i Administracji w sprawie umundurowania policjantów",
      "Zarządzenie Nr 30 Komendanta Głównego Policji z dnia 16 grudnia 2013 r."
    ],
    correct: 0
  },
  {
    question: "54. Dokumentem regulującym funkcjonowanie organizacji hierarchicznej w Policji jest:",
    answers: [
      "Zarządzenie Nr 30 Komendanta Głównego Policji z dnia 16 grudnia 2013 r.",
      "Zarządzenie Nr 7 Komendanta Głównego Policji z dnia 1 marca 2013 r.",
      "Kodeks Etyki Zawodowej Policjanta",
      "Ustawa z dnia 24 maja 2013 r. o środkach przymusu bezpośredniego i broni palnej"
    ],
    correct: 0
  },
  {
    question: "55. Które z więzi i powiązań w Policji są uznawane za dominujące i wynikające ze specyfiki formacji zmilitaryzowanej?",
    answers: [
      "więź zależności podwładnego od przełożonego (zależność służboworaz więź stanowiska pracy (powiązanie ze strukturą hierarchiczną)",
      "więź koleżeńska oparta na wspólnym spędzaniu czasu wolnego oraz więź środowiskowa",
      "więź polityczna wynikająca z poglądów funkcjonariuszy oraz więź wyznaniowa",
      "więź ekonomiczna wynikająca z systemu wynagrodzeń oraz więź socjalna"
    ],
    correct: 0
  },
  {
    question: "56A. Do podstawowych zadań Policji należy m.in. ochrona życia i zdrowia ludzi oraz mienia przed:",
    answers: [
      "bezprawnymi zamachami naruszającymi te dobra",
      "skutkami klęsk żywiołowych (zadanie wyłączne Straży Pożarnej)",
      "zagrożeniami wynikającymi z niewypłacalności pracodawcy",
      "atakami cybernetycznymi na serwery banków komercyjnych (zadanie wyłączne banków)"
    ],
    correct: 0
  },
  {
    question: "56B. Do zadań Policji należy ochrona obiektów stanowiących siedziby członków Rady Ministrów, z ustawowym wyłączeniem obiektów służących:",
    answers: [
      "Ministrowi Obrony Narodowej i Ministrowi Sprawiedliwości",
      "Ministrowi Spraw Zagranicznych i Ministrowi Finansów",
      "Prezesowi Rady Ministrów i Wiceprezesom",
      "Ministrowi Aktywów Państwowych i Ministrowi Klimatu"
    ],
    correct: 0
  },
  {
    question: "56C. W zakresie bezpieczeństwa w komunikacji, do zadań Policji należy ochrona bezpieczeństwa i porządku publicznego w ruchu drogowym oraz:",
    answers: [
      "na wodach przeznaczonych do powszechnego korzystania",
      "w międzynarodowej przestrzeni powietrznej",
      "na terenie zamkniętych bocznic kolejowych należących do podmiotów prywatnych",
      "w podziemnych wyrobiskach górniczych"
    ],
    correct: 0
  },
  {
    question: "56D. Policja prowadzi zbiory danych zawierające informacje gromadzone przez uprawnione organy o wynikach analizy kwasu deoksyrybonukleinowego (DNoraz o:",
    answers: [
      "odciskach linii papilarnych osób i niezidentyfikowanych śladach linii papilarnych z miejsc przestępstw",
      "stanie majątkowym osób podejrzanych o wykroczenia",
      "historii chorób psychicznych wszystkich obywateli posiadających prawo jazdy",
      "bilingach rozmów telefonicznych wszystkich abonentów sieci komórkowych"
    ],
    correct: 0
  },
  {
    question: "56E. Do podstawowych zadań Policji należy nadzór nad:",
    answers: [
      "specjalistycznymi uzbrojonymi formacjami ochronnymi w zakresie określonym w odrębnych przepisach",
      "działalnością detektywistyczną w zakresie spraw rozwodowych",
      "strażami gminnymi i miejskimi w zakresie gospodarki finansowej",
      "Wojskami Obrony Terytorialnej w czasie pokoju"
    ],
    correct: 0
  },
  {
    question: "57. Policja składa się z następujących rodzajów służb:",
    answers: [
      "kryminalnej, śledczej, spraw wewnętrznych, prewencyjnej, kontrterrorystycznej oraz wspomagającej",
      "kryminalnej, prewencyjnej, administracyjnej, ruchu drogowego i logistycznej",
      "operacyjnej, dochodzeniowej, prewencyjnej, specjalnej i szkoleniowej",
      "wywiadowczej, śledczej, prewencyjnej, sądowej i technicznej"
    ],
    correct: 0
  },
  {
    question: "58. Szczegółowy zakres zadań i zasady organizacji policji sądowej określa w drodze rozporządzenia:",
    answers: [
      "minister właściwy do spraw wewnętrznych w porozumieniu z ministrem właściwym do spraw sprawiedliwości",
      "Minister Sprawiedliwości w porozumieniu z Komendantem Głównym Policji",
      "Prezes Rady Ministrów na wniosek Komendanta Głównego Policji",
      "Komendant Główny Policji w drodze zarządzenia"
    ],
    correct: 0
  },
  {
    question: "59A. Wskaż zdanie fałszywe dotyczące podziału przestępstw w Kodeksie karnym:",
    answers: [
      "Zbrodnię można popełnić także nieumyślnie.",
      "Zbrodnią jest czyn zabroniony zagrożony karą pozbawienia wolności na czas nie krótszy od lat 3 albo karą surowszą.",
      "Występek można popełnić także nieumyślnie, jeżeli ustawa tak stanowi.",
      "Zbrodnię można popełnić tylko umyślnie."
    ],
    correct: 0
  },
  {
    question: "59B. Wskaż zdanie fałszywe dotyczące zatrzymania procesowego osoby podejrzanej przez Policję (zgodnie z KPK):",
    answers: [
      "Policja może przetrzymywać osobę zatrzymaną w celach procesowych przez 7 dni bez postawienia zarzutów.",
      "Zatrzymanego należy natychmiast zwolnić, gdy ustanie przyczyna zatrzymania.",
      "Zatrzymanego należy zwolnić, jeżeli w ciągu 48 godzin od chwili zatrzymania nie zostanie on przekazany do dyspozycji sądu wraz z wnioskiem o zastosowanie tymczasowego aresztowania.",
      "Zatrzymanemu przysługuje prawo do złożenia zażalenia na zatrzymanie do sądu."
    ],
    correct: 0
  },
  {
    question: "59C. Wskaż zdanie fałszywe dotyczące stosunku służbowego policjanta (zgodnie z Ustawą o Policji):",
    answers: [
      "Służbę w Policji może pełnić osoba nieposiadająca obywatelstwa polskiego, o ile posiada Kartę Polaka.",
      "Policjantem może być obywatel polski o nieposzlakowanej opinii.",
      "Mianowanie na stanowisko służbowe jest uzależnione od posiadania odpowiedniego wykształcenia i kwalifikacji zawodowych.",
      "Policjant w toku wykonywania czynności służbowych ma obowiązek respektowania godności ludzkiej oraz przestrzegania i ochrony praw człowieka."
    ],
    correct: 0
  },
  {
    question: "59D. Wskaż zdanie fałszywe dotyczące zasad użycia środków przymusu bezpośredniego (zgodnie z Ustawą o ŚPB i BP):",
    answers: [
      "Policjant może używać środków przymusu bezpośredniego w celu wymierzenia kary sprawcy wykroczenia.",
      "Środków przymusu bezpośredniego używa się lub wykorzystuje się je w sposób niezbędny do osiągnięcia celów tego użycia lub wykorzystania, proporcjonalnie do stopnia zagrożenia.",
      "Użycie środków przymusu bezpośredniego powinno wyrządzić możliwie najmniejszą szkodę.",
      "Policjant odstępuje od użycia środków przymusu bezpośredniego, gdy cel ich użycia został osiągnięty."
    ],
    correct: 0
  },
  {
    question: "59E. Wskaż zdanie fałszywe dotyczące przeszukania (zgodnie z KPK):",
    answers: [
      "Przeszukania osoby musi zawsze dokonywać osoba tej samej płci, nawet jeśli zwłoka groziłaby bezpośrednim zagrożeniem dla życia policjanta.",
      "Przeszukania osoby i odzieży na niej należy dokonywać w miarę możności za pośrednictwem osoby tej samej płci.",
      "Przeszukania zamieszkałych pomieszczeń można dokonać w porze nocnej (22:00–6:00) w wypadkach niecierpiących zwłoki.",
      "Podczas przeszukania ma prawo być obecna osoba, u której dokonuje się przeszukania, oraz osoba przybrana przez prowadzącego czynność."
    ],
    correct: 0
  },
  {
    question: "60. Zgodnie z rozporządzeniem MSWiA, umundurowanie policjanta składa się z ubioru:",
    answers: [
      "służbowego, wyjściowego, galowego i ćwiczebnego",
      "służbowego, polowego, galowego i specjalnego",
      "patrolowego, wizytowego, galowego i taktycznego",
      "codziennego, wyjściowego, uroczystego i treningowego"
    ],
    correct: 0
  },
{
"question": "61. Wobec sprawcy wykroczenia policjant:",
"answers": [
"nakłada grzywnę w drodze mandatu karnego albo kieruje wniosek o ukaranie do sądu, jeżeli nie można poprzestać na zastosowaniu środków oddziaływania wychowawczego",
"stosuje wyłącznie pouczenie, jeżeli sprawca przyznał się do winy",
"ma obowiązek nałożyć mandat karny w każdej sytuacji, gdy doszło do naruszenia prawa",
"dokonuje zatrzymania administracyjnego na 24 godziny w celu wyjaśnienia sprawy"
],
"correct": 0
},
{
"question": "62A. Zgodnie z regulaminem musztry, umundurowanemu policjantowi zabrania się noszenia ozdób, z wyjątkiem niezbędnych rzeczy osobistych, do których zalicza się:",
"answers": [
"zegarek na pasku w kolorze czarnym albo na bransolecie w kolorze srebrnym lub złotym oraz obrączkę",
"zegarek na pasku w dowolnym kolorze pasującym do munduru oraz sygnet",
"łańcuszek na szyi noszony na wierzchu munduru oraz bransoletkę z grupy krwi",
"smartwatch w jaskrawym kolorze oraz spinki do mankietów w kształcie odznaki"
],
"correct": 0
},
{
"question": "62B. Umundurowanemu policjantowi zabrania się noszenia lub eksponowania elementów naruszających powagę munduru, w szczególności:",
"answers": [
"reklamówek i siatek na zakupy oraz okularów w jaskrawych oprawkach",
"teczki na dokumenty w kolorze czarnym oraz parasola w kolorze czarnym",
"plecaka w kolorze czarnym bez widocznych napisów",
"okularów przeciwsłonecznych w klasycznych, ciemnych oprawkach"
],
"correct": 0
},
{
"question": "62C. W zakresie wyglądu zewnętrznego, umundurowanemu policjantowi zabrania się noszenia:",
"answers": [
"widocznego tatuażu, piercingu oraz malowanych paznokci",
"soczewek kontaktowych korygujących wzrok",
"krótkiego i schludnego zarostu (w przypadku policjantów-mężczyzn)",
"obrączki ślubnej na serdecznym palcu"
],
"correct": 0
},
{
"question": "63A. Policjant jest obowiązany oddawać honory przedstawicielom władz państwowych, do których zalicza się m.in.:",
"answers": [
"Prezydenta Rzeczypospolitej Polskiej, Marszałków Sejmu i Senatu oraz Prezesa Rady Ministrów",
"wszystkich posłów i senatorów oraz ministrów wszystkich resortów",
"wojewodów, starośtów oraz prezydentów miast",
"Rzecznika Praw Obywatelskich oraz Prezesa Najwyższej Izby Kontroli"
],
"correct": 0
},
{
"question": "63B. Policjant jest obowiązany oddawać honory przełożonym, starszym i równym stopniem, a także:",
"answers": [
"fladze państwowej podczas jej podnoszenia, sztandarom policyjnym i wojskowym oraz w czasie uroczystości pogrzebowych z asystą honorową",
"fladze Unii Europejskiej oraz fladze NATO w każdej sytuacji",
"godłu państwowemu zawieszonemu w pomieszczeniach służbowych",
"każdemu napotkanemu funkcjonariuszowi innej służby mundurowej (np. Straży Miejskiej)"
],
"correct": 0
},
{
"question": "64A. Do podstawowych zadań Policji należy ochrona bezpieczeństwa i porządku publicznego, w tym zapewnienie spokoju w miejscach publicznych oraz:",
"answers": [
"w środkach publicznego transportu i komunikacji publicznej, w ruchu drogowym i na wodach przeznaczonych do powszechnego korzystania",
"na terenie prywatnych posesji ogrodzonych, bez zgody właściciela",
"w przestrzeni powietrznej RP oraz na morzu terytorialnym (zadania wyłączne Sił Powietrznych i Marynarki Wojennej)",
"w sieci Internet w zakresie cenzurowania treści powszechnie dostępnych"
],
"correct": 0
},
{
"question": "64B. Do zadań Policji należy prowadzenie działań kontrterrorystycznych w rozumieniu ustawy o działaniach antyterrorystycznych oraz nadzór nad:",
"answers": [
"specjalistycznymi uzbrojonymi formacjami ochronnymi w zakresie określonym w odrębnych przepisach",
"agencjami detektywistycznymi w zakresie spraw cywilnych",
"strażami gminnymi i miejskimi w zakresie ich budżetowania",
"ochotniczymi strażami pożarnymi w zakresie gotowości bojowej"
],
"correct": 0
},
{
"question": "64C. Do zadań Policji należy ochrona obiektów stanowiących siedziby członków Rady Ministrów, z wyłączeniem obiektów służących:",
"answers": [
"Ministrowi Obrony Narodowej i Ministrowi Sprawiedliwości",
"Ministrowi Spraw Zagranicznych i Ministrowi Finansów",
"Wiceprezesom Rady Ministrów",
"Ministrowi właściwemu do spraw wewnętrznych"
],
"correct": 0
},
{
"question": "65. Zgodnie z ustawą o Policji, formacja ta składa się z następujących rodzajów służb:",
"answers": [
"kryminalnej, śledczej, spraw wewnętrznych, prewencyjnej, kontrterrorystycznej oraz wspomagającej",
"kryminalnej, prewencyjnej, ruchu drogowego, administracyjnej i logistycznej",
"operacyjnej, dochodzeniowej, prewencyjnej, wodnej i lotniczej",
"wywiadowczej, patrolowej, interwencyjnej, dzielnicowych i konwojowej"
],
"correct": 0
},
{
"question": "66. Komendanta Głównego Policji powołuje i odwołuje:",
"answers": [
"Prezes Rady Ministrów na wniosek ministra właściwego do spraw wewnętrznych",
"Prezydent Rzeczypospolitej Polskiej na wniosek Prezesa Rady Ministrów",
"Minister właściwy do spraw wewnętrznych po zasięgnięciu opinii Sejmowej Komisji Administracji i Spraw Wewnętrznych",
"Sejm Rzeczypospolitej Polskiej bezwzględną większością głosów"
],
"correct": 0
},
{
"question": "67. W korpusie oficerów starszych Policji wyróżnia się stopnie:",
"answers": [
"podinspektor, młodszy inspektor, inspektor Policji",
"komisarz, nadkomisarz, podinspektor",
"nadinspektor, generalny inspektor Policji",
"aspirant sztabowy, podkomisarz, komisarz"
],
"correct": 0
},
{
"question": "68. Świętem Policji ustanawia się dzień:",
"answers": [
"24 lipca",
"3 maja",
"11 listopada",
"29 września"
],
"correct": 0
},
{
"question": "69A. Zgodnie z ustawą o Policji, policjantowi przysługują świadczenia pieniężne, takie jak:",
"answers": [
"zasiłek na zagospodarowanie, nagrody oraz zapomogi i nagrody jubileuszowe",
"premia uznaniowa wypłacana co kwartał oraz trzynasta pensja w wysokości 200%",
"dodatek za rozłąkę z rodziną (w każdym przypadku) oraz ryczałt na paliwo prywatne",
"zasiłek dla bezrobotnych po zwolnieniu ze służby (przez pierwsze 3 miesiące)"
],
"correct": 0
},
{
"question": "69B. W katalogu świadczeń pieniężnych przysługujących policjantowi znajdują się m.in.:",
"answers": [
"rekompensata pieniężna za nadgodziny, należności za podróże służbowe i przeniesienia oraz świadczenia związane ze zwolnieniem ze służby",
"dodatek za pracę w warunkach szkodliwych wypłacany przez ZUS",
"bonifikarta na posiłki w restauracjach sieciowych",
"dodatek reprezentacyjny dla każdego funkcjonariusza w służbie stałej"
],
"correct": 0
},
{
"question": "70A. Policjantowi przysługuje nagroda jubileuszowa po 20 latach służby w wysokości:",
"answers": [
"75% miesięcznego uposażenia zasadniczego wraz z dodatkami o charakterze stałym",
"100% miesięcznego uposażenia zasadniczego wraz z dodatkami o charakterze stałym",
"50% miesięcznego uposażenia zasadniczego wraz z dodatkami o charakterze stałym",
"25% miesięcznego uposażenia zasadniczego wraz z dodatkami o charakterze stałym"
],
"correct": 0
},
{
"question": "70B. Policjantowi przysługuje nagroda jubileuszowa po 30 latach służby w wysokości:",
"answers": [
"150% miesięcznego uposażenia zasadniczego wraz z dodatkami o charakterze stałym",
"200% miesięcznego uposażenia zasadniczego wraz z dodatkami o charakterze stałym",
"100% miesięcznego uposażenia zasadniczego wraz z dodatkami o charakterze stałym",
"75% miesięcznego uposażenia zasadniczego wraz z dodatkami o charakterze stałym"
],
"correct": 0
},
{
"question": "70C. Policjantowi przysługuje nagroda jubileuszowa po 40 latach służby w wysokości:",
"answers": [
"300% miesięcznego uposażenia zasadniczego wraz z dodatkami o charakterze stałym",
"250% miesięcznego uposażenia zasadniczego wraz z dodatkami o charakterze stałym",
"400% miesięcznego uposażenia zasadniczego wraz z dodatkami o charakterze stałym",
"500% miesięcznego uposażenia zasadniczego wraz z dodatkami o charakterze stałym"
],
"correct": 0
},
{
"question": "71A. Karą dyscyplinarną wymierzaną policjantowi jest m.in.:",
"answers": [
"nagana oraz zakaz opuszczania wyznaczonego miejsca przebywania",
"upomnienie (ustne lub pisemne)",
"areszt domowy na okres do 7 dni",
"potrącenie 50% uposażenia na okres 3 miesięcy bez orzekania innej kary"
],
"correct": 0
},
{
"question": "71B. Do katalogu kar dyscyplinarnych w Policji należy:",
"answers": [
"ostrzeżenie o niepełnej przydatności do służby na zajmowanym stanowisku oraz wyznaczenie na niższe stanowisko służbowe",
"przeniesienie do innej jednostki w miejscowości odległej o co najmniej 100 km",
"pozbawienie prawa do emerytury policyjnej",
"degradacja o dwa stopnie policyjne"
],
"correct": 0
},
{
"question": "71C. Najsurowszymi karami dyscyplinarnymi przewidzianymi w ustawie o Policji są:",
"answers": [
"obniżenie stopnia oraz wydalenie ze służby",
"zawieszenie w czynnościach służbowych na okres 12 miesięcy",
"pozbawienie odznaki policyjnej i prawa do noszenia munduru",
"areszt wydobywczy"
],
"correct": 0
},
{
"question": "72. Sierżant Jan Kowalski nie poinformował w ustawowym terminie przełożonego o zmianie miejsca zamieszkania, co stanowi naruszenie dyscypliny służbowej. W związku z tym przełożony po przeprowadzeniu postępowania może nałożyć na niego karę:",
"answers": [
"dyscyplinarną",
"porządkową (zgodnie z Kodeksem Pracy)",
"administracyjną (grzywnę)",
"sądową (wyrok w zawieszeniu)"
],
"correct": 0
},
{
"question": "73. Naczelnik Wydziału Kryminalnego wszczął postępowanie dyscyplinarne podwładnemu za zagubienie na służbie radiotelefonu. Działał on zgodnie z prawem, ponieważ naruszeniem dyscypliny służbowej jest w szczególności:",
"answers": [
"utrata przedmiotu stanowiącego wyposażenie służbowe, którego wykorzystanie przez osoby nieuprawnione stworzyło zagrożenie dla porządku publicznego lub bezpieczeństwa powszechnego",
"każde uszkodzenie mienia służbowego, nawet wynikające ze zużycia eksploatacyjnego",
"wyłącznie celowe zniszczenie mienia powierzonego",
"utrata mienia prywatnego w czasie służby"
],
"correct": 0
},
{
"question": "74A. W myśl ustawy o środkach przymusu bezpośredniego i broni palnej, do podmiotów uprawnionych do używania tych środków należą funkcjonariusze:",
"answers": [
"Agencji Bezpieczeństwa Wewnętrznego, Agencji Wywiadu, Centralnego Biura Antykorupcyjnego i Służby Więziennej",
"Ochotniczych Straży Pożarnych podczas akcji gaśniczych",
"Państwowej Straży Pożarnej w zakresie wykonywania czynności ratowniczych",
"Górskiego Ochotniczego Pogotowia Ratunkowego (GOPR)"
],
"correct": 0
},
{
"question": "74B. Ustawa o środkach przymusu bezpośredniego i broni palnej wymienia jako uprawnionych do używania tych środków m.in. strażników:",
"answers": [
"Straży Gminnych (Miejskich), Państwowej Straży Łowieckiej, Państwowej Straży Rybackiej oraz Straży Leśnej",
"prywatnych firm ochrony osób i mienia działających bez koncesji",
"straży sąsiedzkich powołanych uchwałą wspólnoty mieszkaniowej",
"straży rybackiej działającej samodzielnie bez obecności funkcjonariusza Policji"
],
"correct": 0
},
{
"question": "74C. Do podmiotów uprawnionych do używania środków przymusu bezpośredniego i broni palnej należą również:",
"answers": [
"funkcjonariusze Straży Ochrony Kolei (SOK), Straży Marszałkowskiej oraz inspektorzy Inspekcji Transportu Drogowego (ITD)",
"kontrolerzy biletów w komunikacji miejskiej",
"pracownicy socjalni wykonujący czynności w terenie",
"ratownicy medyczni w zespołach ratownictwa medycznego"
],
"correct": 0
},
{
"question": "75. Zgodnie z katalogiem środków przymusu bezpośredniego zawartym w ustawie, środkiem przymusu jest m.in.:",
"answers": [
"pas obezwładniający",
"pas taktyczny",
"pas kulturystyczny",
"pas szturmowy"
],
"correct": 0
},
{
"question": "76. Kajdanek jako środka przymusu bezpośredniego można użyć w przypadkach:",
"answers": [
"określonych w art. 11 ustawy o środkach przymusu bezpośredniego i broni palnej (katalog ustawowy)",
"dowolnych, jeżeli policjant uzna to za stosowne dla wygody konwojowania",
"wyłącznie w przypadku ataku czynnego na funkcjonariusza",
"tylko na wyraźny rozkaz dowódcy akcji"
],
"correct": 0
},
{
"question": "77A. Zgodnie z ustawą o środkach przymusu bezpośredniego, nieletni co do zasady nie może być umieszczony w izbie izolacyjnej na okres dłuższy niż:",
"answers": [
"48 godzin",
"24 godziny",
"72 godziny",
"7 dni"
],
"correct": 0
},
{
"question": "77B. Nieletni, który nie ukończył 14 lat, nie może być umieszczony w izbie izolacyjnej na okres dłuższy niż:",
"answers": [
"12 godzin",
"24 godziny",
"6 godzin",
"48 godzin"
],
"correct": 0
},
{
"question": "78. Cudzoziemiec nie może być umieszczony w pokoju izolacyjnym na okres dłuższy niż:",
"answers": [
"48 godzin",
"24 godziny",
"72 godziny",
"5 dni"
],
"correct": 0
},
{
"question": "79. Decyzję o użyciu lub wykorzystaniu środków przymusu bezpośredniego uprawniony podejmuje:",
"answers": [
"samodzielnie",
"wyłącznie na rozkaz bezpośredniego przełożonego",
"po uzyskaniu zgody prokuratora dyżurnego",
"po konsultacji z oficerem dyżurnym jednostki"
],
"correct": 0
},
{
"question": "80A. Posterunkowy Jan Nowak użył środków przymusu bezpośredniego, w wyniku czego doszło do zranienia osoby. Funkcjonariusz odstąpił od udzielenia pierwszej pomocy, ponieważ:",
"answers": [
"udzielenie tej pomocy może zagrozić życiu, zdrowiu lub bezpieczeństwu uprawnionego lub innej osoby",
"osoba poszkodowana była agresywna werbalnie, choć nie stwarzała fizycznego zagrożenia",
"nie posiadał przy sobie apteczki osobistej",
"uznał, że obrażenia są powierzchowne i nie wymagają interwencji"
],
"correct": 0
},
{
"question": "80B. Uprawniony może odstąpić od udzielenia pierwszej pomocy osobie poszkodowanej w wyniku użycia ŚPB, jeżeli udzielenie tej pomocy:",
"answers": [
"spowodowałoby konieczność zaniechania przez uprawnionego czynności ochronnych wobec osób, ważnych obiektów lub w ramach konwoju",
"spowodowałoby opóźnienie w sporządzeniu notatki urzędowej z przebiegu interwencji",
"wiązałoby się z zabrudzeniem munduru służbowego krwią",
"wymagałoby użycia sprzętu medycznego, którego funkcjonariusz nie potrafi obsłużyć, mimo przeszkolenia"
],
"correct": 0
},
{
"question": "80C. W przypadku odstąpienia od udzielenia pierwszej pomocy (np. ze względu na bezpieczeństwo własne) lub gdy osoba poszkodowana sprzeciwia się udzieleniu tej pomocy, uprawniony ma obowiązek:",
"answers": [
"zapewnić wezwanie kwalifikowanej pierwszej pomocy lub podmiotów świadczących medyczne czynności ratunkowe",
"pozostawić osobę poszkodowaną samą sobie i oddalić się z miejsca zdarzenia",
"wezwać na miejsce przełożonego w celu podjęcia decyzji",
"zmusić osobę poszkodowaną do przyjęcia pomocy przy użyciu siły fizycznej"
],
"correct": 0
},
{
"question": "81. Zgodnie z ustawą o środkach przymusu bezpośredniego i broni palnej, wykorzystanie broni palnej to oddanie strzału z zastosowaniem amunicji penetracyjnej w kierunku:",
"answers": [
"zwierzęcia, przedmiotu lub w innym kierunku niestwarzającym zagrożenia dla osoby",
"osoby, w celu jej obezwładnienia",
"osoby, w celu odparcia bezpośredniego zamachu na życie funkcjonariusza",
"osoby, ale tylko w dolne kończyny"
],
"correct": 0
},
{
"question": "82. Zgodnie z ustawą o środkach przymusu bezpośredniego i broni palnej, użycie broni palnej to oddanie strzału:",
"answers": [
"w kierunku osoby z zastosowaniem amunicji penetracyjnej",
"w powietrze (strzał ostrzegawczy)",
"w kierunku pojazdu w celu jego zatrzymania (przestrzelenie opon)",
"w kierunku agresywnego zwierzęcia"
],
"correct": 0
},
{
"question": "83A. Zgody na użycie lub wykorzystanie środków przymusu bezpośredniego przez pododdział zwarty Policji udzielają co do zasady:",
"answers": [
"Komendant Główny Policji, właściwy miejscowo komendant wojewódzki (Stołeczny) albo osoby przez nich upoważnione",
"Minister Spraw Wewnętrznych i Administracji",
"Wojewoda właściwy ze względu na miejsce działania pododdziału",
"Prokurator Rejonowy nadzorujący dany teren"
],
"correct": 0
},
{
"question": "83B. Zgody na użycie lub wykorzystanie środków przymusu bezpośredniego przez pododdział zwarty może udzielić także jego dowódca, gdy:",
"answers": [
"zwłoka w użyciu tych środków groziłaby bezpośrednim niebezpieczeństwem dla życia lub zdrowia uprawnionego, innej osoby lub mienia albo niebezpieczeństwem zamachu na ważne obiekty",
"pododdział nie posiada łączności z dyżurnym jednostki nadrzędnej",
"tłum zachowuje się głośno i używa wulgaryzmów, ale nie stwarza fizycznego zagrożenia",
"otrzymał taki rozkaz od przedstawiciela władz samorządowych (np. burmistrz"
],
"correct": 0
},
{
"question": "84. Umundurowanie policjantów składa się z ubiorów:",
"answers": [
"służbowego, wyjściowego, galowego i ćwiczebnego",
"służbowego, polowego, wizytowego i specjalnego",
"patrolowego, taktycznego, galowego i codziennego",
"operacyjnego, wyjściowego, reprezentacyjnego i treningowego"
],
"correct": 0
},
{
"question": "85A. Zgodnie z przepisami o umundurowaniu, dystynkcje na elementach takich jak kurtki, płaszcze, swetry, koszule, bluzy ćwiczebne czy kombinezony umieszcza się na:",
"answers": [
"naramiennikach",
"kołnierzach",
"lewym rękawie",
"prawej piersi nad kieszenią"
],
"correct": 0
},
{
"question": "85B. W przypadku czapki gabardynowej, dystynkcje określające stopień policyjny umieszcza się na:",
"answers": [
"taśmie otokowej",
"daszku",
"denku czapki",
"przypince w kształcie orła"
],
"correct": 0
},
{
"question": "85C. Dystynkcje umieszcza się również na berecie noszonym przez policjanta:",
"answers": [
"Centralnego Pododdziału Kontrterrorystycznego Policji „BOA”, samodzielnego pododdziału kontrterrorystycznego Policji i komórki właściwej do spraw minersko-pirotechnicznych",
"służby prewencyjnej pełniącego służbę patrolową",
"służby ruchu drogowego w czasie kierowania ruchem",
"dzielnicowego w trakcie obchodu rejonu służbowego"
],
"correct": 0
},
{
"question": "86A. Policjanci mogą nosić ubiór wyjściowy bez sznura galowego w czasie pełnienia służby w jednostkach organizacyjnych Policji, jeżeli:",
"answers": [
"służbę pełnią w pomieszczeniach biurowych",
"pełnią służbę na stanowisku kierowania (dyżurny)",
"przyjmują interesantów w sprawach skarg i wniosków",
"uczestniczą w odprawie służbowej przed rozpoczęciem patrolu"
],
"correct": 0
},
{
"question": "86B. Policjanci mogą nosić ubiór wyjściowy bez sznura galowego w Komendzie Głównej Policji oraz w szkołach policyjnych i ośrodkach szkolenia, jeżeli:",
"answers": [
"nie występują w szykach zwartych i na placach ćwiczeń",
"występują w poczcie sztandarowym",
"biorą udział w uroczystym apelu",
"uczestniczą w zajęciach z taktyki i technik interwencji"
],
"correct": 0
},
{
"question": "87A. Zgodnie z rozporządzeniem w sprawie rozkładu czasu służby, policjant w zmianowym rozkładzie czasu służby pełni służbę na zmiany trwające po:",
"answers": [
"8 godzin",
"12 godzin",
"24 godziny",
"6 godzin"
],
"correct": 0
},
{
"question": "87B. W szczególnie uzasadnionych przypadkach przełożony właściwy w sprawach osobowych może wprowadzić pełnienie służby w systemie zmianowym na zmiany trwające po:",
"answers": [
"12 godzin na dobę",
"16 godzin na dobę",
"24 godziny na dobę",
"10 godzin na dobę"
],
"correct": 0
},
{
"question": "88A. Służba w niedzielę lub święto, w godzinach zaliczanych do pory nocnej oraz w czasie przekraczającym 40-godzinny tydzień służby nie może być pełniona (zakaz bezwzględny) przez:",
"answers": [
"policjanta-kobietę w ciąży",
"policjanta-kobietę karmiącą dziecko piersią",
"policjanta będącego jedynym opiekunem dziecka do lat 8",
"policjanta wychowującego samotnie dziecko do lat 14"
],
"correct": 0
},
{
"question": "88B. Służba w niedzielę lub święto oraz w godzinach zaliczanych do pory nocnej nie może być pełniona bez zgody policjanta, jeżeli jest on:",
"answers": [
"jedynym opiekunem dziecka do 8 lat lub osoby wymagającej stałej opieki",
"opiekunem dziecka do lat 12, nawet jeśli drugi rodzic nie pracuje",
"opiekunem dziecka do lat 10 uczęszczającego do szkoły podstawowej",
"osobą sprawującą opiekę nad zwierzęciem domowym wymagającym leczenia"
],
"correct": 0
},
{
"question": "88C. Służba w niedzielę lub święto oraz w godzinach zaliczanych do pory nocnej nie może być pełniona bez jej zgody przez:",
"answers": [
"policjanta-kobietę karmiącą dziecko piersią",
"policjanta-kobietę posiadającą dziecko w wieku do lat 15",
"policjanta-kobietę, która wróciła z urlopu macierzyńskiego w ciągu ostatnich 2 lat (bez względu na karmienie)",
"policjanta-kobietę wychowującą dziecko niepełnosprawne powyżej 18 roku życia"
],
"correct": 0
},
{
"question": "89. Zgodnie z rozporządzeniem w sprawie rozkładu czasu służby, policjant może pełnić dyżur domowy nie więcej niż:",
"answers": [
"4 razy w miesiącu, w tym nie więcej niż raz w niedzielę lub święto",
"2 razy w miesiącu, w tym ani razu w niedzielę lub święto",
"8 razy w miesiącu, bez ograniczeń co do dni świątecznych",
"6 razy w miesiącu, w tym maksymalnie 2 razy w weekend"
],
"correct": 0
},
{
"question": "90. Zgodnie z Zasadami etyki zawodowej policjanta, stosunek policjanta do innych policjantów powinien być oparty na przestrzeganiu zasad poprawnego zachowania, poszanowania godności, a także:",
"answers": [
"tolerancji w zakresie nienaruszającym porządku prawnego",
"rywalizacji o wyniki i awanse służbowe",
"fałszywie pojętej solidarności zawodowej ukrywającej błędy kolegów",
"bezwzględnego podporządkowania hierarchicznego w sferze prywatnej"
],
"correct": 0
},
{
"question": "90A. Zgodnie z zarządzeniem nr 805 Komendanta Głównego Policji z dnia 31 grudnia 2003 roku w sprawie ,,Zasad etyki zawodowej policjanta” stosunek policjanta do innych policjantów powinien być oparty na:",
"answers": [
"Przestrzeganiu zasad poprawnego zachowania, poszanowania godności, a także tolerancji w zakresie nienaruszającym porządku prawnego.",
"Bezwzględnego podporządkowania hierarchicznego w sferze prywatnej",
"Ogólnej etyce zawodowej definiowanej osobno przez każdego z policjantów lub pracowników cywilnych",
"Zasadach określonych w Rozporządzeniu o Zasadach Etyki Zawodowej"
],
"correct": 0
},
  {
    question: "91A. Plan konwoju sporządzony przez dowódcę konwoju powinien zawierać m.in. informacje o:",
    answers: [
      "osobach konwojowanych oraz zadaniach dla dowódcy konwoju i konwojentów",
      "numerach PESEL i adresach zamieszkania rodzin konwojentów",
      "numerach seryjnych broni wszystkich policjantów biorących udział w konwoju",
      "jadłospisie przewidzianym dla osób konwojowanych na czas trwania konwoju"
    ],
    correct: 0
  },
  {
    question: "91B.  Plan konwoju powinien określać przebieg trasy konwoju, w tym:",
    answers: [
      "przebieg trasy głównej i zapasowej konwoju oraz środki transportu",
      "wyłącznie przebieg trasy głównej, bez wyznaczania trasy zapasowej",
      "trasę turystyczną umożliwiającą zwiedzanie zabytków w czasie przerw",
      "trasę najkrótszą, bez względu na uwarunkowania bezpieczeństwa i roboty drogowe"
    ],
    correct: 0
  },
  {
    question: "91C.  Plan konwoju musi zawierać informacje dotyczące sytuacji kryzysowych, w tym o:",
    answers: [
      "sposobie postępowania konwojentów w przypadku zaistnienia wydarzenia nadzwyczajnego, wypadku, kolizji lub awarii pojazdu",
      "sposobie udzielania wywiadów przedstawicielom mediów na miejscu zdarzenia",
      "procedurze porzucenia pojazdu konwojowego i oddalenia się w bezpieczne miejsce",
      "konieczności uzyskania zgody prokuratora na wezwanie pomocy drogowej"
    ],
    correct: 0
  },
  {
    question: "91D.  Plan konwoju powinien zawierać informacje o czasie realizacji konwoju, miejscach przerw w konwoju, innych okolicznościach istotnych dla bezpieczeństwa oraz:",
    answers: [
      "sposobie utrzymywania łączności z jednostkami organizacyjnymi Policji znajdującymi się na trasie konwoju",
      "prywatnych numerach telefonów komórkowych konwojentów",
      "częstotliwościach radiowych stacji komercyjnych w celu nasłuchu wiadomości drogowych",
      "sposobie kontaktowania się z rodzinami osób konwojowanych"
    ],
    correct: 0
  },
  {
    question: "92. Zgodnie z \"Zasadami etyki zawodowej policjanta\", w sytuacjach nieuregulowanych przepisami prawa lub nieujętych w zasadach etyki zawodowej, policjant powinien kierować się:",
    answers: [
      "zasadami współżycia społecznego i postępować tak, aby jego działania mogły być przykładem praworządności i prowadziły do pogłębiania społecznego zaufania do Policji",
      " wyłącznie własną intuicją oraz nieformalnymi zwyczajami panującymi w jednostce",
      "interesem własnym, o ile nie stoi on w rażącej sprzeczności z interesem służby",
      "surowością i bezwzględnością, aby budować autorytet siły"
    ],
    correct: 0
  },
  {
    question: "93. Zgodnie z \"Zasadami etyki zawodowej policjanta\", postępowanie policjanta w kontaktach z ludźmi powinna cechować:",
    answers: [
      "życzliwość oraz bezstronność wykluczająca uprzedzenia rasowe, narodowościowe, wyznaniowe, polityczne, światopoglądowe lub wynikające z innych przyczyn",
      "nieufność oraz podejrzliwość, niezależnie od statusu osoby (świadek/pokrzywdzony)",
      "dystans oraz chłód emocjonalny, wykluczający jakąkolwiek empatię",
      "subiektywizm ocen uzależniony od wyglądu i statusu majątkowego rozmówcy"
    ],
    correct: 0
  },
  {
    question: "94. Zgodnie z zarządzeniem nr 805 Komendanta Głównego Policji z dnia 31 grudnia 2003 roku w sprawie ,,Zasad etyki zawodowej policjanta” wykonując zadania służbowe, policjant powinien dostosowywać swoje zachowanie do sytuacji i cech osób uczestniczących w zdarzeniu, a w szczególności:",
    answers: [
      "wieku, płci, narodowości i wyznania, a także uwzględniać uzasadnione potrzeby tych osób",
      "wyłącznie statusu majątkowego i pozycji społecznej tych osób",
      "tylko do stopnia agresji prezentowanego przez te osoby, ignorując inne cechy",
      "wyłącznie do obywatelstwa osoby, traktując cudzoziemców w sposób bardziej rygorystyczny"
    ],
    correct: 0
  },
  {
    question: "95. „Zasady etyki zawodowej policjanta” są uregulowane na podstawie:",
    answers: [
      "Zarządzenia nr 805 Komendanta Głównego Policji z dnia 31 grudnia 2003 r.",
      "Ustawy z dnia 6 kwietnia 1990 r. o Policji (bezpośrednio w ustawie)",
      "Rozporządzenia Ministra Spraw Wewnętrznych i Administracji z dnia 16 grudnia 2013 r.",
      "Kodeksu Etyki Służby Cywilnej wprowadzonego zarządzeniem Prezesa Rady Ministrów"
    ],
    correct: 0
  },
  {
    question: "96. Policjant może poddać badaniu na zawartość alkoholu w organizmie pasażera kontrolowanego pojazdu w przypadku:",
    answers: [
      "gdy zachodzi uzasadnione podejrzenie, że mógł kierować pojazdem",
      "gdy pasażer jest właścicielem pojazdu i siedzi na przednim siedzeniu",
      "rutynowej kontroli drogowej, nawet bez podejrzenia zamiany miejscami",
      "gdy pasażer zachowuje się głośno, ale nie utrudnia przeprowadzenia interwencji"
    ],
    correct: 0
  },
  {
    question: "97. Policjant zatrzymał kierującego, który przekroczył dozwoloną prędkość o 67 km/h w obszarze zabudowanym. W związku z tym zatrzymał kierującemu prawo jazdy wydane w Szwajcarii. Ponadto ustalił, iż kierujący posiada stały adres zamieszkania na terenie Rzeczypospolitej Polskiej. W tym przypadku pokwitowanie za zatrzymane prawo jazdy jest ważne:",
    answers: [
      "24 godzin od chwili zatrzymania",
      "7 dni od chwili zatrzymania",
      "72 godzin od chwili zatrzymania",
      "do czasu wydania decyzji administracyjnej przez Starostę, ale nie dłużej niż 14 dni"
    ],
    correct: 0
  },
  {
    question: "98. Pojazd może być unieruchomiony przez zastosowanie urządzenia do blokowania kół w przypadku pozostawienia go w miejscu, gdzie jest to zabronione, lecz nieutrudniającego ruchu lub niezagrażającego bezpieczeństwu. Pojazd unieruchamia m.in.:",
    answers: [
      "Policja lub straż gminna (miejsk",
      "wyłącznie Policja",
      "pracownik zarządcy drogi w asyście pracownika ochrony",
      "straż pożarna, jeżeli pojazd blokuje drogę pożarową"
    ],
    correct: 0
  },
  {
    question: "99A.  Pojazd jest usuwany z drogi na koszt właściciela w przypadku pozostawienia go w miejscu, gdzie jest to zabronione i:",
    answers: [
      "utrudnia ruch lub w inny sposób zagraża bezpieczeństwu",
      "nie utrudnia ruchu, ale narusza estetykę krajobrazu",
      "znajduje się w strefie płatnego parkowania bez uiszczonej opłaty (i nie utrudnia ruchu)",
      "stoi na chodniku, pozostawiając 1,5 m szerokości dla pieszych"
    ],
    correct: 0
  },
  {
    question: "99B.  Pojazd jest usuwany z drogi na koszt właściciela w przypadku pozostawienia go w miejscu przeznaczonym dla pojazdu kierowanego przez osoby niepełnosprawne, jeżeli:",
    answers: [
      "pojazd jest nieoznakowany kartą parkingową",
      "kierujący posiada kartę parkingową, ale zapomniał jej wyłożyć (jest w schowku)",
      "pojazd jest oznakowany, ale kieruje nim osoba pełnosprawna przewożąca osobę niepełnosprawną",
      "miejsce to nie jest wyznaczone znakami pionowymi, a jedynie poziomymi (kopert"
    ],
    correct: 0
  },
  {
    question: "99C.  Pojazd jest usuwany z drogi na koszt właściciela w przypadku kierowania nim przez osobę nieposiadającą uprawnienia do kierowania pojazdami albo której zatrzymano prawo jazdy i:",
    answers: [
      "nie ma możliwości zabezpieczenia pojazdu poprzez przekazanie go osobie znajdującej się w nim i posiadającej uprawnienie do kierowania tym pojazdem",
      "kierujący posiada przy sobie ważną polisę OC oraz dowód rejestracyjny",
      "pojazd stanowi własność osoby trzeciej, która nie jest obecna na miejscu",
      "kierujący zadeklarował, że wezwie lawetę we własnym zakresie w ciągu 2 godzin"
    ],
    correct: 0
  },
  {
    question: "99D.  Pojazd jest usuwany z drogi na koszt właściciela w przypadku przekroczenia wymiarów, dopuszczalnej masy całkowitej lub nacisku osi, chyba że:",
    answers: [
      "istnieje możliwość skierowania pojazdu na pobliską drogę, na której dopuszczalny jest ruch takiego pojazdu",
      "kierujący uiści kaucję na poczet przyszłej kary administracyjnej",
      "pojazd przewozi artykuły szybko psujące się lub żywe zwierzęta",
      "przekroczenie norm nie jest większe niż 10% wartości dopuszczalnych"
    ],
    correct: 0
  },
  {
    question: "100. Kierujący pojazdem uczestniczył w wypadku drogowym (była osoba rann. Mimo poddania się badaniu analizatorem wydechu (alkomatem), zażądał on badania moczu w celu ustalenia zawartości alkoholu. W takim przypadku policjant ma obowiązek uwzględnić żądanie, ponieważ:",
    answers: [
      "kierujący pojazdem ma prawo żądać od organu kontroli ruchu drogowego przeprowadzenia badania krwi lub moczu w celu ustalenia w organizmie zawartości alkoholu",
      "badanie moczu jest jedynym dowodem dopuszczalnym przez sądy w sprawach wypadków",
      "badanie alkomatem jest nieważne, jeśli kierujący nie wyraził na nie pisemnej zgody",
      "policjant nie może odmówić, chyba że w radiowozie nie ma odpowiednich pojemników"
    ],
    correct: 0
  },
  {
    question: "101A.  Policjant zatrzymał prawo jazdy za pokwitowaniem z powodu stwierdzenia zniszczenia dokumentu w stopniu powodującym jego nieczytelność. W takim przypadku pokwitowanie uprawnia do kierowania pojazdem w ciągu:",
    answers: [
      "7 dni",
      "24 godzin",
      "3 dni",
      "14 dni"
    ],
    correct: 0
  },
  {
    question: "101B.  Pokwitowanie zatrzymania prawa jazdy uprawniające do kierowania pojazdem w ciągu 7 dni wydaje się w przypadku:",
    answers: [
      "uzasadnionego podejrzenia, że kierowca popełnił przestępstwo lub wykroczenie, za które może być orzeczony zakaz prowadzenia pojazdów (z wyjątkami określonymi w ustawie)",
      "przekroczenia prędkości o więcej niż 50 km/h w obszarze zabudowanym",
      "przewożenia zbyt dużej liczby pasażerów (powyżej norm dla danego pojazdu)",
      "kierowania pojazdem w stanie nietrzeźwości"
    ],
    correct: 0
  },
  {
    question: "101C.  Jeżeli upłynął termin ważności prawa jazdy, policjant zatrzymuje dokument i wydaje pokwitowanie, które uprawnia do kierowania pojazdem przez okres:",
    answers: [
      "7 dni",
      "24 godzin",
      "do końca danego dnia kalendarzowego",
      "pokwitowanie w tym przypadku nie uprawnia do kierowania pojazdem"
    ],
    correct: 0
  },
  {
    question: "102. Przepis ustawy Prawo o ruchu drogowym określający obowiązek posiadania i okazywania dokumentów przez kierującego pojazdem to:",
    answers: [
      "art. 38",
      "art. 66",
      "art. 129",
      "art. 5"
    ],
    correct: 0
  },
  {
    question: "103. Kierujący pojazdem jest obowiązkowo poddawany badaniu w celu ustalenia w organizmie zawartości alkoholu lub obecności środka działającego podobnie do alkoholu w razie:",
    answers: [
      "uczestniczenia w wypadku drogowym, w którym jest zabity lub ranny",
      "uczestniczenia w kolizji drogowej, w której powstały jedynie straty materialne",
      "popełnienia wykroczenia polegającego na niekorzystaniu z pasów bezpieczeństwa",
      "rutynowej kontroli drogowej, jeżeli kierujący odmówi poddania się badaniu przesiewowemu bez podania przyczyny"
    ],
    correct: 0
  },
  {
    question: "104. Za kierowanie pojazdem w stanie po użyciu alkoholu policjant zatrzyma prawo jazdy i wystawi pokwitowanie:",
    answers: [
      "nieuprawniające do kierowania pojazdem",
      "uprawniające do kierowania pojazdem przez okres 24 godzin",
      "uprawniające do kierowania pojazdem przez okres 7 dni",
      "uprawniające do kierowania pojazdem jedynie w celu dojazdu do miejsca zamieszkania"
    ],
    correct: 0
  },
  {
    question: "105A.  Policjant zatrzyma dowód rejestracyjny (pozwolenie czasowe) w razie stwierdzenia lub uzasadnionego przypuszczenia, że pojazd:",
    answers: [
      "zagraża bezpieczeństwu (w szczególności po wypadku drogowym, w którym zostały uszkodzone zasadnicze elementy nośne), zagraża porządkowi ruchu lub narusza wymagania ochrony środowiska",
      "posiada opony zimowe w okresie letnim",
      "jest zabrudzony w stopniu utrudniającym określenie jego koloru",
      "nie posiada aktualnej polisy Autocasco (AC)"
    ],
    correct: 0
  },
  {
    question: "105B.  Policjant zatrzyma dowód rejestracyjny pojazdu w przypadku stwierdzenia, że:",
    answers: [
      "pojazd nie został poddany badaniu technicznemu w wyznaczonym terminie lub termin badania nie został wyznaczony prawidłowo",
      "kierujący nie posiada przy sobie papierowej wersji zaświadczenia o badaniu technicznym (mimo wpisu w CEPiK)",
      "pojazd nie posiada koła zapasowego, mimo że producent przewidział na nie miejsce",
      "przebieg pojazdu jest wyższy niż 200 000 km"
    ],
    correct: 0
  },
  {
    question: "105C.  Policjant zatrzyma dowód rejestracyjny w razie uzasadnionego przypuszczenia, że dane dotyczące dowodu rejestracyjnego zawarte w centralnej ewidencji pojazdów (CEPiK):",
    answers: [
      "nie odpowiadają stanowi faktycznemu",
      "nie zawierają numeru telefonu właściciela pojazdu",
      "nie zawierają informacji o grupie krwi kierującego",
      "są niekompletne w zakresie historii ubezpieczenia pojazdu"
    ],
    correct: 0
  },
  {
    question: "106. Nieumundurowany policjant przystępując do czynności legitymowania (innych niż kontrola drogow:",
    answers: [
      "okazuje legitymację służbową, a na żądanie osoby, wobec której podjęto wykonywanie tych uprawnień, okazuje ją w sposób umożliwiający odnotowanie danych w niej zawartych",
      "podaje wyłącznie stopień, imię i nazwisko, a legitymację okazuje tylko na wyraźne żądanie",
      "okazuje wyłącznie odznakę policyjną przyczepioną do paska",
      "nie ma obowiązku okazywania legitymacji, jeżeli podał ustnie numer służbowy"
    ],
    correct: 0
  },
  {
    question: "107. Żądanie udzielenia niezbędnej pomocy może być zgłoszone ustnie przez każdego policjanta, który jej potrzebuje przy wykonywaniu czynności służbowej, która realizowana jest na podstawie:",
    answers: [
      "pisemnego polecenia sądu, prokuratora lub organu administracji publicznej",
      "ustnego polecenia dyżurnego jednostki Policji",
      "zgłoszenia telefonicznego od anonimowego obywatela",
      "własnej inicjatywy policjanta podjętej w czasie wolnym od służby"
    ],
    correct: 0
  },
  {
    question: "108. W przypadku legitymowania osoby znajdującej się w pojeździe policjant ze względów bezpieczeństwa:",
    answers: [
      "może żądać opuszczenia pojazdu przez tę osobę oraz inne osoby znajdujące się w pojeździe",
      "musi poprosić pasażerów o pozostanie w pojeździe i zablokowanie drzwi",
      "nie ma prawa wydawać poleceń pasażerom, a jedynie kierującemu",
      "może żądać opuszczenia pojazdu tylko przez kierującego, pasażerowie zawsze pozostają w środku"
    ],
    correct: 0
  },
  {
    question: "109. Zwrot użyczonej rzeczy w terminie i miejscu uzgodnionym z właścicielem lub posiadaczem tej rzeczy odbywa się przez sporządzenie:",
    answers: [
      "protokołu zwrotu użyczonej rzeczy",
      "notatki urzędowej w notatniku służbowym",
      "pokwitowania odbioru rzeczy na druku ścisłego zarachowania",
      "oświadczenia ustnego w obecności dwóch świadków"
    ],
    correct: 0
  },
  {
    question: "110. Umundurowany policjant przystępując do czynności legitymowania podaje swój stopień, imię i nazwisko w sposób umożliwiający odnotowanie tych danych, przyczynę podjęcia czynności, a podstawę prawną podaje:",
    answers: [
      "na żądanie osoby, wobec której jest prowadzona czynność",
      "bez wezwania, w każdym przypadku przed rozpoczęciem czynności",
      "wyłącznie w przypadku, gdy osoba legitymowana jest obywatelem obcego państwa",
      "tylko wtedy, gdy czynność kończy się nałożeniem mandatu karnego"
    ],
    correct: 0
  },
  {
    question: "111A.  Policjant ustala tożsamość osoby legitymowanej m.in. na podstawie:",
    answers: [
      "dowodu osobistego, dokumentu paszportowego lub zagranicznego dokumentu tożsamości",
      "karty bibliotecznej lub legitymacji członkowskiej klubu sportowego",
      "oświadczenia ustnego osoby legitymowanej, jeżeli wzbudza ona zaufanie",
      "karty płatniczej z wydrukowanym imieniem i nazwiskiem posiadacza"
    ],
    correct: 0
  },
  {
    question: "111B.  Policjant ustala tożsamość osoby legitymowanej m.in. na podstawie dokumentu elektronicznego (tzw. mObywatel), który:",
    answers: [
      "odpowiednio do żądania funkcjonariusza, został okazany lub przekazany celem potwierdzenia integralności, pochodzenia i ważności tego dokumentu",
      "został okazany w formie zrzutu ekranu (screenshot) w galerii zdjęć telefonu",
      "został okazany na urządzeniu mobilnym innej osoby niż legitymowana",
      "nie wymaga weryfikacji ważności, wystarczy samo okazanie zdjęcia na ekranie"
    ],
    correct: 0
  },
  {
    question: "111C.  Policjant może ustalić tożsamość osoby legitymowanej m.in. na podstawie innego dokumentu zawierającego fotografię i oznaczonego numerem lub serią, a także na podstawie:",
    answers: [
      "oświadczenia innej osoby, której tożsamość została ustalona na podstawie odpowiednich dokumentów (np. dowodu osobistego)",
      "oświadczenia innej osoby, której tożsamość ustalono wyłącznie na podstawie jej ustnego oświadczenia",
      "wizytówki wręczonej przez osobę legitymowanej",
      "profilu osoby legitymowanej w serwisie społecznościowym"
    ],
    correct: 0
  },
  {
    question: "112A.  Rejestracja obrazu lub dźwięku zdarzeń przez policjantów w miejscu prowadzenia obserwacji realizowana jest w sposób bezpośredni, co oznacza:",
    answers: [
      "obecność policjantów w miejscu prowadzenia obserwacji i rejestracji obrazu lub dźwięku zdarzeń",
      "wykorzystanie kamer monitoringu miejskiego obsługiwanych z centrum oglądu",
      "wykorzystanie bezzałogowych statków powietrznych (dronów) sterowanych z odległości",
      "rejestrację zdarzenia po jego zakończeniu na podstawie relacji świadków"
    ],
    correct: 0
  },
  {
    question: "112B.  Rejestracja obrazu lub dźwięku zdarzeń przez policjantów może być realizowana w sposób jawny lub:",
    answers: [
      "przy użyciu metod uniemożliwiających osobom nieupoważnionym ustalenie faktu prowadzenia obserwacji i rejestracji",
      "wyłącznie po uzyskaniu pisemnej zgody osoby obserwowanej",
      "tylko w porze nocnej przy użyciu noktowizji",
      "w sposób uniemożliwiający późniejsze odtworzenie nagrania"
    ],
    correct: 0
  },
  {
    question: "113. Z przeprowadzonej szczegółowej drogowej kontroli technicznej pojazdu użytkowego kontrolujący, który ją przeprowadził, sporządza:",
    answers: [
      "protokół zawierający wykaz kontrolny",
      "notatkę służbową do wglądu kierowcy",
      "mandat karny kredytowany bez dodatkowej dokumentacji technicznej",
      "wpis w dowodzie rejestracyjnym pojazdu w rubryce \"Adnotacje urzędowe\""
    ],
    correct: 0
  },
  {
    question: "114. Podczas prowadzonych przez umundurowanych policjantów działań kontrolnych, polegających na poddaniu jak największej liczby kierujących badaniu w celu ustalenia w organizmie zawartości alkoholu (tzw. \"trzeźwy poranek\"), policjant poprzestaje na podaniu:",
    answers: [
      "przyczyny zatrzymania",
      "stopnia, imienia i nazwiska oraz przyczyny zatrzymania",
      "podstawy prawnej oraz stopnia, imienia i nazwiska",
      "imienia, nazwiska i numeru legitymacji służbowej"
    ],
    correct: 0
  },
  {
    question: "115A.  Po zatrzymaniu pojazdu w związku z podanym sygnałem do zatrzymania przez kontrolującego, kierujący tym pojazdem powinien trzymać ręce na kierownicy oraz na polecenie policjanta:",
    answers: [
      "wyłączyć silnik pojazdu i włączyć światła awaryjne",
      "niezwłocznie opuścić pojazd i udać się do radiowozu",
      "wyłączyć światła zewnętrzne i wyjąć kluczyki ze stacyjki",
      "okazać trójkąt ostrzegawczy i gaśnicę"
    ],
    correct: 0
  },
  {
    question: "115B.  Po zatrzymaniu pojazdu do kontroli, kierujący na polecenie policjanta ma obowiązek umożliwić mu dokonanie identyfikacji pojazdu, w szczególności przez:",
    answers: [
      "udostępnienie komory silnika oraz innych miejsc w pojeździe",
      "demontaż elementów tapicerki wskazanych przez policjanta",
      "udostępnienie pojazdu do jazdy próbnej przez policjanta",
      "okazanie faktury zakupu pojazdu lub umowy kupna-sprzedaży"
    ],
    correct: 0
  },
  {
    question: "116. Umundurowany policjant, po zatrzymaniu kierującego pojazdem do kontroli drogowej (w trybie standardowym), zobowiązany jest podać kierującemu stopień, imię i nazwisko, przyczynę zatrzymania, a ponadto:",
    answers: [
      "okazać legitymację służbową na żądanie kontrolowanego uczestnika ruchu",
      "okazać legitymację służbową bez wezwania",
      "podać podstawę prawną interwencji bez wezwania",
      "wręczyć kierującemu wizytówkę z danymi jednostki Policji"
    ],
    correct: 0
  },
  {
    question: "117. Strażnik gminny (miejski) przed przystąpieniem do czynności kontrolnych podaje imię i nazwisko oraz przyczynę przeprowadzenia tych czynności, a na żądanie kontrolowanego uczestnika ruchu okazuje:",
    answers: [
      "legitymację służbową i upoważnienie do wykonywania kontroli ruchu drogowego",
      "wyłącznie legitymację służbową",
      "wyłącznie upoważnienie do wykonywania kontroli wystawione przez wójta/burmistrza/prezydenta",
      "legitymację służbową oraz zaświadczenie o niekaralności"
    ],
    correct: 0
  },
  {
    question: "118. W przypadku zatrzymania pojazdu do kontroli na jezdni lub poboczu, w miejscu gdzie jest to zabronione, kierujący pojazdem Policji przed przystąpieniem do kontroli włącza:",
    answers: [
      "niebieskie światło błyskowe",
      "żółte światło błyskowe",
      "światła awaryjne oraz światła mijania",
      "światła postojowe"
    ],
    correct: 0
  },
  {
    question: "119.  Widzenie z osobą konwojowaną umożliwia się jedynie w obecności konwojentów oraz na podstawie:",
    answers: [
      "zgody uzyskanej zarządzeniem sędziego przewodniczącego rozprawie lub posiedzeniu",
      "zgody wyrażonej ustnie przez prokuratora prowadzącego sprawę",
      "decyzji dowódcy konwoju podjętej na miejscu w sądzie",
      "pisemnego wniosku rodziny złożonego na ręce dowódcy konwoju"
    ],
    correct: 0
  },
  {
    question: "120. W przypadku konwojowania jednej osoby przez dwóch konwojentów, przy wejściu do sali rozpraw stosuje się następującą kolejność wchodzenia:",
    answers: [
      "konwojent, za nim osoba konwojowana, a następnie dowódca konwoju",
      "osoba konwojowana, za nią dowódca konwoju, a na końcu konwojent",
      "dowódca konwoju, za nim konwojent, a na końcu osoba konwojowana",
      "osoba konwojowana wchodzi pierwsza, a konwojenci wchodzą po obu jej stronach"
    ],
    correct: 0
  },
  {
"question": "121. Policjanci wykonujący doprowadzenie osób dokumentują przebieg tych czynności w:",
"answers": [
"notatnikach służbowych lub w inny sposób ustalony przez bezpośredniego przełożonego",
"protokole doprowadzenia sporządzanym w trzech egzemplarzach dla każdej osoby",
"książce przebiegu służby u dyżurnego jednostki nadrzędnej",
"specjalnym rejestrze elektronicznym dostępnym tylko dla Komendanta Wojewódzkiego Policji"
],
"correct": 0
},
{
"question": "122. Osobę konwojowaną poddaje się niezbędnym badaniom lekarskim w przypadku, gdy osoba ta:",
"answers": [
"znajduje się w stanie zagrażającym jej życiu lub zdrowiu",
"nie posiada przy sobie dokumentacji medycznej z ostatnich 5 lat",
"zgłasza dyskomfort psychiczny związany z zatrzymaniem, ale nie wykazuje objawów chorobowych",
"jest osobą niepełnosprawną ruchowo, ale posiada własny wózek inwalidzki i nie zgłasza dolegliwości"
],
"correct": 0
},
{
"question": "123A. Zgodnie z zarządzeniem KGP, konwojem o zwiększonym zagrożeniu bezpieczeństwa jest m.in. konwój, w odniesieniu do którego uzyskano informacje wskazujące na możliwość:",
"answers": [
"podjęcia przez osoby konwojowane próby ucieczki, czynnej napaści na konwojentów albo zamachu na życie lub zdrowie własne względnie innej osoby konwojowanej",
"popełnienia przez osobę konwojowaną wykroczenia skarbowego",
"złożenia przez osobę konwojowaną skargi na czynności policjantów",
"odmowy przyjęcia posiłku przez osobę konwojowaną"
],
"correct": 0
},
{
"question": "123B. Do kategorii konwojów o zwiększonym zagrożeniu bezpieczeństwa zalicza się m.in. konwoje:",
"answers": [
"osób wzbudzających duże zainteresowanie środków masowego przekazu",
"osób posiadających wyższe wykształcenie prawnicze",
"cudzoziemców, którzy nie posługują się językiem polskim w stopniu komunikatywnym",
"osób zatrzymanych do wytrzeźwienia, które nie są agresywne"
],
"correct": 0
},
{
"question": "123C. Konwojem o zwiększonym zagrożeniu bezpieczeństwa jest konwój, co do którego uzyskano informacje wskazujące na możliwość dokonania zamachu na konwój lub konwój:",
"answers": [
"osób wymagających szczególnego nadzoru",
"osób powyżej 65. roku życia",
"kobiet w widocznej ciąży",
"osób podejrzanych o przestępstwa nieumyślne przeciwko mieniu"
],
"correct": 0
},
{
"question": "124A. Zgodnie z zarządzeniem w sprawie metod i form wykonywania konwojów, nie wolno konwojować w jednym przedziale policyjnego środka transportu:",
"answers": [
"osób różnej płci",
"osób tego samego wyznania",
"osób w różnym wieku, o ile są tej samej płci i są osobami dorosłymi",
"osób spokrewnionych ze sobą w linii prostej (np. braci), jeżeli nie ma nakazu ich izolacji"
],
"correct": 0
},
{
"question": "124B. Zabrania się konwojowania w jednym przedziale policyjnego środka transportu:",
"answers": [
"nieletnich i dorosłych",
"dwóch osób nieletnich tej samej płci",
"dwóch osób dorosłych tej samej płci, o ile nie ma nakazu izolacji",
"emerytów i osób czynnych zawodowo"
],
"correct": 0
},
{
"question": "124C. Nie wolno konwojować w jednym przedziale policyjnego środka transportu osób, które:",
"answers": [
"uprawniony podmiot polecił izolować względem siebie",
"wspólnie popełniły wykroczenie porządkowe i nie zastosowano wobec nich środka zapobiegawczego",
"wyrażają chęć wspólnej rozmowy w celu uzgodnienia wersji wydarzeń",
"zamieszkują pod tym samym adresem zameldowania"
],
"correct": 0
},
{
"question": "125. Centralnym organem administracji rządowej, właściwym w sprawach ochrony bezpieczeństwa ludzi oraz utrzymania bezpieczeństwa i porządku publicznego, jest:",
"answers": [
"Komendant Główny Policji, podległy ministrowi właściwemu do spraw wewnętrznych",
"Minister Spraw Wewnętrznych i Administracji, jako zwierzchnik wszystkich służb",
"Prezydent Rzeczypospolitej Polskiej, jako zwierzchnik sił zbrojnych",
"Komendant Wojewódzki Policji właściwy dla m.st. Warszawy"
],
"correct": 0
},
{
"question": "126A. Do podstawowych zadań Policji należy m.in. ochrona życia i zdrowia ludzi oraz mienia przed bezprawnymi zamachami naruszającymi te dobra, a także:",
"answers": [
"inicjowanie i organizowanie działań mających na celu zapobieganie popełnianiu przestępstw i wykroczeń oraz zjawiskom kryminogennym",
"prowadzenie postępowań sądowych w sprawach o wykroczenia",
"wydawanie wyroków w sprawach karnych w trybie uproszczonym",
"tworzenie prawa karnego i administracyjnego"
],
"correct": 0
},
{
"question": "126B. Zadaniem Policji jest ochrona obiektów stanowiących siedziby członków Rady Ministrów, z wyłączeniem obiektów służących:",
"answers": [
"Ministrowi Obrony Narodowej i Ministrowi Sprawiedliwości",
"Ministrowi Finansów i Ministrowi Aktywów Państwowych",
"Prezesowi Rady Ministrów i Wiceprezesom",
"Ministrowi Spraw Zagranicznych"
],
"correct": 0
},
{
"question": "126C. Do zadań Policji należy prowadzenie zbiorów danych zawierających informacje gromadzone przez uprawnione organy o wynikach analizy DNA oraz o:",
"answers": [
"odciskach linii papilarnych osób i niezidentyfikowanych śladach linii papilarnych z miejsc przestępstw",
"historii rachunków bankowych wszystkich obywateli",
"poglądach politycznych i przynależności wyznaniowej osób podejrzanych",
"stanie zdrowia psychicznego wszystkich kierowców zawodowych"
],
"correct": 0
},
{
"question": "127. Funkcjonariusz Policji podczas przeprowadzania interwencji domowej zatrzymał sprawcę przemocy w rodzinie, który swoim zachowaniem stwarzał realne zagrożenie dla życia i zdrowia domowników. Funkcjonariusz postąpił zgodnie z prawem, ponieważ:",
"answers": [
"funkcjonariusz Policji ma prawo zatrzymania sprawców przemocy w rodzinie stwarzających bezpośrednie zagrożenie dla życia lub zdrowia ludzkiego",
"policjant musi czekać na przyjazd prokuratora, aby dokonać zatrzymania",
"zatrzymanie sprawcy przemocy domowej jest możliwe tylko wtedy, gdy jest on pod wpływem alkoholu",
"policjant może jedynie pouczyć sprawcę i nakazać mu opuszczenie lokalu, bez możliwości zatrzymania"
],
"correct": 0
},
{
"question": "128. Funkcjonariusz Policji w trakcie czynności służbowych dokonał sprawdzenia zawartości odzieży i obuwia osoby (tzw. sprawdzenie manualne w poszukiwaniu niebezpiecznych przedmiotów, bez ingerencji w ciało). W związku z powyższym przeprowadził:",
"answers": [
"kontrolę osobistą",
"przeszukanie osoby (czynność procesową z KPK)",
"sprawdzenie prewencyjne w trybie ustawy o bezpieczeństwie imprez masowych",
"rewizję osobistą"
],
"correct": 0
},
{
"question": "129. Zgodnie z ustawą o Policji, policjanta przenosi się na niższe stanowisko służbowe w razie:",
"answers": [
"wymierzenia mu kary dyscyplinarnej",
"otrzymania jednej negatywnej opinii służbowej",
"reorganizacji jednostki, nawet jeśli jest wakat na stanowisku równorzędnym",
"wszczęcia przeciwko niemu postępowania karnego"
],
"correct": 0
},
{
"question": "130. Postępowanie kwalifikacyjne do Policji (dobór kandydatów) zarządza i prowadzi:",
"answers": [
"Komendant Główny Policji albo komendant wojewódzki (Stołeczny) Policji",
"Minister Spraw Wewnętrznych i Administracji",
"Komendant Powiatowy (Miejski) Policji właściwy dla miejsca zamieszkania kandydata",
"Starosta lub Prezydent Miasta na prawach powiatu"
],
"correct": 0
},
{
"question": "132A. Policjanta można (fakultatywnie) zwolnić ze służby m.in. w przypadku niewywiązywania się z obowiązków służbowych w okresie odbywania służby stałej lub służby kontraktowej, co zostało stwierdzone w:",
"answers": [
"2 kolejnych opiniach, między którymi upłynęło co najmniej 6 miesięcy",
"1 opinii służbowej stwierdzającej nieprzydatność do służby",
"3 kolejnych opiniach wydawanych co miesiąc",
"notatce służbowej sporządzonej przez bezpośredniego przełożonego"
],
"correct": 0
},
{
"question": "132B. Policjanta można zwolnić ze służby w przypadku nabycia prawa do emerytury z tytułu osiągnięcia:",
"answers": [
"30 lat wysługi emerytalnej",
"15 lat wysługi emerytalnej",
"25 lat wysługi emerytalnej",
"65 roku życia"
],
"correct": 0
},
{
"question": "132C. Policjanta można zwolnić ze służby w przypadku popełnienia czynu o znamionach przestępstwa albo przestępstwa skarbowego, jeżeli:",
"answers": [
"popełnienie czynu jest oczywiste i uniemożliwia jego pozostanie w służbie",
"prokurator przedstawił zarzuty, ale sprawa nie trafiła jeszcze do sądu",
"czyn został popełniony nieumyślnie i nie wyrządził szkody w mieniu",
"policjant wyraził czynny żal i naprawił szkodę"
],
"correct": 0
},
{
"question": "133. Służbę w Policji może pełnić obywatel polski o nieposzlakowanej opinii, niekarany za przestępstwo, korzystający z pełni praw publicznych, a także posiadający:",
"answers": [
"co najmniej wykształcenie średnie lub średnie branżowe oraz zdolność fizyczną i psychiczną do służby w formacjach uzbrojonych",
"co najmniej wykształcenie podstawowe i uregulowany stosunek do służby wojskowej",
"co najmniej wykształcenie wyższe magisterskie (dla korpusu oficerów) lub licencjackie (dla pozostałych)",
"wykształcenie zawodowe i prawo jazdy kategorii B"
],
"correct": 0
},
{
"question": "134. Policjant obowiązany jest odmówić wykonania rozkazu lub polecenia przełożonego, jeśli jego wykonanie łączyłoby się z popełnieniem przestępstwa. O odmowie wykonania takiego rozkazu lub polecenia policjant powinien zameldować:",
"answers": [
"Komendantowi Głównemu Policji z pominięciem drogi służbowej",
"swojemu bezpośredniemu przełożonemu na piśmie",
"prokuratorowi właściwemu dla miejsca pełnienia służby",
"Ministrowi Spraw Wewnętrznych i Administracji"
],
"correct": 0
},
{
"question": "135. Przypadki, w których policjant w czasie wykonywania obowiązków służbowych nie ma obowiązku noszenia munduru, określa:",
"answers": [
"Komendant Główny Policji",
"Komendant Wojewódzki Policji",
"Minister Spraw Wewnętrznych i Administracji",
"Wojewoda właściwy terytorialnie"
],
"correct": 0
},
{
"question": "136. Zgodnie z ustawą o Policji, katalog kar dyscyplinarnych jest zamknięty. Karą dyscyplinarną w Policji NIE jest:",
"answers": [
"upomnienie",
"nagana",
"ostrzeżenie o niepełnej przydatności do służby na zajmowanym stanowisku",
"wyznaczenie na niższe stanowisko służbowe"
],
"correct": 0
},
{
"question": "137. Posterunkowy Jan Nowak w trakcie czynności służbowych naruszył dyscyplinę (użył słów obelżywych), jednak niezwłocznie przeprosił osobę zatrzymaną. Przełożony wymierzając karę dyscyplinarną, jako okoliczność łagodzącą powinien wziąć pod uwagę:",
"answers": [
"podjęcie przez policjanta starań o zmniejszenie skutków naruszenia dyscypliny",
"fakt, że osoba zatrzymana była agresywna i prowokowała policjanta",
"krótki staż służby policjanta",
"brak wcześniejszych kar dyscyplinarnych w aktach osobowych (jeśli poprzednie uległy zatarciu)"
],
"correct": 0
},
{
"question": "138. Zasady etyki zawodowej policjanta zawarte w zarządzeniu Komendanta Głównego Policji wynikają z:",
"answers": [
"ogólnych wartości i norm moralnych uwzględniających specyfikę zawodu policjanta",
"przepisów Kodeksu karnego oraz Kodeksu postępowania karnego",
"regulaminu musztry w Policji i ceremoniału policyjnego",
"bezpośrednich rozkazów i wytycznych Ministra Spraw Wewnętrznych i Administracji"
],
"correct": 0
},
{
"question": "139. Zgodnie z Zarządzeniem nr 805 KGP, zasady etyki zawodowej policjanta obowiązują:",
"answers": [
"we wszystkich sytuacjach, zarówno podczas pełnienia służby, jak i w życiu prywatnym (poza służbą)",
"wyłącznie w czasie wykonywania czynności służbowych w umundurowaniu",
"wyłącznie na terenie jednostek organizacyjnych Policji",
"w czasie służby, a poza nią tylko w przypadku interwencji podejmowanej na podstawie legitymacji służbowej"
],
"correct": 0
},
{
"question": "140. Policjant będący w trakcie rozwodu poprosił przełożonego o zachowanie dyskrecji w przedmiotowej sprawie. Zgodnie z zasadami etyki zawodowej, przełożony w takiej sytuacji powinien:",
"answers": [
"wysłuchać podwładnego w sprawach zawodowych i osobistych oraz udzielić mu wsparcia bądź pomocy, z zachowaniem dyskrecji",
"sporządzić notatkę służbową i włączyć ją do akt osobowych policjanta",
"poinformować o sytuacji rodzinnej policjanta cały zespół, aby uniknąć plotek",
"skierować policjanta na przymusowe badania psychologiczne"
],
"correct": 0
},
{
"question": "141. Znalezione w toku przeszukania osoby rzeczy, które podlegają zatrzymaniu, dokumentuje się w protokole:",
"answers": [
"zatrzymania rzeczy",
"oględzin osoby",
"przesłuchania osoby w charakterze świadka",
"przeszukania terenu"
],
"correct": 0
},
{
"question": "142. W przypadku zatrzymania rzeczy dokonanego na legitymację służbową (bez uprzedniego postanowieni, osoba, która rzecz wyda, może żądać doręczenia jej postanowienia sądu lub prokuratora o zatwierdzeniu tej czynności. Doręczenie powinno nastąpić w terminie:",
"answers": [
"14 dni od zatrzymania rzeczy",
"7 dni od zatrzymania rzeczy",
"30 dni od zatrzymania rzeczy",
"48 godzin od zatrzymania rzeczy"
],
"correct": 0
},
{
"question": "143. Zatrzymane rzeczy, których posiadanie jest zabronione (np. broń palna bez zezwoleni, przekazuje się:",
"answers": [
"właściwemu urzędowi lub instytucji",
"do depozytu policyjnego celem ich komisyjnego zniszczenia przez komendanta jednostki",
"na licytację komorniczą na rzecz Skarbu Państwa",
"osobie najbliższej dla osoby zatrzymanej, posiadającej pełną zdolność do czynności prawnych"
],
"correct": 0
},
{
"question": "144. Zgodnie z Kodeksem postępowania karnego, przeszukania lokali służących do przechowywania przedmiotów (np. przechowalni bagażu) można dokonać:",
"answers": [
"także w porze nocnej",
"wyłącznie w porze dziennej (6:00–22:00)",
"tylko w przypadkach niecierpiących zwłoki i za pisemną zgodą prokuratora",
"wyłącznie w obecności właściciela lokalu"
],
"correct": 0
},
{
"question": "145. Zgodnie z art. 229 KPK, niezbędnym elementem protokołu zatrzymania rzeczy (lub przeszukania) NIE jest:",
"answers": [
"wycena wartości rynkowej zatrzymanych przedmiotów sporządzona przez biegłego rzeczoznawcę na miejscu czynności",
"oznaczenie sprawy, z którą zatrzymanie rzeczy ma związek",
"podanie dokładnej godziny rozpoczęcia i zakończenia czynności",
"dokładna lista zatrzymanych rzeczy i w miarę potrzeby ich opis"
],
"correct": 0
},
{
"question": "146. Policjanci podczas przeszukania pomieszczenia instytucji państwowej odnaleźli dokumenty, które według oświadczenia kierownika tej instytucji zawierają informacje niejawne oznaczone klauzulą „tajne” lub „ściśle tajne”. W tym przypadku funkcjonariusze powinni:",
"answers": [
"przekazać niezwłocznie dokument bez jego odczytania prokuratorowi lub sądowi w opieczętowanym opakowaniu",
"odczytać dokument w obecności świadka w celu weryfikacji oświadczenia kierownika",
"wykonać kserokopię dokumentu i dołączyć ją do akt sprawy, a oryginał pozostawić w instytucji",
"zabezpieczyć dokument w szafie pancernej jednostki Policji do czasu przybycia funkcjonariusza ABW"
],
"correct": 0
},
{
"question": "147. Policjant przystępując do czynności przeszukania odstąpił od wezwania osoby do dobrowolnego wydania rzeczy (mimo braku przesłanek do odstąpieni. Policjant postąpił nieprawidłowo, ponieważ osobę, u której ma nastąpić przeszukanie, należy przed rozpoczęciem czynności:",
"answers": [
"zawiadomić o jej celu i wezwać do wydania poszukiwanych przedmiotów",
"pouczyć o prawie do odmowy składania wyjaśnień",
"zakuć w kajdanki w celu zapewnienia bezpieczeństwa czynności",
"poprosić o okazanie tytułu prawnego do zajmowanego lokalu"
],
"correct": 0
},
{
"question": "148. Zgodnie z Kodeksem postępowania w sprawach o wykroczenia, nałożenie grzywny w drodze mandatu karnego nie może nastąpić po upływie:",
"answers": [
"60 dni od dnia ustalenia sprawcy wykroczenia",
"14 dni od dnia ujawnienia czynu",
"30 dni od dnia ustalenia sprawcy wykroczenia",
"90 dni od dnia popełnienia wykroczenia"
],
"correct": 0
},
{
"question": "149. Mandat karny kredytowany staje się prawomocny z chwilą:",
"answers": [
"pokwitowania jego odbioru przez ukaranego",
"uiszczenia grzywny na rachunek bankowy organu",
"wystawienia odcinka mandatu przez funkcjonariusza",
"upływu 7 dni od daty jego wystawienia"
],
"correct": 0
},
{
"question": "150. Policjant schwytał sprawcę na gorącym uczynku popełnienia wykroczenia, a następnie przeprowadził czynności wyjaśniające. W tej sytuacji nałożenie grzywny w drodze mandatu karnego nie może nastąpić po upływie:",
"answers": [
"60 dni od dnia ustalenia sprawcy wykroczenia",
"14 dni od dnia ujawnienia czynu",
"7 dni od dnia zatrzymania sprawcy",
"30 dni od dnia przesłuchania sprawcy"
],
"correct": 0
},
{
"question": "151. Mandatem karnym kredytowanym NIE można ukarać sprawcy wykroczenia, który posiada miejsce stałego zamieszkania lub pobytu na terenie:",
"answers": [
"państwa niebędącego członkiem Unii Europejskiej",
"innego województwa niż to, w którym popełniono wykroczenie",
"państwa będącego członkiem strefy Schengen",
"państwa niebędącego członkiem strefy Euro"
],
"correct": 0
},
  {
    question: "152A. Zgodnie z ogólną zasadą określoną w art. 96 § 1 Kodeksu postępowania w sprawach o wykroczenia, w postępowaniu mandatowym można nałożyć grzywnę w wysokości do:",
    answers: [
      "500 zł",
      "200 zł",
      "1000 zł",
      "5000 zł"
    ],
    correct: 0
  },
  {
    question: "152B. W postępowaniu mandatowym, w przypadku zbiegu przepisów ustawy (o którym mowa w art. 9 § 1 Kodeksu wykroczeń), można nałożyć grzywnę w wysokości do:",
    answers: [
      "1000 zł",
      "1500 zł",
      "2000 zł",
      "750 zł"
    ],
    correct: 0
  },
  {
    question: "153. Gdy wobec sprawcy wykroczenia stosuje się tryb przyspieszony, czas jego zatrzymania nie może przekroczyć:",
    answers: [
      "48 godzin",
      "24 godzin",
      "72 godzin",
      "5 dni"
    ],
    correct: 0
  },
  {
    question: "154A. Policjant ma prawo zatrzymać osobę ujętą na gorącym uczynku popełnienia wykroczenia lub bezpośrednio potem, jeżeli:",
    answers: [
      "nie można ustalić jej tożsamości",
      "osoba ta odmówiła przyjęcia mandatu karnego (przy posiadaniu dokumentów)",
      "osoba ta nie posiada stałego miejsca zamieszkania, ale jej tożsamość jest znana",
      "wykroczenie zagrożone jest karą nagany"
    ],
    correct: 0
  },
  {
    question: "154B. Policjant ma prawo zatrzymać osobę ujętą na gorącym uczynku popełnienia wykroczenia lub bezpośrednio potem, jeżeli:",
    answers: [
      "zachodzą podstawy do zastosowania wobec niej postępowania przyspieszonego",
      "sprawca wyraził skruchę, ale nie posiada przy sobie gotówki na mandat",
      "sprawca jest osobą w podeszłym wieku",
      "sprawca popełnił wykroczenie nieumyślnie"
    ],
    correct: 0
  },
  {
    question: "155. W toku prowadzonych czynności wyjaśniających funkcjonariusz może nałożyć grzywnę w drodze mandatu karnego:",
    answers: [
      "w razie potrzeby, po przeprowadzeniu w niezbędnym zakresie czynności wyjaśniających, podjętych niezwłocznie po ujawnieniu wykroczenia",
      "tylko wtedy, gdy sprawca sam zgłosi się na komendę w ciągu 7 dni",
      "wyłącznie po uzyskaniu pisemnej zgody komendanta powiatowego",
      "tylko w sytuacji, gdy sprawca został zatrzymany na gorącym uczynku i nie przeprowadzano żadnych czynności wyjaśniających"
    ],
    correct: 0
  },
  {
    question: "156. Wniosek o ukaranie do sądu (w sprawach o wykroczeniprzed przekazaniem powinien być sprawdzony i podpisany przez:",
    answers: [
      "organ Policji (np. komendant, jeżeli go osobiście sporządza, lub osobę upoważnioną przez ten organ",
      "policjanta prowadzącego sprawę, bez konieczności akceptacji przełożonych",
      "oficera dyżurnego jednostki, niezależnie od upoważnień",
      "prokuratora rejonowego nadzorującego dany rewir"
    ],
    correct: 0
  },
  {
    question: "157. Zgodnie z metodyką wykonywania czynności w sprawach o wykroczenia, decyzję o zastosowaniu środka oddziaływania wychowawczego w toku czynności wyjaśniających (a nie bezpośrednio na miejscu zdarzenia podejmuje:",
    answers: [
      "kierownik jednostki lub komórki Policji, na wniosek policjanta prowadzącego czynności wyjaśniające",
      "policjant prowadzący czynności samodzielnie, bez konsultacji z przełożonym",
      "sąd rejonowy na posiedzeniu niejawnym",
      "prokurator właściwy miejscowo"
    ],
    correct: 0
  },
  {
    question: "158. Policjant może poprzestać na zastosowaniu środków oddziaływania wychowawczego (np. pouczeni, jeżeli:",
    answers: [
      "jest to wystarczające do wdrożenia sprawcy wykroczenia do poszanowania prawa i zasad współżycia społecznego",
      "sprawca wykroczenia jest osobą niepełnoletnią lub uczącą się",
      "wartość wyrządzonej szkody nie przekracza 10 złotych",
      "wykroczenie zostało popełnione w porze nocnej i nie było świadków"
    ],
    correct: 0
  },
  {
    question: "159. Policjant w reakcji na wykroczenie wskazał sprawcy niezgodność jego zachowania z obowiązującymi przepisami (ze wskazaniem tych przepisów). W tej sytuacji policjant zastosował środek oddziaływania wychowawczego w postaci:",
    answers: [
      "pouczenia",
      "ostrzeżenia",
      "zwrócenia uwagi",
      "upomnienia"
    ],
    correct: 0
  },
  {
    question: "160A. Zgodnie z ustawą o środkach przymusu bezpośredniego i broni palnej, do podmiotów uprawnionych do używania tych środków należą m.in. funkcjonariusze:",
    answers: [
      "Agencji Bezpieczeństwa Wewnętrznego, Agencji Wywiadu, Centralnego Biura Antykorupcyjnego oraz Służby Więziennej",
      "Państwowej Straży Pożarnej oraz Ochotniczych Straży Pożarnych",
      "Tatrzańskiego Ochotniczego Pogotowia Ratunkowego (TOPR)",
      "Służby Celnej na lotniskach (bez uprawnień skarbowych)"
    ],
    correct: 0
  },
  {
    question: "160B. Do używania lub wykorzystywania środków przymusu bezpośredniego i broni palnej uprawnieni są m.in. strażnicy:",
    answers: [
      "Państwowej Straży Łowieckiej, Państwowej Straży Rybackiej, Straży Leśnej oraz Straży Parku",
      "społecznych straży rybackich działający bez asysty Policji",
      "straży ochrony mienia w supermarketach (bez licencji pracownika ochrony)",
      "Polskiego Związku Łowieckiego niebędący funkcjonariuszami publicznymi"
    ],
    correct: 0
  },
  {
    question: "160C. W katalogu podmiotów uprawnionych do używania środków przymusu bezpośredniego i broni palnej znajdują się również:",
    answers: [
      "funkcjonariusze Straży Granicznej, Straży Marszałkowskiej, Służby Celno-Skarbowej oraz inspektorzy Inspekcji Transportu Drogowego",
      "kontrolerzy strefy płatnego parkowania w miastach wojewódzkich",
      "komornicy sądowi podczas wykonywania czynności egzekucyjnych",
      "kuratorzy sądowi wykonujący czynności w terenie"
    ],
    correct: 0
  },
  {
    question: "161. Zakaz podmiotowy użycia środków przymusu bezpośredniego (z wyjątkami określonymi w ustawie) dotyczy:",
    answers: [
      "kobiet o widocznej ciąży, osób, których wygląd wskazuje na wiek do 13 lat oraz osób o widocznej niepełnosprawności",
      "osób, których wygląd wskazuje na wiek do 15 lat",
      "osób po 70. roku życia",
      "osób znajdujących się w stanie nietrzeźwości"
    ],
    correct: 0
  },
  {
    question: "162. W rozumieniu obowiązujących przepisów, jako \"wykorzystanie broni palnej\" należy uznać oddanie strzału z zastosowaniem amunicji:",
    answers: [
      "penetracyjnej (w kierunku innym niż osob",
      "gumowej (niepenetracyjnej) w kierunku osoby",
      "ślepej (hukowej) w celach wiwatowych",
      "gazowej z pistoletu sygnałowego"
    ],
    correct: 0
  },
  {
    question: "163. Policjant pokonując czynny opór wobec kobiety o widocznej ciąży zastosował siłę fizyczną w postaci technik obezwładnienia. Funkcjonariusz postąpił:",
    answers: [
      "prawidłowo, ponieważ wobec grup chronionych uprawniony może użyć wyłącznie siły fizycznej w postaci technik obezwładnienia",
      "prawidłowo, ponieważ wobec kobiet w ciąży nie można stosować żadnych środków przymusu",
      "nieprawidłowo, powinien użyć paralizatora (taser), aby uniknąć szarpaniny",
      "nieprawidłowo, powinien odstąpić od czynności i wezwać pogotowie ratunkowe"
    ],
    correct: 0
  },
  {
    question: "164. Jako \"użycie broni palnej\" przez policjanta należy rozumieć oddanie przez niego strzału:",
    answers: [
      "w kierunku osoby z zastosowaniem amunicji penetracyjnej",
      "w kierunku pojazdu, którym ucieka osoba, celem jego zatrzymania",
      "w powietrze, celem alarmowania",
      "w kierunku agresywnego zwierzęcia"
    ],
    correct: 0
  },
  {
    question: "165. \"Wykorzystaniem broni palnej\" zgodnie z obowiązującymi przepisami jest oddanie strzału z zastosowaniem amunicji penetracyjnej:",
    answers: [
      "w kierunku zwierzęcia, przedmiotu lub w innym kierunku niestwarzającym zagrożenia dla osoby",
      "w kierunku osoby, w dolne partie ciała (nogi)",
      "w kierunku osoby uzbrojonej w niebezpieczne narzędzie",
      "w kierunku tłumu zagrażającego porządkowi publicznemu"
    ],
    correct: 0
  },
  {
    question: "166. Wobec zwierząt policjant może wykorzystać środki przymusu bezpośredniego takie jak: siatka obezwładniająca, pałka służbowa, pociski niepenetracyjne, broń palna oraz:",
    answers: [
      "chemiczne środki obezwładniające (miotacze gazu), wodne środki obezwładniające oraz przedmioty przeznaczone do obezwładniania za pomocą energii elektrycznej (paralizatory)",
      "kajdanki zakładane na kończyny zwierzęcia",
      "kolczatkę drogową",
      "pas obezwładniający i kask zabezpieczający"
    ],
    correct: 0
  },
  {
    question: "167A. Policjant może użyć broni palnej w przypadku konieczności odparcia bezpośredniego, bezprawnego zamachu na:",
    answers: [
      "życie, zdrowie lub wolność uprawnionego lub innej osoby albo w celu przeciwdziałania czynnościom zmierzającym bezpośrednio do takiego zamachu",
      "godność osobistą funkcjonariusza (znieważenie słowne)",
      "nietykalność cielesną funkcjonariusza, jeżeli nie zagraża to jego życiu lub zdrowiu",
      "mienie o niskiej wartości, np. kradzież sklepowa"
    ],
    correct: 0
  },
  {
    question: "167B. Użycie broni palnej jest dopuszczalne w przypadku konieczności odparcia bezpośredniego, bezprawnego zamachu na:",
    answers: [
      "ważne obiekty, urządzenia lub obszary albo w celu przeciwdziałania czynnościom zmierzającym bezpośrednio do takiego zamachu",
      "budynek mieszkalny, w którym nikogo nie ma (pustostan)",
      "pojazd służbowy zaparkowany na parkingu policyjnym (próba wybicia szyby)",
      "znaki drogowe lub infrastrukturę drogową"
    ],
    correct: 0
  },
  {
    question: "167C. Policjant może użyć broni palnej w celu odparcia zamachu na bezpieczeństwo konwoju lub doprowadzenia, a także zamachu na:",
    answers: [
      "nienaruszalność granicy państwowej przez osobę, która wymusza przekroczenie granicy przy użyciu pojazdu, broni palnej lub innego niebezpiecznego przedmiotu",
      "nienaruszalność granicy państwowej przez osobę pieszą, która nie posiada broni",
      "dokumenty przewożone przez listonosza",
      "mienie prywatne innej osoby, jeżeli nie zachodzi zagrożenie dla życia lub zdrowia"
    ],
    correct: 0
  },
  {
    question: "168A. Zgodnie z ustawą o środkach przymusu bezpośredniego i broni palnej, przed użyciem broni palnej uprawniony ma obowiązek zidentyfikować swoją formację okrzykiem (np. \"Policja!\"), a następnie wezwać osobę do zachowania zgodnego z prawem, a w szczególności do:",
    answers: [
      "natychmiastowego porzucenia broni lub innego niebezpiecznego przedmiotu, zaniechania ucieczki lub odstąpienia od użycia przemocy",
      "natychmiastowego padnięcia na ziemię z rękami założonymi na kark",
      "okazania dokumentu tożsamości w celu weryfikacji danych",
      "odwrócenia się tyłem i uniesienia rąk do góry"
    ],
    correct: 0
  },
  {
    question: "168B. Jeżeli wezwanie do zachowania zgodnego z prawem okaże się nieskuteczne, uprawniony przed użyciem broni palnej uprzedza o jej użyciu okrzykiem:",
    answers: [
      "\"Stój, bo strzelam!\"",
      "\"Policja, gleba!\"",
      "\"Rzuć broń, bo strzelam!\"",
      "\"Stój, Policja!\""
    ],
    correct: 0
  },
  {
    question: "168C. Jeżeli wezwanie do zachowania zgodnego z prawem oraz uprzedzenie o użyciu broni palnej (\"Stój, bo strzelam!\") okażą się nieskuteczne, uprawniony:",
    answers: [
      "oddaje strzał ostrzegawczy w bezpiecznym kierunku",
      "oddaje strzał w dolne kończyny osoby",
      "oddaje strzał w tułów osoby w celu jej obezwładnienia",
      "odstępuje od użycia broni i wzywa wsparcie"
    ],
    correct: 0
  },
  {
    question: "169. W celu pokonania biernego oporu (np. osoba nie wykonuje poleceń, ale nie atakuje) policjant może zastosować m.in.:",
    answers: [
      "siłę fizyczną w postaci technik obezwładnienia",
      "pałkę służbową (uderzeni",
      "pociski niepenetracyjne (gumowe)",
      "chemiczne środki obezwładniające (gaz)"
    ],
    correct: 0
  },
  {
    question: "170. Zgodnie z zarządzeniem w sprawie form i metod wykonywania zadań przez dzielnicowego, bezpośrednim przełożonym dzielnicowego jest:",
    answers: [
      "kierownik rewiru dzielnicowych lub inny policjant wyznaczony przez kierownika jednostki organizacyjnej Policji",
      "Komendant Powiatowy (Miejski) Policji",
      "Naczelnik Wydziału Prewencji",
      "oficer dyżurny jednostki"
    ],
    correct: 0
  },
  {
    question: "171. Ustanie stosunku służbowego policjanta to rozwiązanie tego stosunku w związku z:",
    answers: [
      "zwolnieniem policjanta ze służby lub jego śmiercią",
      "przeniesieniem policjanta do innej jednostki na terenie innego województwa",
      "zawieszeniem policjanta w czynnościach służbowych na okres powyżej 3 miesięcy",
      "przejściem policjanta na urlop wychowawczy"
    ],
    correct: 0
  },
  {
    question: "172. Potwierdzeniem rozliczenia się z otrzymanego wyposażenia i obowiązków służbowych w związku ze zwolnieniem ze służby jest dokument o nazwie:",
    answers: [
      "karta obiegowa",
      "raport końcowy",
      "protokół zdawczo-odbiorczy mienia",
      "świadectwo służby"
    ],
    correct: 0
  },
  {
    question: "173. Policjant informuje drogą służbową przełożonego właściwego w sprawach osobowych o zmianie stanu cywilnego sporządzając pisemny:",
    answers: [
      "raport",
      "wniosek",
      "notatkę urzędową",
      "list polecony"
    ],
    correct: 0
  },
  {
    question: "174. Policjanta rozlicza się z otrzymanego wyposażenia do służby (np. broni, legitymacji) m.in. w przypadku zwolnienia ze służby oraz:",
    answers: [
      "zawieszenia w czynnościach służbowych lub udzielenia urlopu wychowawczego",
      "udzielenia urlopu wypoczynkowego w wymiarze powyżej 14 dni",
      "skierowania na szkolenie zawodowe podstawowe",
      "zwolnienia lekarskiego trwającego krócej niż 30 dni"
    ],
    correct: 0
  },
  {
    question: "175. Tryb zwracania się policjanta w sprawie osobowej lub innej sprawie wynikającej ze stosunku służbowego do przełożonego uprawnionego do jej załatwienia za pośrednictwem bezpośredniego przełożonego to:",
    answers: [
      "droga służbowa",
      "procedura skargowa",
      "tryb administracyjny",
      "raport bezpośredni"
    ],
    correct: 0
  },
  {
    question: "176. Policjant przed rozpoczęciem urlopu wypoczynkowego jest obowiązany pisemnie zawiadomić o przewidywanym miejscu pobytu i sposobie nawiązania kontaktu:",
    answers: [
      "bezpośredniego przełożonego",
      "oficera dyżurnego jednostki",
      "Komendanta Głównego Policji",
      "kadrę kierowniczą wydziału kadr i szkolenia"
    ],
    correct: 0
  },
  {
    question: "177. Policjant po zawarciu związku małżeńskiego jest obowiązany poinformować o tym fakcie przełożonego właściwego w sprawach osobowych (składając raport i przedkładając odpis aktu małżeństwniezwłocznie, jednakże nie później niż w terminie:",
    answers: [
      "7 dni",
      "14 dni",
      "30 dni",
      "3 dni roboczych"
    ],
    correct: 0
  },
  {
    question: "178. Termin \"przełożony\", użyty w zarządzeniu w sprawie funkcjonowania organizacji hierarchicznej w Policji, oznacza policjanta lub pracownika Policji uprawnionego do kierowania przebiegiem służby lub pracy innego policjanta lub pracownika Policji:",
    answers: [
      "z racji zajmowanego stanowiska albo na podstawie odrębnego przepisu lub upoważnienia",
      "wyłącznie z racji posiadania wyższego stopnia policyjnego",
      "wyłącznie z racji posiadania dłuższego stażu służby w danej jednostce",
      "na podstawie nieformalnych ustaleń wewnątrz wydziału"
    ],
    correct: 0
  },
  {
    question: "179. Funkcjonowanie organizacji hierarchicznej w Policji polega m.in. na stosowaniu się do określonych w zarządzeniu zasad postępowania wynikających ze starszeństwa stopni policyjnych oraz na stosowaniu:",
    answers: [
      "drogi służbowej",
      "drogi skróconej z pominięciem bezpośredniego przełożonego (jako zasada ogóln",
      "zasad demokracji bezpośredniej przy podejmowaniu decyzji operacyjnych",
      "wyłącznie poleceń wydawanych w formie pisemnej"
    ],
    correct: 0
  },
  {
    question: "180. Organizacja hierarchiczna w Policji ma na celu zapewnienie m.in. jednolitości, sprawności czynności służbowych oraz ustalenia:",
    answers: [
      "odpowiedzialności indywidualnej w przypadku naruszenia prawa, bezczynności albo wykonania zadań w sposób wadliwy",
      "odpowiedzialności zbiorowej całego zespołu za błędy jednostki",
      "braku odpowiedzialności szeregowych funkcjonariuszy za wykonywanie rozkazów",
      "odpowiedzialności wyłącznie cywilnej Skarbu Państwa"
    ],
    correct: 0
  },
  {
    question: "181A. Każdy policjant starszy stopniem jest zobowiązany do wydania policjantowi młodszemu stopniem (chociażby nie był jego przełożonym) stosownego polecenia w celu:",
    answers: [
      "przywrócenia zgodności z prawem wykonywanej czynności służbowej",
      "przejęcia dowodzenia nad interwencją w celu wykazania swojej wyższości",
      "sprawdzenia wiedzy teoretycznej młodszego policjanta podczas interwencji",
      "zmiany sposobu interwencji na bardziej widowiskowy"
    ],
    correct: 0
  },
  {
    question: "181B. Policjant starszy stopniem ma obowiązek wydać polecenie policjantowi młodszemu stopniem (niebędącemu jego podwładnym), jeżeli jest to konieczne do:",
    answers: [
      "ochrony dobrego imienia służby oraz zapobieżenia naruszeniu zasad bezpieczeństwa służby",
      "przyspieszenia czynności kosztem dokładności ich wykonania",
      "ukarania obywatela w sposób bardziej surowy niż przewiduje taryfikator",
      "zmuszenia młodszego policjanta do wykonania czynności porządkowych niezwiązanych ze służbą"
    ],
    correct: 0
  },
  {
    question: "181C. Interwencja policjanta starszego stopniem wobec młodszego (wydanie polecenijest obowiązkowa, jeżeli ma na celu niedopuszczenie do uszczerbku na majątku Policji lub:",
    answers: [
      "ochrony praw i wolności obywatelskich, jeżeli czynność może być wykonana w sposób mniej dolegliwy bez uszczerbku dla skuteczności",
      "zwolnienia obywatela z odpowiedzialności karnej ze względu na znajomości",
      "wymuszenia na obywatelu przyznania się do winy",
      "zastosowania środków przymusu bezpośredniego \"dla przykładu\""
    ],
    correct: 0
  },
{
"question": "182A. Zgodnie z regulaminem musztry, pełniący służbę policjant składa meldunek najważniejszym osobom w państwie, takim jak:",
"answers": [
"Prezydent Rzeczypospolitej Polskiej, Marszałkowie Sejmu i Senatu oraz Prezes Rady Ministrów",
"wszyscy posłowie i senatorowie oraz ministrowie wszystkich resortów",
"Prezes Trybunału Konstytucyjnego oraz Pierwszy Prezes Sądu Najwyższego",
"Szef Biura Bezpieczeństwa Narodowego oraz Rzecznik Praw Obywatelskich"
],
"correct": 0
},
{
"question": "182B. Pełniący służbę policjant składa meldunek Ministrowi właściwemu do Spraw Wewnętrznych, a także:",
"answers": [
"wojewodom, których zasięg administrowania obejmuje teren, na którym znajduje się jednostka organizacyjna Policji",
"starostom i wójtom, niezależnie od miejsca pełnienia służby",
"marszałkom województw oraz przewodniczącym sejmików wojewódzkich",
"prokuratorom rejonowym i okręgowym wizytującym jednostkę"
],
"correct": 0
},
{
"question": "183. Jak zwraca się policjant do policjanta niższego stopniem w obecności przełożonego (starszego stopniem)?",
"answers": [
"prosi przełożonego o pozwolenie zwrócenia się do policjanta niższego stopniem",
"zwraca się bezpośrednio do policjanta niższego stopniem, ignorując obecność przełożonego",
"czeka, aż przełożony oddali się, i dopiero wtedy nawiązuje rozmowę",
"zwraca się do policjanta niższego stopniem szeptem, aby nie przeszkadzać przełożonemu"
],
"correct": 0
},
{
"question": "184. Zgodnie z regulaminem musztry w Policji, stopnie takie jak nadinspektor i generalny inspektor:",
"answers": [
"wymienia się w pełnym brzmieniu",
"skraca się do formy Panie Generale w każdej sytuacji",
"pomija się, używając wyłącznie formy Panie Komendancie",
"wymienia się tylko nazwisko, bez podawania stopnia"
],
"correct": 0
},
{
"question": "185. Do czasu służby trwającej 8 godzin w normalnych warunkach atmosferycznych wlicza się przerwę trwającą:",
"answers": [
"20 minut",
"15 minut",
"30 minut",
"45 minut"
],
"correct": 0
},
{
"question": "186. Inne godziny rozpoczęcia i zakończenia służby niż określone w podstawowym rozkładzie czasu służby może wprowadzić:",
"answers": [
"przełożony właściwy w sprawach osobowych",
"oficer dyżurny jednostki",
"bezpośredni przełożony (np. kierownik ogniwbez zgody wyższych przełożonych",
"wojewoda w drodze rozporządzenia porządkowego"
],
"correct": 0
},
{
"question": "187. W jednostkach organizacyjnych Policji obowiązuje rozkład czasu służby:",
"answers": [
"zmianowy (na stanowiskach wymagających ciągłości) oraz podstawowy (na pozostałych stanowiskach)",
"wyłącznie zmianowy (12/24 lub 24/48)",
"biurowy (od 7:00 do 15:00) oraz operacyjny (nienormowany)",
"stacjonarny oraz patrolowy"
],
"correct": 0
},
{
"question": "188A. Policjantowi pełniącemu służbę w niekorzystnych warunkach atmosferycznych czas przerw można przedłużyć w służbie trwającej 8 godzin maksymalnie do:",
"answers": [
"45 minut",
"30 minut",
"60 minut",
"90 minut"
],
"correct": 0
},
{
"question": "188B. Policjantowi pełniącemu służbę w niekorzystnych warunkach atmosferycznych czas przerw można przedłużyć w służbie trwającej 12 godzin maksymalnie do:",
"answers": [
"60 minut",
"45 minut",
"90 minut",
"120 minut"
],
"correct": 0
},
{
"question": "189. Zgodnie z rozporządzeniem w sprawie rozkładu czasu służby, czas przerw policjantów w służbie ustala:",
"answers": [
"policjant nadzorujący pełnienie służby",
"oficer dyżurny jednostki nadrzędnej",
"komendant powiatowy (miejski) Policji w drodze decyzji",
"dowódca patrolu samodzielnie"
],
"correct": 0
},
{
"question": "190. W korpusie aspirantów Policji wyróżnia się następujące stopnie:",
"answers": [
"młodszy aspirant, aspirant, starszy aspirant, aspirant sztabowy",
"sierżant sztabowy, młodszy aspirant, aspirant, starszy aspirant",
"aspirant, starszy aspirant, młodszy aspirant sztabowy, aspirant sztabowy",
"młodszy aspirant, aspirant, starszy aspirant, podkomisarz"
],
"correct": 0
},
{
"question": "191. W korpusie szeregowych Policji wyróżnia się następujące stopnie:",
"answers": [
"posterunkowy, starszy posterunkowy",
"posterunkowy, starszy posterunkowy, kapral",
"kadet, posterunkowy, starszy posterunkowy",
"posterunkowy, starszy posterunkowy, sierżant"
],
"correct": 0
},
{
"question": "192. W korpusie oficerów starszych Policji wyróżnia się następujące stopnie:",
"answers": [
"podinspektor, młodszy inspektor, inspektor",
"nadkomisarz, podinspektor, inspektor",
"major, podpułkownik, pułkownik",
"komisarz, nadkomisarz, podinspektor"
],
"correct": 0
},
{
"question": "193. Na koszuli służbowej i koszuli służbowej letniej (mundur wyjściowy/służbowy), bezpośrednio nad prawą górną kieszenią, nosi się znak identyfikacji imiennej w postaci:",
"answers": [
"metalowej tabliczki",
"naszywki na taśmie sczepnej",
"haftu bezpośredniego na materiale",
"plastikowego identyfikatora na magnes"
],
"correct": 0
},
{
"question": "194. Na bluzie ćwiczebnej (mundur ćwiczebny/taktyczny), nad prawą górną kieszenią, nosi się znak identyfikacji imiennej w postaci:",
"answers": [
"taśmy sczepnej (rzep)",
"metalowej tabliczki na agrafkę",
"metalowej tabliczki na wpust",
"nadruku metodą termotransferu"
],
"correct": 0
},
{
"question": "195. Zgodnie z rozporządzeniem w sprawie umundurowania, znakami identyfikacyjnymi policjanta są m.in.: znak identyfikacji indywidualnej (gwiazda z numerem), znak rodzaju służby Policji, napis POLICJA oraz:",
"answers": [
"znak identyfikacji imiennej oraz znak generalnego inspektora Policji i nadinspektora Policji",
"znak przynależności do związków zawodowych",
"znak określający staż służby (baretki)",
"znak ukończonych szkoleń specjalistycznych (np. spadochronowy)"
],
"correct": 0
},
{
"question": "196. W korpusie oficerów młodszych Policji wyróżnia się następujące stopnie:",
"answers": [
"podkomisarz, komisarz, nadkomisarz",
"aspirant sztabowy, podkomisarz, komisarz",
"podporucznik, porucznik, kapitan",
"młodszy komisarz, komisarz, starszy komisarz"
],
"correct": 0
},
{
"question": "197. Stopniami należącymi do korpusu oficerów starszych Policji są:",
"answers": [
"podinspektor, młodszy inspektor, inspektor",
"podinspektor, inspektor, nadinspektor",
"starszy komisarz, podinspektor, inspektor",
"młodszy inspektor, inspektor, starszy inspektor"
],
"correct": 0
},
{
"question": "198. W korpusie podoficerów Policji wyróżnia się następujące stopnie:",
"answers": [
"sierżant, starszy sierżant, sierżant sztabowy",
"plutonowy, sierżant, starszy sierżant",
"starszy posterunkowy, sierżant, starszy sierżant",
"sierżant, starszy sierżant, młodszy aspirant"
],
"correct": 0
},
{
"question": "199. W korpusie generałów Policji wyróżnia się następujące stopnie:",
"answers": [
"nadinspektor, generalny inspektor",
"generał brygady, generał dywizji",
"inspektor generalny, nadinspektor generalny",
"generał policji, marszałek policji"
],
"correct": 0
},
{
"question": "200. W Policji wyróżniamy następujące korpusy: szeregowych, podoficerów, aspirantów oraz:",
"answers": [
"oficerów młodszych, oficerów starszych, generałów Policji",
"chorążych, oficerów młodszych, oficerów starszych",
"kadetów, oficerów, generałów",
"oficerów młodszych, oficerów starszych, oficerów dyplomowanych"
],
"correct": 0
},
{
"question": "201. Zgodnie z zarządzeniem KGP, zasady etyki zawodowej policjanta wynikają z:",
"answers": [
"ogólnych wartości i norm moralnych uwzględniających specyfikę zawodu policjanta",
"przepisów Kodeksu Karnego i Kodeksu Wykroczeń",
"bezpośrednich rozkazów przełożonych",
"tradycji wojskowych i ceremoniału policyjnego"
],
"correct": 0
},
{
"question": "202. Zgodnie z zasadami etyki zawodowej, policjant we wszystkich swoich działaniach ma obowiązek poszanowania godności ludzkiej oraz przestrzegania i ochrony praw człowieka, co wyraża się w szczególności w respektowaniu prawa każdego człowieka do życia oraz:",
"answers": [
"zakazie inicjowania, stosowania i tolerowania tortur bądź nieludzkiego lub poniżającego traktowania albo karania",
"bezwzględnym dążeniu do ukarania sprawcy każdego czynu zabronionego",
"stosowaniu środków przymusu bezpośredniego w każdej sytuacji niepodporządkowania się poleceniom",
"priorytetowym traktowaniu interesu służby ponad dobrem jednostki"
],
"correct": 0
},
{
"question": "203. Policjant, jako funkcjonariusz publiczny, zgodnie z zasadami etyki zawodowej powinien:",
"answers": [
"wystrzegać się korupcji w każdej postaci oraz zwalczać wszelkie jej przejawy",
"zwalczać korupcję jedynie w przypadku, gdy dotyczy ona kwot przekraczających 200 zł",
"akceptować drobne dowody wdzięczności od obywateli, jeśli nie wpływają one na bieg sprawy",
"ignorować przejawy korupcji wśród kolegów, aby nie psuć atmosfery w zespole"
],
"correct": 0
},
{
"question": "204. Zgodnie z zasadami etyki zawodowej, policjant powinien kierować się zasadami współżycia społecznego i postępować tak, aby jego działania:",
"answers": [
"mogły być przykładem praworządności i prowadziły do pogłębiania społecznego zaufania do Policji",
"prowadziły do osiągnięcia jak najwyższych wskaźników statystycznych wykrywalności",
"budziły strach i respekt wśród obywateli",
"były zgodne wyłącznie z wewnętrznymi wytycznymi przełożonych, nawet wbrew normom społecznym"
],
"correct": 0
},
{
"question": "205. W stosunku do ofiar przestępstw lub innego zdarzenia, policjant powinien:",
"answers": [
"zachować szczególną wrażliwość i takt, udzielać im możliwie wszechstronnej pomocy, a także dbać o zachowanie dyskrecji",
"zachować chłodny dystans i ograniczyć się wyłącznie do spisania danych personalnych",
"traktować je z nieufnością, zakładając, że mogą ubarwiać przebieg zdarzenia",
"udzielać pomocy jedynie w zakresie, który jest niezbędny do sporządzenia dokumentacji procesowej"
],
"correct": 0
},
{
"question": "206. Zgodnie z zasadami etyki zawodowej, przełożony w stosunku do podwładnego powinien dawać przykład nienagannego zachowania, a w szczególności nie powinien:",
"answers": [
"nadużywać stanowiska, funkcji, stopnia policyjnego w celu poniżenia podległego policjanta",
"utrzymywać z podwładnym jakichkolwiek relacji koleżeńskich",
"wydawać poleceń służbowych w formie ustnej",
"wymagać od podwładnego punktualności i dyspozycyjności"
],
"correct": 0
},
{
"question": "207. Zgodnie z przepisami o umundurowaniu, policjanci na ubiorach umundurowania oraz nakryciach głowy noszą:",
"answers": [
"dystynkcje i znaki identyfikacyjne",
"wyłącznie godło państwowe",
"naszywki z grupą krwi oraz znaki zodiaku",
"elementy odblaskowe w dowolnym kształcie i kolorze"
],
"correct": 0
},
{
"question": "208. W przypadku policjantów-kobiet, jeżeli włosy są dłuższe niż do ramion, powinny być one:",
"answers": [
"na czas wykonywania zadań służbowych krótko upięte lub związane",
"obowiązkowo obcięte na krótko",
"schowane całkowicie pod nakryciem głowy",
"rozpuszczone, pod warunkiem że są starannie uczesane"
],
"correct": 0
},
{
"question": "209A. Umundurowanemu policjantowi zabrania się noszenia ozdób, z wyjątkiem niezbędnych rzeczy osobistych, do których zalicza się:",
"answers": [
"zegarek na pasku w kolorze czarnym albo na bransolecie w kolorze srebrnym lub złotym oraz obrączkę",
"łańcuszek z medalikiem noszony na wierzchu munduru",
"sygnet rodowy oraz bransoletę skórzaną",
"smartwatch w jaskrawym kolorze"
],
"correct": 0
},
{
"question": "209B. W przypadku policjantów-kobiet, regulamin musztry dopuszcza noszenie biżuterii w postaci:",
"answers": [
"niedużego pierścionka i małych kolczyków lub klipsów",
"dużych kolczyków typu koła",
"widocznego naszyjnika z pereł",
"bransoletki na kostce nogi"
],
"correct": 0
},
{
"question": "210A. Umundurowanemu policjantowi zabrania się noszenia i eksponowania elementów naruszających powagę munduru, w szczególności:",
"answers": [
"reklamówek i siatek na zakupy, okularów w jaskrawych oprawkach oraz widocznego tatuażu",
"teczki na dokumenty w kolorze czarnym",
"parasola w kolorze czarnym",
"plecaka taktycznego w kolorze czarnym"
],
"correct": 0
},
{
"question": "210B. Umundurowanemu policjantowi w służbie zabrania się noszenia:",
"answers": [
"intensywnego makijażu, piercingu oraz malowanych paznokci",
"makijażu dziennego o naturalnych odcieniach",
"bezbarwnej odżywki do paznokci",
"soczewek kontaktowych korygujących wzrok"
],
"correct": 0
},
{
"question": "211. Podwładni i młodsi stopniem oddają honor w stosunku do przełożonych i starszych stopniem:",
"answers": [
"pierwsi",
"drudzy (odpowiadają na salutowanie)",
"jednocześnie",
"tylko wtedy, gdy przełożony wyda takie polecenie"
],
"correct": 0
},
{
"question": "212. Meldując się lub przedstawiając, policjant wymienia:",
"answers": [
"swój stopień policyjny w pełnym brzmieniu",
"swój stopień policyjny w formie skróconej",
"tylko swoje imię i nazwisko",
"numer legitymacji służbowej"
],
"correct": 0
},
  {
    "question": "213. Karami dyscyplinarnymi stosowanymi wobec policjantów są:",
    "answers": [
      "1) nagana; 2) zakaz opuszczania wyznaczonego miejsca przebywania; 3) ostrzeżenie o niepełnej przydatności do służby na zajmowanym stanowisku; 4) wyznaczenie na niższe stanowisko służbowe; 5) obniżenie stopnia; 6) wydalenie ze służby.",
      "1) upomnienie; 2) nagana; 3) potrącenie z uposażenia; 4) areszt domowy; 5) degradacja; 6) wydalenie ze służby.",
      "1) rozmowa dyscyplinująca; 2) nagana z wpisem do akt; 3) pozbawienie prawa do premii; 4) zawieszenie w czynnościach służbowych.",
      "1) nagana; 2) areszt; 3) obniżenie dodatku służbowego; 4) przeniesienie do innej jednostki; 5) wydalenie ze służby."
    ],
    "correct": 0
  },
  {
    "question": "214. Zgodnie z ustawą z dnia 6 kwietnia 1990 r. o Policji, roszczenia z tytułu prawa do uposażenia i innych świadczeń oraz należności pieniężnych ulegają przedawnieniu z upływem:",
    "answers": [
      "3 lat od dnia, w którym roszczenie stało się wymagalne.",
      "5 lat od dnia, w którym roszczenie stało się wymagalne.",
      "10 lat od dnia, w którym roszczenie stało się wymagalne.",
      "2 lat od dnia, w którym policjant dowiedział się o roszczeniu."
    ],
    "correct": 0
  },
  {
    "question": "215. Oświadczenie o stanie majątkowym policjanta przechowuje się:",
    "answers": [
      "Przez 10 lat.",
      "Przez 5 lat.",
      "Przez okres pełnienia służby przez policjanta.",
      "Przez 3 lata od daty złożenia."
    ],
    "correct": 0
  },
  {
    "question": "216. Jan X. od 4 lat jest członkiem partii politycznej. Dnia 16 czerwca 2020 r. został przyjęty do służby w Policji. W związku z tym dotychczasowe członkostwo w partii Jana X.:",
    "answers": [
      "Z chwilą przyjęcia policjanta do służby ustaje jego dotychczasowe członkostwo w partii politycznej.",
      "Ulega zawieszeniu na czas pełnienia służby w Policji.",
      "Może być kontynuowane, pod warunkiem że nie pełni on funkcji we władzach partii.",
      "Wygasa po upływie 3 miesięcy od dnia przyjęcia do służby."
    ],
    "correct": 0
  },
  {
    "question": "217. Policjantowi przysługuje nagroda jubileuszowa:",
    "answers": [
      "po 20 latach służby – w wysokości 75% miesięcznego uposażenia zasadniczego wraz z dodatkami o charakterze stałym.",
      "po 20 latach służby – w wysokości 100% miesięcznego uposażenia zasadniczego wraz z dodatkami o charakterze stałym.",
      "po 15 latach służby – w wysokości 50% miesięcznego uposażenia zasadniczego wraz z dodatkami o charakterze stałym.",
      "po 20 latach służby – w wysokości 50% miesięcznego uposażenia zasadniczego wraz z dodatkami o charakterze stałym."
    ],
    "correct": 0
  },
  {
    "question": "217a. Policjantowi przysługuje nagroda jubileuszowa po 35 latach służby w wysokości:",
    "answers": [
      "200% miesięcznego uposażenia zasadniczego wraz z dodatkami o charakterze stałym.",
      "150% miesięcznego uposażenia zasadniczego wraz z dodatkami o charakterze stałym.",
      "300% miesięcznego uposażenia zasadniczego wraz z dodatkami o charakterze stałym.",
      "250% miesięcznego uposażenia zasadniczego wraz z dodatkami o charakterze stałym."
    ],
    "correct": 0
  },
  {
    "question": "218. Jeżeli przeszukanie zostało dokonane na podstawie legitymacji służbowej, policjant zwraca się do prokuratora o zatwierdzenie przeszukania:",
    "answers": [
      "W terminie 7 dni od daty czynności.",
      "W terminie 14 dni od daty czynności.",
      "Niezwłocznie, nie później jednak niż w ciągu 48 godzin.",
      "W terminie 30 dni od daty czynności."
    ],
    "correct": 0
  },
  {
    "question": "219. Sąd zarządza natychmiastowe zwolnienie zatrzymanego w razie uznania:",
    "answers": [
      "Bezzasadności lub nielegalności zatrzymania.",
      "Że zatrzymany przyznał się do winy i złożył wyjaśnienia.",
      "Niskiej szkodliwości społecznej czynu.",
      "Że zatrzymany posiada stałe miejsce zamieszkania w kraju."
    ],
    "correct": 0
  },
  {
    "question": "220. Tymczasowe aresztowanie może nastąpić na mocy:",
    "answers": [
      "Postanowienia sądu.",
      "Postanowienia prokuratora.",
      "Decyzji Komendanta Wojewódzkiego Policji.",
      "Wniosku Policji zatwierdzonego przez prokuratora."
    ],
    "correct": 0
  },
  {
    "question": "221. Zgodnie z art. 221 § 1 kodeksu postępowania karnego w porze nocnej można dokonać przeszukania zamieszkałych pomieszczeń tylko w wypadkach niecierpiących zwłoki. Za porę nocną uważa się czas od godziny:",
    "answers": [
      "22 do godziny 6.",
      "23 do godziny 5.",
      "22 do godziny 7.",
      "21 do godziny 6."
    ],
    "correct": 0
  },
  {
    "question": "222. Urzędy, instytucje i podmioty prowadzące działalność telekomunikacyjną obowiązane są niezwłocznie zabezpieczyć, na żądanie sądu lub prokuratora, zawarte w postanowieniu dane informatyczne przechowywane w urządzeniach zawierających te dane na nośniku lub w systemie informatycznym na czas:",
    "answers": [
      "określony, nieprzekraczający jednak 90 dni.",
      "określony, nieprzekraczający jednak 30 dni.",
      "niezbędny do wykonania czynności procesowych, nie dłuższy niż 6 miesięcy.",
      "nieokreślony, do momentu wydania prawomocnego wyroku."
    ],
    "correct": 0
  },
  {
    "question": "223. Czas zatrzymania osoby ujętej na gorącym uczynku popełnienia wykroczenia liczy się od chwili:",
    "answers": [
      "ujęcia tej osoby.",
      "doprowadzenia tej osoby do jednostki Policji.",
      "sporządzenia protokołu zatrzymania.",
      "umieszczenia osoby w pomieszczeniu dla osób zatrzymanych."
    ],
    "correct": 0
  },
  {
    "question": "224. Rodzaje mandatów karnych to:",
    "answers": [
      "Mandat karny kredytowany, gotówkowy, zaoczny.",
      "Mandat karny gotówkowy, bezgotówkowy, administracyjny.",
      "Mandat karny zwykły, nadzwyczajny, kredytowany.",
      "Mandat karny bezpośredni, pośredni, zaoczny."
    ],
    "correct": 0
  },
  {
    "question": "225. Pełnisz służbę w Wydziale Ruchu Drogowego. Za pomocą przyrządu kontrolnopomiarowego ujawniłeś wykroczenie polegające na przekroczeniu prędkości o 20 km/h w terenie zabudowanym przez kierującego pojazdem marki Ford Mondeo o numerze rejestracyjnym PP12345. Kierującemu zaproponowałeś mandat karny kredytowany, jednak ten odmówił jego przyjęcia. W takim przypadku należy:",
    "answers": [
      "W razie odmowy przyjęcia mandatu karnego lub nieuiszczenia w wyznaczonym terminie grzywny nałożonej mandatem zaocznym, organ, którego funkcjonariusz nałożył grzywnę, występuje do sądu z wnioskiem o ukaranie.",
      "Zatrzymać prawo jazdy kierującego za pokwitowaniem i skierować sprawę do prokuratora.",
      "Nałożyć grzywnę w drodze decyzji administracyjnej, od której nie przysługuje odwołanie.",
      "Zastosować pouczenie, jeśli sprawca odmówił przyjęcia mandatu, i odnotować ten fakt w notatniku służbowym."
    ],
    "correct": 0
  },
  {
    "question": "226. Prawomocnie nałożony mandat karny podlega uchyleniu, gdy:",
    "answers": [
      "jeżeli grzywnę nałożono za czyn niebędący czynem zabronionym jako wykroczenie albo na osobę, która popełniła czyn zabroniony przed ukończeniem 17 lat, albo gdy ustawa stanowi, że sprawca nie popełnia wykroczenia z przyczyn, o których mowa w art. 15-17 Kodeksu wykroczeń.",
      "jeżeli sprawca wykroczenia, po przyjęciu mandatu, złożył pisemne oświadczenie o braku środków finansowych na pokrycie grzywny.",
      "jeżeli funkcjonariusz nakładający mandat nie posiadał przy sobie legitymacji służbowej w chwili ujawnienia wykroczenia.",
      "jeżeli od momentu popełnienia czynu do chwili uprawomocnienia się mandatu upłynęło więcej niż 7 dni."
    ],
    "correct": 0
  },
  {
    "question": "227. Przesłanką dodatnią postępowania mandatowego jest sytuacja, gdy:",
    "answers": [
      "schwytano sprawcę wykroczenia na gorącym uczynku lub bezpośrednio po popełnieniu wykroczenia.",
      "sprawca przyznał się do winy, mimo że nie został ujęty na miejscu zdarzenia ani bezpośrednio po nim.",
      "wykroczenie ma charakter chuligański, a sprawca był wcześniej karany za podobne czyny.",
      "sprawca odmówił przyjęcia mandatu, ale funkcjonariusz sporządził notatkę urzędową z przebiegu zdarzenia."
    ],
    "correct": 0
  },
  {
    "question": "227a. W postępowaniu mandatowym można nałożyć grzywnę w wysokości:",
    "answers": [
      "do 500 zł, a w przypadku, o którym mowa w art. 9 § 1 Kodeksu wykroczeń – do 1000 zł.",
      "do 1000 zł, a w przypadku zbiegu przepisów ustawy – do 2000 zł.",
      "do 200 zł, a w przypadku wykroczeń przeciwko mieniu – do 500 zł.",
      "do 5000 zł, jeżeli ustawa szczegółowa tak stanowi."
    ],
    "correct": 0
  },
  {
    "question": "228. Kiedy nie można poprzestać na zastosowaniu środków oddziaływania wychowawczego wobec sprawcy wykroczenia należy:",
    "answers": [
      "Nałożyć grzywnę w drodze mandatu karnego albo skierować wniosek o ukaranie do sądu.",
      "Dokonać zatrzymania sprawcy na okres 48 godzin celem wyjaśnienia okoliczności sprawy.",
      "Pouczyć sprawcę i sporządzić notatkę urzędową bez wyciągania dalszych konsekwencji prawnych.",
      "Skierować sprawę do mediacji pomiędzy sprawcą a pokrzywdzonym."
    ],
    "correct": 0
  },
  {
    "question": "229. Wobec sprawcy wykroczenia nakłada się grzywnę lub kieruje wniosek o ukaranie, jeżeli nie można poprzestać na zastosowaniu środków oddziaływania wychowawczego, takich jak:",
    "answers": [
      "pouczenie, poprzez wskazanie sprawcy wykroczenia niezgodności jego zachowania z obowiązującymi przepisami, ze wskazaniem tych przepisów.",
      "nałożenie grzywny w wysokości symbolicznej 1 zł.",
      "wpisanie danych sprawcy do Krajowego Rejestru Karnego z adnotacją \"ostrzeżenie\".",
      "zobowiązanie sprawcy do wykonania nieodpłatnej pracy na cele społeczne w wymiarze 5 godzin."
    ],
    "correct": 0
  },
  {
    "question": "229a. Środkiem oddziaływania wychowawczego stosowanym przez Policję może być:",
    "answers": [
      "przekazanie pisemnej informacji pracodawcy lub organizacji społecznej, do której sprawca należy, gdy z charakteru czynu wynika, że stanowi on jednocześnie naruszenie dyscypliny służbowej.",
      "wezwanie rodziny sprawcy na rozmowę ostrzegawczą do jednostki Policji.",
      "zatrzymanie prawa jazdy za pokwitowaniem w przypadku drobnego wykroczenia drogowego.",
      "nałożenie mandatu karnego kredytowanego w minimalnej wysokości przewidzianej taryfikatorem."
    ],
    "correct": 0
  },
  {
    "question": "230. Konwoje wykonuje się na podstawie pisemnego polecenia sądu, które zostało wysłane do jednostki organizacyjnej Policji:",
    "answers": [
      "Nie później niż 14 dni przed datą czynności sądowej.",
      "Nie później niż 7 dni przed datą czynności sądowej.",
      "Niezwłocznie po wyznaczeniu terminu rozprawy, jednak nie później niż 3 dni przed.",
      "W dniu poprzedzającym czynność sądową."
    ],
    "correct": 0
  },
  {
    "question": "231. Osobą odpowiedzialną za właściwe uzbrojenie i wyposażenie konwojentów do konwoju jest:",
    "answers": [
      "Policjant przeprowadzający odprawę do służby.",
      "Dowódca konwoju.",
      "Dyżurny jednostki organizacyjnej Policji.",
      "Kierownik komórki konwojowej."
    ],
    "correct": 0
  },
  {
    "question": "232. Funkcjonariusz przed rozpoczęciem konwoju sprawdza tożsamość osób konwojowanych oraz zgodność depozytów zastrzeżonych z otrzymaną dokumentacją. Za przebieg i sposób wykonania tych czynności odpowiada:",
    "answers": [
      "Dowódca konwoju.",
      "Policjant przeprowadzający odprawę.",
      "Dyżurny jednostki zlecającej konwój.",
      "Kierownik sekcji ochronnej aresztu śledczego."
    ],
    "correct": 0
  },
  {
    "question": "233. Dowódca konwoju sprawdza, czy osoby konwojowane otrzymały prowiant dla konwoju, którego czas służby przekracza:",
    "answers": [
      "8 godzin.",
      "4 godziny.",
      "12 godzin.",
      "6 godzin."
    ],
    "correct": 0
  },
  {
    "question": "233. W trakcie konwoju nastąpiła zmiana trasy ze względu na katastrofę w ruchu lądowym. Konwój pojechał nową trasą ujętą jako trasa rezerwowa. O nagłej zmianie trasy dowódca konwoju poinformował bezpośredniego przełożonego prywatnym telefonem komórkowym. Czynność ta była prawidłowa, ponieważ:",
    "answers": [
      "dowódca konwoju powinien poinformować bezpośredniego przełożonego, dostępnymi środkami łączności, o każdorazowej zmianie trasy konwoju.",
      "dowódca konwoju może użyć prywatnego telefonu tylko w sytuacji zagrożenia życia, a w tym przypadku powinien użyć radiostacji.",
      "zmiana trasy na rezerwową nie wymaga informowania przełożonego w trakcie trwania konwoju, meldunek składa się po powrocie.",
      "dowódca konwoju ma obowiązek uzyskać zgodę przełożonego na zmianę trasy przed wykonaniem manewru skrętu."
    ],
    "correct": 0
  },
  {
    "question": "234. Po przybyciu pod budynek sądu, dowódca konwoju polecił jednemu z konwojentów wyjść z pojazdu i zapoznać się z topografią budynku sądu, z drogami dojścia do sali rozpraw oraz sprawdzenia stanu technicznego zabezpieczeń miejsca dla osób konwojowanych. Dowódca wydał to polecenie:",
    "answers": [
      "zgodnie z przepisami, gdyż dowódca konwoju zapoznaje się z topografią i zabezpieczeniami osobiście lub wyznacza konwojenta do realizacji tych czynności.",
      "niezgodnie z przepisami, ponieważ czynności sprawdzenia topografii i zabezpieczeń dowódca konwoju musi wykonać osobiście.",
      "niezgodnie z przepisami, ponieważ za sprawdzenie budynku sądu odpowiada wyłącznie Służba Więzienna lub Policja Sądowa.",
      "zgodnie z przepisami, ale tylko pod warunkiem, że konwój składa się z co najmniej 5 funkcjonariuszy."
    ],
    "correct": 0
  },
  {
    "question": "235. Dowódca konwoju odmówił przewozu depozytu, gdyż wydobywał się z niego silnie gryzący zapach, który podrażniał drogi oddechowe i powodował łzawienie. O zaistniałej sytuacji powiadomił bezpośredniego przełożonego, a całość czynności udokumentował:",
    "answers": [
      "Notatką służbową przekazywaną bezpośredniemu przełożonemu.",
      "Protokołem odmowy przyjęcia depozytu podpisanym przez osobę konwojowaną.",
      "Raportem specjalnym kierowanym do Komendanta Wojewódzkiego Policji.",
      "Wyłącznie wpisem w książce przebiegu służby dyżurnego jednostki."
    ],
    "correct": 0
  },
  {
    "question": "236. Dowódca konwoju może odstąpić od wykonania konwoju lub odmówić przyjęcia depozytu osoby konwojowanej jeżeli:",
    "answers": [
      "rozmiary lub właściwości depozytu uniemożliwiają prawidłowe wykonanie konwoju albo stwarzają zagrożenie dla życia lub zdrowia osób konwojowanych lub konwojentów.",
      "wartość depozytu przekracza kwotę ubezpieczenia pojazdu służbowego.",
      "depozyt nie został zapakowany w bezpieczne koperty przez jednostkę zlecającą, mimo że jego rozmiary są niewielkie.",
      "osoba konwojowana wyrazi sprzeciw co do sposobu zabezpieczenia jej mienia."
    ],
    "correct": 0
  },
  {
    "question": "237a. Dowódca konwoju może odstąpić od wykonania konwoju, jeżeli:",
    "answers": [
      "podczas przejmowania osoby konwojowanej ujawniono nieznane wcześniej okoliczności mogące mieć negatywny wpływ na prawidłowy przebieg konwoju lub bezpieczeństwo uczestników.",
      "osoba konwojowana jest agresywna słownie, ale nie stwarza fizycznego zagrożenia.",
      "czas trwania konwoju nieznacznie wydłuży się ze względu na prognozowane utrudnienia w ruchu drogowym.",
      "w składzie konwoju znajduje się funkcjonariusz o stażu służby krótszym niż 3 lata."
    ],
    "correct": 0
  },
  {
    "question": "238. W trakcie konwoju o zwiększonym zagrożeniu bezpieczeństwa przy użyciu dwóch pojazdów przemieszczających się autostradą pojazd z osobami konwojowanymi jest zabezpieczany przez pojazd ochraniający jadący:",
    "answers": [
      "Za nim.",
      "Przed nim.",
      "Równolegle pasem obok (w miarę możliwości).",
      "W odległości co najmniej 500 metrów przed nim."
    ],
    "correct": 0
  },
  {
    "question": "239. Plan wzmocnienia konwoju jest dokumentem:",
    "answers": [
      "Niejawnym.",
      "Jawnym.",
      "Wewnętrznym do wglądu tylko dla dowódcy konwoju.",
      "Jawnym, ale podlegającym archiwizacji przez 10 lat."
    ],
    "correct": 0
  },
  {
    "question": "240. Policjant jest uprawniony do pobierania odcisków linii papilarnych lub wymazu ze śluzówki policzków w celu identyfikacji osoby:",
    "answers": [
      "o nieustalonej tożsamości oraz osoby usiłującej ukryć swoją tożsamość, jeżeli ustalenie tożsamości w inny sposób nie jest możliwe.",
      "w każdym przypadku legitymowania, jeśli osoba nie posiada przy sobie dowodu osobistego.",
      "tylko wobec osób podejrzanych o popełnienie zbrodni zabójstwa.",
      "wyłącznie na polecenie sądu lub prokuratora zawarte w pisemnym postanowieniu."
    ],
    "correct": 0
  },
  {
    "question": "241. Policjant jest obowiązany powiadomić bezpośredniego przełożonego o planowanym wyjeździe zagranicznym, poza obszar Unii Europejskiej, na więcej niż:",
    "answers": [
      "3 dni.",
      "7 dni.",
      "14 dni.",
      "24 godziny."
    ],
    "correct": 0
  },
  {
    "question": "242. Po zakończeniu czynności legitymowania policjant ma obowiązek poinformować osobę o prawie złożenia zażalenia na:",
    "answers": [
      "Sposób przeprowadzenia tych czynności.",
      "Zasadność podjęcia interwencji.",
      "Podstawę prawną czynności.",
      "Zachowanie policjanta niezwiązane z czynnością."
    ],
    "correct": 0
  },
  {
    "question": "243. Prawo do urlopu w pełnym wymiarze policjant nabywa z upływem:",
    "answers": [
      "Roku służby.",
      "6 miesięcy służby.",
      "3 miesięcy służby.",
      "2 lat służby."
    ],
    "correct": 0
  },
  {
    "question": "244. Policjant zgodnie z art. 16 ust. 1 ustawy o Policji z dnia 6 kwietnia 1990 roku może:",
    "answers": [
      "Użyć środków przymusu bezpośredniego lub broni palnej",
      "Dokonać zatrzymania osoby.",
      "Odstąpić od czynności służbowych, w przypadku zagrożenia życia lub zdrowia funkcjonariusza.",
      "Dokonać przeszukania osoby."
    ],
    "correct": 0
  },
  {
    "question": "245. Policjant jest obowiązany niezwłocznie poinformować w pisemnym raporcie drogą służbową przełożonego właściwego w sprawach osobowych o:",
    "answers": [
      "zmianie lub ustaleniu pisowni nazwiska lub imienia oraz zmianie stanu cywilnego.",
      "każdym wyjeździe poza miasto, w którym pełni służbę.",
      "zakupie pojazdu mechanicznego o wartości powyżej 10.000 zł.",
      "podjęciu działalności charytatywnej w czasie wolnym od służby."
    ],
    "correct": 0
  },
  {
    "question": "245a. Policjant jest obowiązany niezwłocznie poinformować w pisemnym raporcie drogą służbową przełożonego właściwego w sprawach osobowych o:",
    "answers": [
      "wszczęciu i zakończeniu postępowania karnego lub postępowania karnego skarbowego przeciwko niemu, małżonkowi lub dzieciom pozostającym na jego utrzymaniu.",
      "otrzymaniu mandatu karnego za wykroczenie drogowe w wysokości do 100 zł (mandat drobny).",
      "zawarciu umowy kredytowej na okres dłuższy niż 5 lat.",
      "planowanym wyjeździe wypoczynkowym na terenie kraju."
    ],
    "correct": 0
  },
  {
    "question": "246. Policjant w dziedzinie bezpieczeństwa i higieny pracy podlega szkoleniu:",
    "answers": [
      "wstępnemu ogólnemu, wstępnemu na stanowisku służby oraz okresowemu.",
      "tylko wstępnemu ogólnemu i okresowemu co 5 lat.",
      "wyłącznie stanowiskowemu, przeprowadzanemu przez bezpośredniego przełożonego.",
      "specjalistycznemu w zakresie ratownictwa medycznego raz na rok."
    ],
    "correct": 0
  },
  {
    "question": "247. Policjant nie może podejmować zajęcia zarobkowego poza służbą bez:",
    "answers": [
      "Pisemnej zgody przełożonego.",
      "Powiadomienia Komendanta Wojewódzkiego Policji.",
      "Zgody właściwego prokuratora rejonowego.",
      "Opinii związków zawodowych."
    ],
    "correct": 0
  },
  {
    "question": "248. Policjant ma prawo zażądać okazania dokumentu potwierdzającego prawo do używania pojazdu, jeżeli pojazd ten nie jest zarejestrowany w Polsce na nazwisko osoby nim kierującej, na podstawie:",
    "answers": [
      "art. 129 ust. 3 pkt 2a ustawy Prawo o ruchu drogowym.",
      "art. 15 ust. 1 pkt 1 ustawy o Policji.",
      "art. 66 ust. 1 ustawy Prawo o ruchu drogowym.",
      "art. 120 Kodeksu wykroczeń."
    ],
    "correct": 0
  },
  {
    "question": "249. W ramach wykonywania kontroli ruchu drogowego w zakresie posiadanych uprawnień, strażnicy gminni (miejscy) upoważnieni są do:",
    "answers": [
      "zatrzymania pojazdu lub jadącego wierzchem.",
      "zatrzymywania dowodów rejestracyjnych w przypadku braku badań technicznych w każdym pojeździe.",
      "prowadzenia pościgów pojazdem uprzywilejowanym poza teren gminy.",
      "używania kolczatki drogowej do zatrzymania pojazdu."
    ],
    "correct": 0
  },
  {
    "question": "249a. W ramach wykonywania kontroli ruchu drogowego strażnicy gminni (miejscy) upoważnieni są do:",
    "answers": [
      "żądania od właściciela lub posiadacza pojazdu wskazania komu powierzył pojazd do kierowania lub używania w oznaczonym czasie.",
      "kontroli czasu pracy kierowców wykonujących przewóz drogowy ciężarówką powyżej 12 ton.",
      "zatrzymywania prawa jazdy za przekroczenie prędkości o 50 km/h w terenie zabudowanym.",
      "kontroli stanu trzeźwości kierujących przy użyciu analizatora wydechu w ramach rutynowych kontroli bez uzasadnionego podejrzenia."
    ],
    "correct": 0
  },
  {
    "question": "250. Kontrolę ruchu drogowego w stosunku do pojazdów nieprzestrzegających przepisów o wymiarach, masie lub nacisku osi mogą przeprowadzać:",
    "answers": [
      "Osoby działające w imieniu zarządcy drogi.",
      "Wyłącznie funkcjonariusze Inspekcji Transportu Drogowego.",
      "Strażnicy Leśni.",
      "Funkcjonariusze Służby Celno-Skarbowej w strefie nadgranicznej."
    ],
    "correct": 0
  },
{
"question": "251. Ujawnianie za pomocą stacjonarnych urządzeń rejestrujących zainstalowanych w pasie drogowym dróg publicznych naruszeń w postaci przekraczania dopuszczalnej prędkości i niestosowania się do sygnałów świetlnych, należy do:",
"answers": [
"Inspekcji Transportu Drogowego.",
"Policji.",
"Straży Gminnej lub Miejskiej.",
"Zarządcy drogi właściwego dla danego odcinka."
],
"correct": 0
},
{
"question": "252. Badaniu na zawartość alkoholu w wydychanym powietrzu obligatoryjnie należy poddać:",
"answers": [
"Kierującego w razie uczestniczenia w wypadku drogowym, w którym jest zabity lub ranny.",
"Każdego kierującego zatrzymanego do rutynowej kontroli drogowej w godzinach nocnych.",
"Kierującego, który popełnił wykroczenie przekroczenia prędkości o więcej niż 20 km/h.",
"Wyłącznie sprawcę kolizji drogowej, bez względu na skutki zdarzenia."
],
"correct": 0
},
{
"question": "253. Policjant zatrzyma prawo jazdy za pokwitowaniem w przypadku ujawnienia czynu polegającego na:",
"answers": [
"kierowaniu pojazdem z prędkością przekraczającą dopuszczalną o więcej niż 50 km/h na obszarze zabudowanym.",
"kierowaniu pojazdem z prędkością przekraczającą dopuszczalną o więcej niż 30 km/h na obszarze niezabudowanym.",
"kierowaniu pojazdem z prędkością przekraczającą dopuszczalną o więcej niż 50 km/h wyłącznie w strefie zamieszkania.",
"kierowaniu pojazdem z prędkością przekraczającą dopuszczalną o więcej niż 20 km/h w rejonie przejścia dla pieszych."
],
"correct": 0
},
{
"question": "253a. Policjant zatrzyma prawo jazdy za pokwitowaniem w razie:",
"answers": [
"uzasadnionego podejrzenia, że kierujący znajduje się w stanie nietrzeźwości lub w stanie po użyciu alkoholu albo środka działającego podobnie do alkoholu.",
"braku przy sobie dokumentu stwierdzającego zawarcie umowy ubezpieczenia OC.",
"odmowy przyjęcia mandatu karnego za wykroczenie porządkowe.",
"przewożenia w pojeździe bagażu zasłaniającego widoczność w lusterku wstecznym."
],
"correct": 0
},
{
"question": "253b. Policjant zatrzyma prawo jazdy za pokwitowaniem w razie stwierdzenia:",
"answers": [
"zniszczenia prawa jazdy w stopniu powodującym jego nieczytelność.",
"braku aktualnego adresu zamieszkania wpisanego w prawie jazdy.",
"nieznacznego zabrudzenia dokumentu, które nie utrudnia odczytania danych.",
"braku podpisu posiadacza na dokumencie prawa jazdy wydanym po 2015 roku."
],
"correct": 0
},
{
"question": "253c. Policjant zatrzyma prawo jazdy za pokwitowaniem w przypadku ujawnienia czynu polegającego na:",
"answers": [
"przewożeniu osób w liczbie przekraczającej liczbę miejsc określoną w dowodzie rejestracyjnym (pozwoleniu czasowym).",
"przewożeniu pasażera niekorzystającego z pasów bezpieczeństwa.",
"przewożeniu dziecka w foteliku bezpieczeństwa na przednim siedzeniu pojazdu tyłem do kierunku jazdy przy aktywnej poduszce powietrznej.",
"przewożeniu zwierzęcia w sposób utrudniający kierowanie pojazdem."
],
"correct": 0
},
{
"question": "253d. Policjant może zatrzymać prawo jazdy za pokwitowaniem w razie:",
"answers": [
"uzasadnionego podejrzenia, że kierowca popełnił przestępstwo lub wykroczenie, za które może być orzeczony zakaz prowadzenia pojazdów.",
"popełnienia przez kierowcę trzech wykroczeń w ruchu drogowym w ciągu jednego dnia, niezależnie od ich wagi.",
"uzasadnionego podejrzenia, że kierowca nie opłacił składki ubezpieczeniowej w terminie.",
"kierowania pojazdem niedopuszczonym do ruchu, nawet jeśli kierowca posiada uprawnienia."
],
"correct": 0
},
{
"question": "254. W sytuacji zatrzymania dokumentu pojazdu zarejestrowanego za granicą za naruszenia wymagań ochrony środowiska, dokument ten należy:",
"answers": [
"Pozostawia się w jednostce Policji, Straży Granicznej albo Krajowej Administracji Skarbowej przez okres 7 dni. Po upływie tego terminu dokument przekazywany jest przedstawicielstwu państwa, w którym pojazd jest zarejestrowany.",
"Przesyła się niezwłocznie, nie później niż w ciągu 24 godzin, do ambasady lub konsulatu państwa, w którym pojazd jest zarejestrowany.",
"Przechowuje się w depozycie sądowym do czasu uiszczenia kaucji przez kierującego pojazdem.",
"Zwraca się kierującemu po upływie 48 godzin, jeżeli zobowiąże się on do opuszczenia terytorium Rzeczypospolitej Polskiej."
],
"correct": 0
},
{
"question": "254a. Zwrotu zatrzymanego dokumentu pojazdu zarejestrowanego za granicą dokonuje się:",
"answers": [
"niezwłocznie po ustaniu przyczyny uzasadniającej jego zatrzymanie.",
"wyłącznie po okazaniu dowodu uiszczenia mandatu karnego w formie gotówkowej.",
"po upływie 14 dni od daty zatrzymania, niezależnie od usunięcia usterki.",
"tylko na wniosek przedstawicielstwa dyplomatycznego państwa rejestracji pojazdu."
],
"correct": 0
},
{
"question": "255. Kierujący pojazdem lub inny uczestnik ruchu drogowego może być badany w celu ustalenia w organizmie zawartości alkoholu lub obecności środka działającego podobnie do alkoholu na podstawie:",
"answers": [
"W toku kontroli ruchu drogowego uprawniony organ kontroli może poddać kierującego pojazdem lub inną osobę, w stosunku do której zachodzi uzasadnione podejrzenie, że mogła kierować pojazdem, badaniu w celu ustalenia w organizmie zawartości alkoholu lub obecności środka działającego podobnie do alkoholu.",
"Decyzji prokuratora wydanej na piśmie przed przystąpieniem do czynności kontrolnych.",
"Wniosku pasażera pojazdu lub innego uczestnika ruchu drogowego, pod warunkiem pokrycia kosztów badania.",
"Wyłącznie zgody osoby badanej; w przypadku braku zgody badanie nie może zostać przeprowadzone."
],
"correct": 0
},
{
"question": "256. Przed rozpoczęciem urlopu wypoczynkowego i dodatkowego policjant zobowiązany jest:",
"answers": [
"Pisemnie zawiadomić bezpośredniego przełożonego o przewidywanym miejscu pobytu i sposobie nawiązania z nim kontaktu podczas urlopu.",
"Ustnie poinformować dyżurnego jednostki o planowanym wyjeździe zagranicznym.",
"Zdać legitymację służbową oraz broń palną do depozytu jednostki macierzystej.",
"Uzyskać zgodę Komendanta Wojewódzkiego Policji na opuszczenie garnizonu."
],
"correct": 0
},
{
"question": "257. Służba w niedzielę lub święta oraz w godzinach nadliczbowych zaliczanych do pory nocnej nie może być pełniona bez zgody policjanta, który jest:",
"answers": [
"jedynym opiekunem dziecka do 8 lat lub osoby wymagającej stałej opieki.",
"rodzicem dziecka do lat 14, nawet jeśli drugi rodzic nie pracuje w służbach mundurowych.",
"w trakcie odbywania służby przygotowawczej (przez pierwsze 6 miesięcy).",
"członkiem zarządu związku zawodowego policjantów."
],
"correct": 0
},
{
"question": "257a. Służba w niedzielę lub święta oraz w godzinach nadliczbowych zaliczanych do pory nocnej nie może być pełniona bez zgody:",
"answers": [
"policjanta-kobiety karmiącej dziecko piersią.",
"policjanta wychowującego dziecko do lat 10, niezależnie od sytuacji rodzinnej.",
"każdego policjanta, który przekroczył 50. rok życia.",
"policjanta posiadającego stopień naukowy doktora."
],
"correct": 0
},
{
"question": "257b. Zgodnie z Rozporządzeniem w sprawie rozkładu czasu służby policjantów, w porze nocnej (w godzinach od 22:00 do 6:00) służby nie pełni (zakaz bezwzględny):",
"answers": [
"policjant-kobieta w ciąży.",
"policjant-kobieta karmiąca dziecko piersią (bez jej zgody).",
"policjant w służbie kandydackiej.",
"policjant bezpośrednio po powrocie ze zwolnienia lekarskiego trwającego powyżej 30 dni."
],
"correct": 0
},
{
"question": "258. Organizacja hierarchiczna to:",
"answers": [
"Stan wewnętrznego zorganizowania Policji w systemie podporządkowania, a także wzajemnych uprawnień i obowiązków organów Policji oraz policjantów i pracowników Policji.",
"Struktura podziału terytorialnego Policji na komendy wojewódzkie, powiatowe i miejskie.",
"System współpracy Policji z innymi służbami podległymi Ministrowi Spraw Wewnętrznych i Administracji.",
"Zbiór zasad określających kolejność mianowania na wyższe stopnie policyjne w korpusach osobowych."
],
"correct": 0
},
{
"question": "259. Droga służbowa to:",
"answers": [
"Sposób załatwiania spraw służbowych, polegający na przekazywaniu informacji lub dokumentów... przez podwładnych za pośrednictwem wszystkich kolejnych przełożonych aż do tego, który jest uprawniony do rozstrzygnięcia sprawy.",
"Procedura składania raportów bezpośrednio do Komendanta Głównego Policji z pominięciem niższych szczebli dowodzenia.",
"Trasa wyznaczona dla patrolu pieszego lub zmotoryzowanego w książce służby.",
"Sposób komunikowania się policjantów wyłącznie przy użyciu niejawnych środków łączności."
],
"correct": 0
},
{
"question": "260. Dwuosobowy patrol nieumundurowanych funkcjonariuszy Policji przystąpił do legitymowania młodego mężczyzny, który w miejscu publicznym spożywał alkohol. Dowódca patrolu okazał legitymację służbową, a następnie na żądanie osoby legitymowanej okazał ją w taki sposób, by umożliwić jej odnotowanie danych zawartych w legitymacji. Postępowanie dowódcy patrolu było:",
"answers": [
"Prawidłowe.",
"Prawidłowe, ponieważ policjant nieumundurowany tylko okazuje legitymację bez możliwości spisywania danych.",
"Nieprawidłowe, ponieważ policjant powinien wręczyć legitymację osobie legitymowanej do rąk własnych.",
"Nieprawidłowe, ponieważ przy osobie nietrzeźwej odstępuje się od okazywania legitymacji służbowej."
],
"correct": 0
},
{
"question": "261. Policjant ogniwa patrolowo-interwencyjnego pełni służby trwające 8 godzin w zmianowym rozkładzie czasu służby. Pomiędzy służbami pełnionymi w porze nocnej policjantowi udzielana jest przerwa w wymiarze 10 godzin. Wymieniony rozkład czasu służby policjanta jest:",
"answers": [
"Nieprawidłowy. Po 8 godzinach służby policjantowi udziela się co najmniej 11 godzin czasu wolnego, a jeżeli pełnił on służbę w porze nocnej – co najmniej 14 godzin czasu wolnego.",
"Prawidłowy. Przerwa wypoczynkowa musi wynosić minimum tyle, ile trwała ostatnia służba, plus 2 godziny na dojazd.",
"Prawidłowy, pod warunkiem że policjant wyraził na to pisemną zgodę.",
"Nieprawidłowy, ponieważ po służbie nocnej przysługuje zawsze 24 godziny czasu wolnego, niezależnie od długości zmiany."
],
"correct": 0
},
{
"question": "261a. W zmianowym rozkładzie czasu służby policjantowi, po zakończeniu służby trwającej 12 godzin, udziela się czasu wolnego w wymiarze co najmniej:",
"answers": [
"24 godzin, a w przypadku pełnienia służby w porze nocnej czas ten może być wydłużony do 48 godzin.",
"12 godzin.",
"11 godzin, a jeśli służba była w nocy – 14 godzin.",
"36 godzin."
],
"correct": 0
},
{
"question": "262. Policjantka po powrocie z urlopu macierzyńskiego zawiadomiła raportem swojego bezpośredniego przełożonego o tym, że nadal karmi piersią swoje dziecko. Za zgodą policjantki pełni ona służby w niedzielę w godzinach 22:00–06:00. Sytuacja ta:",
"answers": [
"Jest zgodna z rozporządzeniem – służba w niedzielę lub święta oraz w godzinach nadliczbowych zaliczanych do pory nocnej nie może być pełniona przez kobietę karmiącą dziecko piersią bez jej zgody.",
"Jest niezgodna z rozporządzeniem, ponieważ kobieta karmiąca piersią objęta jest bezwzględnym zakazem pracy w porze nocnej, z którego nie może zrezygnować.",
"Jest zgodna z rozporządzeniem, pod warunkiem uzyskania dodatkowej zgody lekarza medycyny pracy.",
"Jest niezgodna z rozporządzeniem, ponieważ służba w niedziele jest zabroniona dla matek dzieci do lat 4."
],
"correct": 0
},
{
"question": "263. Na interwencji domowej kom. Tomasz Opoka wydał swojemu koledze z patrolu post. Adamowi Bąk polecenie, by ten zdjął kajdanki bezprawnie zatrzymanemu mężczyźnie. Zachowanie kom. Tomasza Opoki było:",
"answers": [
"Prawidłowe. Każdy policjant starszy stopniem jest zobowiązany do wydania policjantowi młodszemu stopniem, chociażby nie był podwładnym, stosownego polecenia w celu przywrócenia zgodności z prawem wykonywanej czynności służbowej.",
"Bezwarunkowo nieprawidłowe.",
"Prawidłowe, ale pozostające w wyłącznej ocenie policjanta, bez względu na wyrządzone szkody.",
"Prawidłowe, ale tylko w warunkach zapewniających przewagę liczebną nad osobą, wobec której są używane."
],
"correct": 0
},
{
"question": "264. Posterunkowy Wiesław Kąt zauważył, że kolega z patrolu post. Radosław Flisz, w zamian za odstąpienie od czynności służbowych, przyjął od legitymowanego przez nich młodego mężczyzny banknot w wysokości 100 zł. Post. Wiesław Kąt o sytuacji tej niezwłocznie poinformował Biuro Spraw Wewnętrznych Policji (BSWP). Obaj pełnią służbę w komendzie powiatowej Policji. Postępowanie post. Wiesława Kąta było:",
"answers": [
"Zgodne z zarządzeniem. Policjant, który uzyskał informacje o przestępstwie ściganym z oskarżenia publicznego, może – pomijając drogę służbową – przekazać je bezpośrednio komórce organizacyjnej BSWP.",
"Niezgodne z zarządzeniem. Policjant zawsze musi zachować drogę służbową i najpierw poinformować bezpośredniego przełożonego.",
"Niezgodne z zarządzeniem. W przypadku korupcji należy zawiadomić bezpośrednio prokuratora, a nie komórki policyjne.",
"Zgodne z zarządzeniem, ale tylko wtedy, gdy bezpośredni przełożony jest nieobecny w służbie."
],
"correct": 0
},
{
"question": "265. Decyzje dotyczące dyscypliny służbowej i stosowania wyróżnień oraz kar dyscyplinarnych, w jednostce organizacyjnej Policji, co do zasady podejmuje:",
"answers": [
"Kierownik jednostki organizacyjnej, stosownie do zakresu swoich uprawnień.",
"Bezpośredni przełożony policjanta, niezależnie od zajmowanego stanowiska.",
"Rzecznik dyscyplinarny prowadzący postępowanie wyjaśniające.",
"Komendant Główny Policji we wszystkich sprawach dotyczących oficerów."
],
"correct": 0
},
{
"question": "266. Postępowanie kwalifikacyjne w stosunku do kandydata ubiegającego się o przyjęcie do służby w Policji w charakterze członka personelu lotniczego, posiadającego uprawnienia lotnicze w określonej specjalności odbywa się z pominięciem:",
"answers": [
"Testu wiedzy, testu sprawności fizycznej oraz testu psychologicznego.",
"Rozmowy kwalifikacyjnej oraz komisji lekarskiej.",
"Wyłącznie testu wiedzy i postępowania sprawdzającego.",
"Testu psychologicznego i badania psychofizjologicznego (wariografu)."
],
"correct": 2
},
{
"question": "266a. Standardowe postępowanie kwalifikacyjne do służby w Policji (dla kandydatów nieobjętych szczególnymi wyjątkami) składa się między innymi z:",
"answers": [
"Testu wiedzy, testu sprawności fizycznej, testu psychologicznego oraz rozmowy kwalifikacyjnej.",
"Testu wiedzy, testu sprawności fizycznej, ale bez testu psychologicznego, który wykonuje się dopiero w szkole policji.",
"Wyłącznie rozmowy kwalifikacyjnej i ustalenia zdolności fizycznej i psychicznej przez komisję lekarską.",
"Testu sprawności fizycznej i egzaminu ze strzelania."
],
"correct": 0
},
{
"question": "267. Kandydat ubiegający się o ponowne przyjęcie do służby w Policji, który dobrowolnie zwolnił się ze służby, musi spełniać następujące kryteria:",
"answers": [
"Służbę w Policji może pełnić obywatel polski o nieposzlakowanej opinii, który nie był skazany prawomocnym wyrokiem sądu za przestępstwo lub przestępstwo skarbowe, korzystający z pełni praw publicznych, posiadający co najmniej wykształcenie średnie lub średnie branżowe oraz zdolność fizyczną i psychiczną do służby w formacjach uzbrojonych, podległych szczególnej dyscyplinie służbowej, której gotów jest się podporządkować, a także dający rękojmię zachowania tajemnicy stosownie do wymogów określonych w przepisach o ochronie informacji niejawnych.",
"Służbę w Policji może pełnić obywatel Unii Europejskiej, który nie był karany za przestępstwa umyślne, posiadający co najmniej wykształcenie podstawowe oraz uregulowany stosunek do służby wojskowej.",
"Służbę w Policji może pełnić obywatel polski, który ukończył 21 lat, posiada wykształcenie wyższe magisterskie oraz nie był karany karą pozbawienia wolności powyżej lat 2.",
"Służbę w Policji może pełnić osoba bezpaństwowa stale zamieszkująca w RP, posiadająca wykształcenie zawodowe i zdolność fizyczną potwierdzoną przez komisję lekarską."
],
"correct": 0
},
{
"question": "267a. Aby pełnić służbę w Policji, kandydat musi posiadać wykształcenie co najmniej:",
"answers": [
"średnie lub średnie branżowe.",
"wyższe licencjackie.",
"zasadnicze zawodowe.",
"gimnazjalne."
],
"correct": 0
},
{
"question": "268. Postępowanie kwalifikacyjne zarządza i prowadzi:",
"answers": [
"Komendant Główny Policji albo komendant wojewódzki (Stołeczny) Policji.",
"Minister Spraw Wewnętrznych i Administracji.",
"Komendant Powiatowy (Miejski) Policji właściwy dla miejsca zamieszkania kandydata.",
"Wojewoda właściwy terytorialnie."
],
"correct": 0
},
{
"question": "269. Przed podjęciem służby policjant składa:",
"answers": [
"Ślubowanie.",
"Przysięgę wojskową.",
"Deklarację lojalności wobec Konstytucji RP.",
"Oświadczenie o oddaniu się hierarchizacji."
],
"correct": 0
},
{
"question": "270. Osobę przyjętą do służby w Policji mianuje się policjantem w służbie przygotowawczej na okres:",
"answers": [
"3 lat.",
"2 lat.",
"1 roku.",
"5 lat."
],
"correct": 0
},
{
"question": "271. Przełożony może przedłużyć okres służby przygotowawczej policjanta w razie przerwy w wykonywaniu przez policjanta obowiązków służbowych, trwającej dłużej niż:",
"answers": [
"3 miesiące.",
"1 miesiąc.",
"6 miesięcy.",
"14 dni."
],
"correct": 0
},
{
"question": "272. Policjant może być przeniesiony do pełnienia służby albo delegowany do czasowego pełnienia służby w innej jednostce organizacyjnej Policji lub w innej miejscowości:",
"answers": [
"Z urzędu lub na własną prośbę.",
"Wyłącznie na własną prośbę umotywowaną ważnymi względami rodzinnymi.",
"Wyłącznie z urzędu w przypadkach stanu wyższej konieczności.",
"Jedynie za zgodą związków zawodowych działających w jednostce."
],
"correct": 0
},
{
"question": "273. Policjanta zwalnia się ze służby m.in. w wypadku:",
"answers": [
"orzeczenia trwałej niezdolności do służby przez komisję lekarską.",
"przebywania na zwolnieniu lekarskim przez okres dłuższy niż 30 dni w roku kalendarzowym.",
"otrzymania nagany w postępowaniu dyscyplinarnym.",
"osiągnięcia przez policjanta wieku 55 lat, niezależnie od stażu służby."
],
"correct": 0
},
{
"question": "273a. Policjanta zwalnia się ze służby w przypadku:",
"answers": [
"skazania prawomocnym wyrokiem sądu za przestępstwo lub przestępstwo skarbowe, umyślne, ścigane z oskarżenia publicznego.",
"wszczęcia przeciwko niemu postępowania karnego.",
"skazania nieprawomocnym wyrokiem sądu I instancji.",
"ukarania mandatem karnym za wykroczenie drogowe."
],
"correct": 0
},
{
"question": "273b. Policjanta zwalnia się ze służby w przypadku:",
"answers": [
"zrzeczenia się obywatelstwa polskiego lub nabycia obywatelstwa innego państwa.",
"zawarcia związku małżeńskiego z obywatelem innego państwa.",
"wyjazdu zagranicznego na okres dłuższy niż 2 tygodnie w celach turystycznych.",
"utraty legitymacji służbowej z winy nieumyślnej."
],
"correct": 0
},
{
"question": "274. Policjanta nie można zwolnić ze służby w okresie ciąży, w czasie urlopu macierzyńskiego, urlopu na warunkach urlopu macierzyńskiego, urlopu ojcowskiego, urlopu rodzicielskiego lub urlopu wychowawczego, chyba że:",
"answers": [
"wymierzona została kara dyscyplinarna wydalenia ze służby.",
"policjant otrzymał obniżony dodatek służbowy.",
"przełożony stwierdził niską przydatność do służby w okresie poprzedzającym urlop.", 
"policjant przebywa na zwolnieniu lekarskim w związku z ciążą."
],
"correct": 0
},
{
"question": "274a. Ochrona przed zwolnieniem policjanta w okresie ciąży lub urlopów związanych z rodzicielstwem nie obowiązuje, gdy zachodzi konieczność:",
"answers": [
"likwidacji jednostki Policji lub jej reorganizacji połączonej ze zmniejszeniem obsady etatowej, jeżeli przeniesienie policjanta do innej jednostki lub na niższe stanowisko służbowe nie jest możliwe.",
"przeniesienia policjanta na wyższe stanowisko służbowe w innym mieście.",
"zmiany systemu czasu służby z jednozmianowego na wielozmianowy.",
"przeprowadzenia rutynowej atestacji stanowisk pracy."
],
"correct": 0
},
{
"question": "275. Policjanta zawiesza się w czynnościach służbowych w razie wszczęcia przeciwko niemu postępowania karnego w sprawie o przestępstwo lub przestępstwo skarbowe, umyślne, ścigane z oskarżenia publicznego na okres nie dłuższy niż:",
"answers": [
"Na czas nie dłuższy niż 3 miesiące.",
"Na czas nie dłuższy niż 1 miesiąc.",
"Na czas trwania postępowania przygotowawczego.",
"Na okres 12 miesięcy."
],
"correct": 0
},
{
"question": "275a. W szczególnie uzasadnionych przypadkach okres zawieszenia w czynnościach służbowych (o którym mowa w art. 39 ust. 1) można przedłużyć:",
"answers": [
"do czasu ukończenia postępowania karnego.",
"maksymalnie o kolejne 3 miesiące.",
"do czasu wniesienia aktu oskarżenia do sądu.",
"nie można go przedłużyć, policjant musi wrócić do służby po 3 miesiącach."
],
"correct": 0
},
{
"question": "276. W szczególnie uzasadnionych przypadkach okres zawieszenia policjanta w czynnościach służbowych można przedłużyć:",
"answers": [
"Do czasu ukończenia postępowania karnego.",
"Na okres nie dłuższy niż 12 miesięcy od daty zawieszenia.",
"Do czasu prawomocnego zakończenia postępowania dyscyplinarnego.",
"Wyłącznie na okres kolejnych 3 miesięcy."
],
"correct": 0
},
{
"question": "277. W korpusie oficerów młodszych Policji wyróżniamy stopień:",
"answers": [
"Podkomisarz, komisarz, nadkomisarz.",
"Aspirant, starszy aspirant, aspirant sztabowy.",
"Podinspektor, młodszy inspektor, inspektor.",
"Sierżant, starszy sierżant, sierżant sztabowy."
],
"correct": 0
},
{
"question": "277a. W korpusie aspirantów Policji wyróżniamy stopień:",
"answers": [
"Młodszy aspirant, aspirant, starszy aspirant, aspirant sztabowy.",
"Sierżant sztabowy, młodszy aspirant, aspirant.",
"Aspirant, starszy aspirant, podkomisarz.",
"Starszy sierżant, sierżant sztabowy, młodszy aspirant."
],
"correct": 0
},
{
"question": "278. Przełożonym wszystkich funkcjonariuszy Policji jest:",
"answers": [
"Komendant Główny Policji.",
"Minister Spraw Wewnętrznych i Administracji.",
"Prezydent Rzeczypospolitej Polskiej.",
"Prezes Rady Ministrów."
],
"correct": 0
},
{
"question": "279. Komendanta Głównego Policji powołuje i odwołuje:",
"answers": [
"Prezes Rady Ministrów na wniosek ministra właściwego do spraw wewnętrznych.",
"Prezydent Rzeczypospolitej Polskiej na wniosek Prezesa Rady Ministrów.",
"Minister Spraw Wewnętrznych i Administracji samodzielnie.",
"Sejm Rzeczypospolitej Polskiej bezwzględną większością głosów."
],
"correct": 0
},
{
"question": "280. Prawo do uposażenia powstaje z dniem mianowania policjanta:",
"answers": [
"Na stanowisko służbowe.",
"Do służby w Policji (z dniem ślubowania).",
"Na pierwszy stopień policyjny.",
"Z dniem faktycznego przystąpienia do wykonywania obowiązków (pierwszej służby)."
],
"correct": 0
},
{
"question": "281. Policjanci na ubiorach umundurowania oraz na nakryciach głowy noszą:",
"answers": [
"Dystynkcje i znaki identyfikacyjne.",
"Wyłącznie imiennik oraz znak jednostki.",
"Tylko dystynkcje określające stopień policyjny.",
"Godło państwowe oraz numer identyfikacyjny (bez dystynkcji)."
],
"correct": 0
},
{
"question": "282. Policjanci i pracownicy Policji są obowiązani do zachowania:",
"answers": [
"Drogi służbowej.",
"Pełnej anonimowości w kontaktach z mediami.",
"Zasady wyłączności służbowej.",
"Tajemnicy korespondencji prywatnej w godzinach służby."
],
"correct": 0
},
{
"question": "283. Policjant nałożył mandat karny kredytowany w wysokości 100 zł na sprawcę wykroczenia zaśmiecania miejsca publicznego. Sprawca skorzystał z przysługującego mu prawa do odmowy przyjęcia mandatu. W tej sytuacji organ, którego funkcjonariusz nałożył grzywnę:",
"answers": [
"Występuje do sądu z wnioskiem o ukaranie.",
"Zatrzymuje sprawcę do czasu uiszczenia grzywny.",
"Nakłada grzywnę w drodze decyzji administracyjnej z rygorem natychmiastowej wykonalności.",
"Odstępuje od ukarania i stosuje pouczenie."
],
"correct": 0
},
{
"question": "284. Policjanci zatrzymali osobę ujętą na gorącym uczynku popełnienia wykroczenia (ze względu na brak możliwości ustalenia jej tożsamości). Zatrzymany może złożyć zażalenie do sądu, w celu zbadania:",
"answers": [
"Zasadności, legalności oraz prawidłowości zatrzymania.",
"Wyłącznie legalności zatrzymania pod kątem formalnym.",
"Tylko zasadności zatrzymania (czy było potrzebne).",
"Prawidłowości sporządzenia protokołu zatrzymania."
],
"correct": 0
},
{
"question": "285. Naoczny świadek przestępstwa rozboju, po bezpośrednim pościgu za sprawcą, dokonał jego ujęcia, po czym niezwłocznie oddał w ręce Policji. Zachowanie swoje uzasadnił faktem, że istniała obawa ukrycia się sprawcy. Postępowanie obywatela, który dokonał ujęcia było:",
"answers": [
"Prawidłowe, ponieważ każdy ma prawo ująć osobę na gorącym uczynku przestępstwa lub w pościgu podjętym bezpośrednio po popełnieniu przestępstwa, jeżeli zachodzi obawa ukrycia się tej osoby lub nie można ustalić jej tożsamości.",
"Nieprawidłowe, ponieważ środki przymusu może stosować tylko Policja.",
"Prawidłowe, ale tylko pod warunkiem, że sprawca wyraził zgodę na oczekiwanie na patrol.",
"Nieprawidłowe, obywatel powinien jedynie powiadomić służby i obserwować sprawcę z ukrycia."
],
"correct": 0
},
{
"question": "286. W jakiej sytuacji, zgodnie z ustawą o środkach przymusu bezpośredniego i broni palnej, należy odstąpić od użycia lub wykorzystania środków przymusu bezpośredniego?",
"answers": [
"Od użycia lub wykorzystania środków przymusu bezpośredniego lub broni palnej należy odstąpić, gdy cel ich użycia lub wykorzystania został osiągnięty.",
"Gdy osoba, wobec której użyto środków, stawia bierny opór.",
"Gdy upłynął czas 15 minut od momentu rozpoczęcia interwencji.",
"Wyłącznie na wyraźne polecenie dyżurnego jednostki."
],
"correct": 0
},
{
"question": "286a. Środków przymusu bezpośredniego używa się lub wykorzystuje się je w sposób:",
"answers": [
"niezbędny do osiągnięcia celów tego użycia lub wykorzystania, proporcjonalnie do stopnia zagrożenia, wybierając środek o jak najmniejszej dolegliwości.",
"gwarantujący natychmiastowe obezwładnienie, niezależnie od skutków dla zdrowia osoby.",
"dowolny, pozostawiony do wyłącznej oceny policjanta, bez względu na wyrządzone szkody.",
"zapewniający przewagę liczebną nad osobą, wobec której są używane."
],
"correct": 0
},
{
"question": "287. Zakazy podmiotowe użycia środków przymusu bezpośredniego wobec kobiet o widocznej ciąży, osób, których wygląd wskazuje na wiek do 13 lat, oraz osób o widocznej niepełnosprawności nie obowiązują (można użyć innych środków niż siła fizyczn:",
"answers": [
"W przypadku, gdy zachodzi konieczność odparcia bezpośredniego, bezprawnego zamachu na życie lub zdrowie uprawnionego lub innej osoby, a użycie siły fizycznej wobec tych osób jest niewystarczające lub niemożliwe.",
"W przypadku, gdy osoby te dokonują niszczenia mienia o znacznej wartości.",
"W sytuacji, gdy osoby te uciekają z miejsca zdarzenia (pościg).",
"Gdy osoby te nie wykonują poleceń wydawanych przez policjanta, a zachodzi podejrzenie popełnienia wykroczenia."
],
"correct": 0
},
{
"question": "288. Zgodnie z ustawą o środkach przymusu bezpośredniego i broni palnej, środków tych można użyć lub wykorzystać je w celu:",
"answers": [
"pokonania biernego oporu.",
"wymuszenia zeznań od osoby podejrzanej o popełnienie przestępstwa.",
"ukarania osoby za niewłaściwe zachowanie w miejscu publicznym.",
"zastraszenia osoby w celu uzyskania informacji operacyjnych."
],
"correct": 0
},
{
"question": "288a. Jedną z przesłanek użycia środków przymusu bezpośredniego wymienioną w art. 11 ustawy o środkach przymusu bezpośredniego i broni palnej jest konieczność:",
"answers": [
"przeciwdziałania czynnościom zmierzającym do autoagresji.",
"przymusowego doprowadzenia osoby na badanie lekarskie bez wyraźnej podstawy prawnej.",
"wymuszenia na osobie przyjęcia mandatu karnego.",
"prewencyjnego obezwładnienia osoby, która zachowuje się spokojnie, ale jest znana Policji."
],
"correct": 0
},
{
"question": "288b. Środków przymusu bezpośredniego można użyć w przypadku konieczności przeciwdziałania:",
"answers": [
"niszczeniu mienia.",
"naruszeniu ciszy nocnej, gdy sprawca reaguje na pouczenia.",
"spożywaniu alkoholu w miejscu publicznym przez osobę zachowującą się spokojnie.",
"paleniu tytoniu w miejscu objętym zakazem."
],
"correct": 0
},
{
"question": "288c. Użycie środków przymusu bezpośredniego jest dopuszczalne w celu zapewnienia bezpieczeństwa:",
"answers": [
"konwoju lub doprowadzenia.",
"przejazdu kolumny pojazdów weselnych.",
"zgromadzenia publicznego, które przebiega w sposób pokojowy i legalny.",
"imprezy masowej, na której nie występują zagrożenia."
],
"correct": 0
},
{
"question": "288d. Funkcjonariusz może użyć środków przymusu bezpośredniego w celu wyegzekwowania:",
"answers": [
"wymaganego prawem zachowania zgodnie z wydanym przez uprawnionego poleceniem.",
"prośby skierowanej do obywatela, niemającej oparcia w przepisach prawa.",
"przeprosin od sprawcy wykroczenia wobec osoby pokrzywdzonej.",
"dobrowolnego datku na cele społeczne."
],
"correct": 0
},
{
"question": "288e. Odparcie bezpośredniego, bezprawnego zamachu jest przesłanką do użycia środków przymusu bezpośredniego, gdy zamach ten jest skierowany na:",
"answers": [
"życie, zdrowie lub wolność uprawnionego lub innej osoby.",
"wyłącznie życie lub zdrowie funkcjonariusza (bez osób postronnych).",
"dobra osobiste funkcjonariusza takie jak cześć i dobre imię.",
"godność urzędu, który reprezentuje funkcjonariusz."
],
"correct": 0
},
{
"question": "288f. Podczas interwencji domowej mężczyzna zamknął się w pokoju i zaczął głośno krzyczeć, że zrobi sobie krzywdę. Po wyważeniu drzwi policjanci zauważyli, że mężczyzna próbuje pociąć sobie przedramię kawałkiem szkła. Funkcjonariusze użyli siły fizycznej, aby odebrać mu niebezpieczny przedmiot i go obezwładnić. Działanie policjantów było:",
"answers": [
"Prawidłowe, ponieważ środków przymusu bezpośredniego można użyć w celu przeciwdziałania czynnościom zmierzającym do autoagresji.",
"Nieprawidłowe, ponieważ środki przymusu można stosować tylko w przypadku ataku na policjanta lub inną osobę, a nie na samego siebie.",
"Nieprawidłowe, ponieważ w przypadku prób samobójczych należy wyłącznie prowadzić negocjacje do czasu przyjazdu lekarza psychiatry.",
"Prawidłowe, ale tylko pod warunkiem, że mężczyzna był pod wpływem alkoholu lub środków odurzających."
],
"correct": 0
},
{
"question": "289. Zasada minimalizacji skutków obowiązująca przy użyciu środków przymusu mówi o tym, że:",
"answers": [
"Środków przymusu bezpośredniego lub broni palnej używa się lub wykorzystuje się je w sposób wyrządzający możliwie najmniejszą szkodę.",
"Środków przymusu używa się w sposób gwarantujący natychmiastowe i bezwzględne podporządkowanie się osoby wydawanym poleceniom.",
"Środki przymusu dobiera się tak, aby wywołać u osoby jak największy efekt psychologiczny, niezależnie od ewentualnych szkód fizycznych.",
"Policjant ma obowiązek użyć środka najmniej dolegliwego, nawet jeśli ocenia, że będzie on nieskuteczny."
],
"correct": 0
},
{
"question": "290. Użycie siły fizycznej w postaci zadawania uderzeń jako środka przymusu jest dopuszczalne, gdy:",
"answers": [
"Używając siły fizycznej lub wykorzystując siłę fizyczną, nie zadaje się uderzeń, chyba że uprawniony działa w celu odparcia zamachu na życie lub zdrowie własne lub innych osób albo na mienie lub przeciwdziała ucieczce.",
"Osoba stawia bierny opór i nie reaguje na polecenia słowne funkcjonariusza.",
"Policjant uzna to za konieczne dla przyspieszenia czynności legitymowania osoby agresywnej słownie.",
"Zachodzi konieczność wyegzekwowania od osoby opuszczenia pojazdu, a inne chwyty transportowe okazały się nieskuteczne (przy braku zamachu/ucieczki)."
],
"correct": 0
},
{
"question": "291. W wypadku zranienia osoby w wyniku zastosowania środka przymusu bezpośredniego policjant dokumentuje ten fakt w formie:",
"answers": [
"Notatki służbowej.",
"Wyłącznie meldunku ustnego przekazanego dyżurnemu jednostki.",
"Protokołu zatrzymania osoby, bez sporządzania dodatkowej dokumentacji.",
"Wpisu do książki przebiegu służby, co jest wystarczającą formą dokumentacji."
],
"correct": 0
},
{
"question": "292. Konia służbowego używa się w celu:",
"answers": [
"Kontroli przemieszczania się grupy osób, wykorzystując jego masę.",
"Stratowania osób zagrażających bezpośrednio życiu policjanta.",
"Wyłącznie w celach reprezentacyjnych podczas uroczystości państwowych.",
"Transportu osób zatrzymanych w terenie trudno dostępnym."
],
"correct": 0
},
{
"question": "293. Wodnych środków obezwładniających używa się w celu:",
"answers": [
"Krótkotrwałego obezwładnienia osoby lub wykorzystuje się je w celu krótkotrwałego obezwładnienia zwierzęcia.",
"Trwałego oznaczenia osób biorących udział w nielegalnym zgromadzeniu.",
"Schłodzenia tłumu w upalne dni podczas imprez masowych.",
"Rozpraszania dymu lub gazów bojowych użytych przez demonstrantów."
],
"correct": 0
},
{
"question": "294. Środek przymusu bezpośredniego w postaci wodnych środków obezwładniających policjant wykorzysta w celu:",
"answers": [
"krótkotrwałego obezwładnienia osoby lub wykorzystuje się je w celu krótkotrwałego obezwładnienia zwierzęcia.",
"Wywołania paniki w tłumie w celu jego szybszego rozproszenia.",
"Oznaczenia liderów zamieszek za pomocą domieszek farby (jako cel główny, a nie funkcja dodatkow.",
"Zgaszenia pożaru wywołanego przez uczestników zamieszek (jest to zadanie Straży Pożarnej)."
],
"correct": 0
},
{
"question": "295. W celu wyegzekwowania wymaganego prawem zachowania zgodnie z wydanym przez uprawnionego poleceniem stosuje się:",
"answers": [
"Siłę fizyczną, kajdanki, pałkę służbową, wodne środki obezwładniające, chemiczne środki obezwładniające oraz celę zabezpieczającą.",
"Siłę fizyczną, broń palną, granaty hukowe oraz psy służbowe.",
"Wyłącznie siłę fizyczną i chwyty obezwładniające, gdyż użycie sprzętu wymaga wyższej konieczności.",
"Paralizator, broń gładkolufową oraz siatki obezwładniające."
],
"correct": 0
},
{
"question": "295a. Psa służbowego można użyć lub wykorzystać w celu:",
"answers": [
"Ścigania osoby podejrzanej o popełnienie przestępstwa.",
"Przesłuchania osoby w celu wywarcia na niej presji psychicznej.",
"Pilnowania radiowozu, gdy policjanci wykonują czynności w budynku.",
"Ukarana sprawcy wykroczenia drogowego (jako środek represji)."
],
"correct": 0
},
{
"question": "295b. Decyzję o użyciu lub wykorzystaniu środka przymusu bezpośredniego podejmuje:",
"answers": [
"Uprawniony (policjant) samodzielnie, a w przypadku działania w pododdziale zwartym – dowódca tego pododdziału.",
"Zawsze dyżurny jednostki po otrzymaniu meldunku radiowego.",
"Prokurator obecny na miejscu zdarzenia.",
"Komendant Powiatowy Policji w drodze pisemnego rozkazu."
],
"correct": 0
},
{
"question": "295c. Odstępuje się od użycia lub wykorzystania środków przymusu bezpośredniego, gdy:",
"answers": [
"Cel ich użycia lub wykorzystania został osiągnięty.",
"Osoba, wobec której są używane, zaczęła krzyczeć.",
"Minął określony czas, np. 5 minut od rozpoczęcia interwencji.",
"Świadkowie zdarzenia zaczęli nagrywać interwencję telefonami."
],
"correct": 0
},
{
"question": "296. Do podstawowych zadań Policji należy:",
"answers": [
"ochrona życia i zdrowia ludzi oraz mienia przed bezprawnymi zamachami naruszającymi te dobra.",
"prowadzenie wywiadu wojskowego poza granicami Rzeczypospolitej Polskiej.",
"orzekanie o winie i wymierzanie kar w sprawach o przestępstwa pospolite.",
"uchwalanie aktów prawa miejscowego w zakresie bezpieczeństwa i porządku publicznego."
],
"correct": 0
},
{
"question": "296a. Do podstawowych zadań Policji należy m.in.:",
"answers": [
"ochrona bezpieczeństwa i porządku publicznego, w tym zapewnienie spokoju w miejscach publicznych oraz w środkach publicznego transportu i komunikacji publicznej, w ruchu drogowym i na wodach przeznaczonych do powszechnego korzystania.",
"zapewnienie ochrony fizycznej wszystkim budynkom administracji samorządowej na terenie kraju.",
"kontrola biletów w środkach komunikacji miejskiej oraz nakładanie opłat dodatkowych za ich brak.",
"prowadzenie ewidencji ludności oraz wydawanie dowodów osobistych obywatelom RP."
],
"correct": 0
},
{
"question": "296b. Zgodnie z ustawą, zadaniem Policji jest ochrona obiektów stanowiących siedziby członków Rady Ministrów, z wyłączeniem obiektów służących:",
"answers": [
"Ministrowi Obrony Narodowej i Ministrowi Sprawiedliwości.",
"Ministrowi Spraw Zagranicznych i Ministrowi Zdrowia.",
"Ministrowi Aktywów Państwowych i Ministrowi Finansów.",
"Ministrowi Kultury i Dziedzictwa Narodowego."
],
"correct": 0
},
{
"question": "297. Policja składa się z następujących rodzajów służb:",
"answers": [
"Kryminalnej, śledczej, spraw wewnętrznych, prewencyjnej, kontrterrorystycznej, wspomagającej oraz sądowej.",
"Kryminalnej, śledczej i dochodzeniowej, prewencyjnej, administracyjnej oraz żandarmerii policyjnej.",
"Prewencyjnej, ruchu drogowego, kryminalnej, operacyjnej i rozpoznawczej oraz sądowej.",
"Wyłącznie ze służby operacyjno-rozpoznawczej, dochodzeniowo-śledczej i administracyjno-porządkowej."
],
"correct": 0
},
{
"question": "298. Komendant Główny Policji jest przełożonym:",
"answers": [
"Wszystkich funkcjonariuszy Policji, zwanych „policjantami”.",
"Wyłącznie oficerów Policji oraz komendantów wojewódzkich.",
"Policjantów oraz strażników gminnych i miejskich w zakresie zarządzania kryzysowego.",
"Funkcjonariuszy Policji, ale tylko w czasie ogłoszenia stanu zagrożenia bezpieczeństwa państwa."
],
"correct": 0
},
{
"question": "299. Komendanta Głównego Policji powołuje i odwołuje na wniosek ministra właściwego do spraw wewnętrznych:",
"answers": [
"Prezes Rady Ministrów.",
"Prezydent Rzeczypospolitej Polskiej.",
"Sejm Rzeczypospolitej Polskiej bezwzględną większością głosów.",
"Minister Sprawiedliwości w porozumieniu z Prezydentem RP."
],
"correct": 0
},
{
"question": "300. W korpusie oficerów młodszych Policji wyróżniamy następujące stopnie policyjne:",
"answers": [
"Podkomisarz, komisarz oraz nadkomisarz.",
"Aspirant, starszy aspirant, aspirant sztabowy.",
"Podinspektor, młodszy inspektor, inspektor.",
"Sierżant, starszy sierżant, sierżant sztabowy."
],
"correct": 0
},
  {
    "question": "301. Policjant jest zobowiązany dochować obowiązków wynikających z:",
    "answers": [
      " Roty złożonego ślubowania.",
      " Regulaminu musztry w Policji.",
      " Statutu organizacyjnego jednostki, w której pełni służbę.",
      " Wyłącznie z pisemnych rozkazów bezpośredniego przełożonego."
    ],
    "correct": 0
  },
  {
    "question": "302. Kto określa przypadki, w których policjant w czasie wykonywania obowiązków służbowych nie ma obowiązku noszenia munduru?",
    "answers": [
      " Komendant Główny Policji.",
      " Minister Spraw Wewnętrznych i Administracji.",
      " Wojewoda właściwy dla miejsca pełnienia służby.",
      " Komendant wojewódzki Policji za zgodą wojewody."
    ],
    "correct": 0
  },
  {
    "question": "303. Policjant może podjąć zajęcie zarobkowe poza służbą:",
    "answers": [
      " Policjant nie może podejmować zajęcia zarobkowego poza służbą bez pisemnej zgody przełożonego ani wykonywać czynności lub zajęć sprzecznych z obowiązkami wynikającymi z ustawy lub podważających zaufanie do Policji.",
      " Policjant może swobodnie podejmować zajęcie zarobkowe, pod warunkiem że poinformuje o tym fakcie przełożonego w formie ustnej.",
      " Obowiązuje bezwzględny zakaz podejmowania jakiejkolwiek pracy zarobkowej przez policjanta w służbie czynnej.",
      " Policjant może pracować dorywczo bez zgody przełożonego, o ile wymiar pracy nie przekracza 1/2 etatu."
    ],
    "correct": 0
  },
  {
    "question": "303a. Policjant jest obowiązany poinformować przełożonego o:",
    "answers": [
      " Przynależności do stowarzyszeń krajowych działających poza służbą.",
      " Każdym wyjeździe poza miejsce zamieszkania trwającym dłużej niż 24 godziny.",
      " Fakcie posiadania konta na portalu społecznościowym.",
      " Zamiarze zawarcia związku małżeńskiego z wyprzedzeniem 3 miesięcy."
    ],
    "correct": 0
  },
  {
    "question": "304. Czy policjant może być członkiem partii politycznej?",
    "answers": [
      " Policjant nie może być członkiem partii politycznej.",
      " Policjant może być członkiem partii, ale nie może pełnić funkcji w jej zarządzie.",
      " Policjant może należeć do partii politycznej, o ile zawiesi swoje członkostwo na czas wykonywania czynności służbowych.",
      " Policjant może należeć do partii politycznej, pod warunkiem uzyskania zgody Komendanta Głównego Policji."
    ],
    "correct": 0
  },
  {
    "question": "305. Policjant jest obowiązany powiadomić swojego bezpośredniego przełożonego o planowanym wyjeździe zagranicznym, poza obszar Unii Europejskiej, na więcej niż:",
    "answers": [
      " 3 dni.",
      " 7 dni.",
      " 14 dni.",
      " 24 godziny."
    ],
    "correct": 0
  },
  {
    "question": "306. Czy policjanci mogą zrzeszać się w związkach zawodowych Policji?",
    "answers": [
      " Policjanci mogą zrzeszać się w związkach zawodowych.",
      " Policjantom zabrania się zrzeszania w związkach zawodowych.",
      " Prawo do zrzeszania się w związkach zawodowych przysługuje wyłącznie pracownikom cywilnym Policji.",
      " Policjanci mogą tworzyć jedynie rady pracownicze, bez prawa do zakładania związków zawodowych."
    ],
    "correct": 0
  },
  {
    "question": "307. Policjant otrzymuje umundurowanie:",
    "answers": [
      " Bezpłatnie.",
      " Za odpłatnością w wysokości 50% wartości.",
      " Odpłatnie, z możliwością rozłożenia płatności na raty.",
      " W formie użyczenia, za wpłaceniem kaucji zwrotnej."
    ],
    "correct": 0
  },
  {
    "question": "308. Policjantowi przysługuje prawo do corocznego płatnego urlopu wypoczynkowego w wymiarze:",
    "answers": [
      " 26 dni roboczych.",
      " 20 dni roboczych.",
      " 30 dni kalendarzowych.",
      " 35 dni roboczych."
    ],
    "correct": 0
  },
  {
    "question": "309. Policjantowi, który wzorowo wykonuje obowiązki, przejawia inicjatywę w służbie i doskonali kwalifikacje zawodowe, mogą być udzielane wyróżnienia m.in. w postaci:",
    "answers": [
      " pochwały, krótkoterminowego dodatkowego urlop wypoczynkowego w wymiarze do 10 dni roboczych, przyznania odznaki resortowej lub przedterminowego mianowania na wyższy stopień policyjny.",
      " nagrody pieniężnej w wysokości trzykrotności uposażenia, urlopu zdrowotnego w wymiarze 30 dni lub przeniesienia do wybranej jednostki Policji.",
      " dyplomu uznania, awansu na stanowisko kierownicze bez postępowania kwalifikacyjnego lub darowania kar dyscyplinarnych.",
      " pochwały wzrokowej, dodatku motywacyjnego w wysokości 50% lub skierowania na zagraniczne wczasy służbowe."
    ],
    "correct": 0
  },
  {
    "question": "310. W jakim wymiarze procentowym, policjantowi zawieszonemu w czynnościach służbowych, zawiesza się ostatnio należne uposażenie?",
    "answers": [
      " Policjantowi zawieszonemu w czynnościach służbowych zawiesza się od najbliższego terminu płatności 50% ostatnio należnego uposażenia.",
      " Policjantowi zawieszonemu w czynnościach służbowych zawiesza się od dnia wydania rozkazu 20% ostatnio należnego uposażenia.",
      " Policjantowi zawieszonemu w czynnościach służbowych zawiesza się całkowicie (100%) wypłatę uposażenia do czasu wyjaśnienia sprawy.",
      " Policjantowi zawieszonemu w czynnościach służbowych zawiesza się 50% uposażenia zasadniczego, zachowując prawo do wszystkich dodatków."
    ],
    "correct": 0
  },
  {
    "question": "311. Karami dyscyplinarnymi są:",
    "answers": [
      " nagana; zakaz opuszczania wyznaczonego miejsca przebywania; ostrzeżenie o niepełnej przydatności do służby na zajmowanym stanowisku; wyznaczenie na niższe stanowisko służbowe; obniżenie stopnia; wydalenie ze służby.",
      " upomnienie; nagana z wpisem do akt; areszt domowy; degradacja; wydalenie ze służby.",
      " rozmowa ostrzegawcza; potrącenie z uposażenia; zakaz prowadzenia pojazdów służbowych; przeniesienie do innej jednostki.",
      " nagana; pozbawienie prawa do premii rocznej; obniżenie dodatku służbowego na okres 6 miesięcy; usunięcie z Policji."
    ],
    "correct": 0
  },
  {
    "question": "312. Zgodnie z ustawą o środkach przymusu bezpośredniego i broni palnej, uprawnionymi do ich używania lub wykorzystywania są m.in.:",
    "answers": [
      " funkcjonariusze Służby Ochrony Państwa.",
      " ratownicy medyczni w trakcie wykonywania czynności ratunkowych.",
      " strażacy Państwowej Straży Pożarnej podczas akcji gaśniczych.",
      " pracownicy ochrony fizycznej nieposiadający licencji, pilnujący mienia prywatnego."
    ],
    "correct": 0
  },
  {
    "question": "312a. Uprawnionym do używania i wykorzystywania środków przymusu bezpośredniego i broni palnej jest:",
    "answers": [
      " funkcjonariusz Straży Granicznej.",
      " żołnierz Wojsk Obrony Terytorialnej w czasie wolnym od służby.",
      " urzędnik kontroli skarbowej niebędący funkcjonariuszem Służby Celno-Skarbowej.",
      " komornik sądowy podczas wykonywania czynności egzekucyjnych (posiada inne uprawnienia, nie z tej ustawy wprost jako formacja uzbrojona w tym trybie)."
    ],
    "correct": 0
  },
  {
    "question": "312b. Do podmiotów uprawnionych do użycia środków przymusu bezpośredniego na podstawie ustawy z dnia 24 maja 2013 r. należą:",
    "answers": [
      " inspektorzy Inspekcji Transportu Drogowego.",
      " egzaminatorzy Wojewódzkich Ośrodków Ruchu Drogowego.",
      " pracownicy zarządu dróg i mostów.",
      " kierowcy transportu publicznego."
    ],
    "correct": 0
  },
  {
    "question": "312c. Uprawnionym do używania i wykorzystywania środków przymusu bezpośredniego i broni palnej jest:",
    "answers": [
      " strażnik Państwowej Straży Łowieckiej.",
      " członek Polskiego Związku Łowieckiego podczas polowania.",
      " leśniczy niebędący strażnikiem leśnym.",
      " każdy obywatel posiadający pozwolenie na broń do celów sportowych."
    ],
    "correct": 0
  },
  {
    "question": "312d. Uprawnionym do używania i wykorzystywania środków przymusu bezpośredniego i broni palnej jest także:",
    "answers": [
      " funkcjonariusz Centralnego Biura Antykorupcyjnego.",
      " prywatny detektyw w trakcie wykonywania czynności zleconych.",
      " dziennikarz śledczy.",
      " audytor wewnętrzny w urzędzie gminy."
    ],
    "correct": 0
  },
  {
    "question": "313. Środków przymusu bezpośredniego można użyć lub wykorzystać je w przypadku konieczności podjęcia działań w celu:",
    "answers": [
      " przeciwdziałania czynnościom zmierzającym do autoagresji.",
      " wymuszenia na osobie poddania się badaniu lekarskiemu, mimo braku podstawy prawnej.",
      " ukarania osoby za znieważenie funkcjonariusza publicznego słowami wulgarnymi.",
      " prewencyjnego odstraszenia grupy osób, która zachowuje się głośno, ale nie łamie prawa."
    ],
    "correct": 0
  },
  {
    "question": "313a. Środków przymusu bezpośredniego można użyć w celu:",
    "answers": [
      " pokonania biernego oporu.",
      " zmuszenia osoby do złożenia wyjaśnień w sprawie o wykroczenie.",
      " wyegzekwowania od osoby przeprosin wobec pokrzywdzonego.",
      " zastraszenia osoby, aby zaniechała składania skarg na działanie Policji."
    ],
    "correct": 0
  },
  {
    "question": "313b. Jedną z przesłanek użycia środków przymusu bezpośredniego jest konieczność:",
    "answers": [
      " przeciwdziałania niszczeniu mienia.",
      " ochrony dóbr osobistych funkcjonariusza, takich jak dobre imię.",
      " dyscyplinowania osób, które nie posiadają przy sobie dokumentu tożsamości.",
      " zatrzymania pojazdu do rutynowej kontroli drogowej (bez podejrzenia przestępstwa/wykroczenia i ucieczki)."
    ],
    "correct": 0
  },
  {
    "question": "314. Środkiem przymusu bezpośredniego NIE jest:",
    "answers": [
      " broń palna bojowa.",
      " pałka służbowa.",
      " siła fizyczna w postaci technik obezwładnienia.",
      " pociski niepenetracyjne."
    ],
    "correct": 0
  },
  {
    "question": "314a. Do środków przymusu bezpośredniego zaliczamy:",
    "answers": [
      " pociski niepenetracyjne.",
      " broń palną gładkolufową.",
      " pistolet sygnałowy.",
      " granat ręczny bojowy (zaczepny lub obronny)."
    ],
    "correct": 0
  },
  {
    "question": "314b. Środkiem przymusu bezpośredniego są:",
    "answers": [
      " chemiczne środki obezwładniające w postaci ręcznych miotaczy substancji obezwładniających.",
      " środki farmakologiczne służące do uspokojenia osoby agresywnej.",
      " techniki manipulacji psychologicznej.",
      " urządzenia emitujące fale dźwiękowe o wysokiej częstotliwości (jeśli nie są środkami pirotechnicznymi ogłuszającymi)."
    ],
    "correct": 0
  },
  {
    "question": "315. W przypadku niepodporządkowania się wezwaniom do zachowania zgodnego z prawem, uprawniony przed użyciem broni palnej uprzedza o jej użyciu okrzykiem:",
    "answers": [
      " „Stój, bo strzelam!”.",
      " „Policja, rzuć broń!”.",
      " „Stój, Policja!”.",
      " „Padnij, bo strzelam!”."
    ],
    "correct": 0
  },
  {
    "question": "315a. Jeżeli wezwanie do zachowania zgodnego z prawem oraz okrzyk uprzedzający o użyciu broni okażą się nieskuteczne, uprawniony:",
    "answers": [
      " oddaje strzał ostrzegawczy w bezpiecznym kierunku.",
      " oddaje strzał w dolne kończyny osoby.",
      " odstępuje od czynności i wzywa wsparcie, nie mogąc użyć broni.",
      " oddaje strzał w kierunku osoby, starając się zminimalizować skutki."
    ],
    "correct": 0
  },
  {
    "question": "316. Broni palnej można użyć w celu odparcia bezpośredniego, bezprawnego zamachu na mienie, jeżeli zamach ten stwarza jednocześnie bezpośrednie zagrożenie dla:",
    "answers": [
      " życia, zdrowia lub wolności uprawnionego lub innej osoby.",
      " porządku publicznego w znacznym rozmiarze.",
      " mienia o wielkiej wartości (bez zagrożenia dla osó.",
      " bezpieczeństwa obrotu gospodarczego."
    ],
    "correct": 0
  },
  {
    "question": "316a. Broni palnej można użyć w celu odparcia bezpośredniego, bezprawnego zamachu na:",
    "answers": [
      " bezpieczeństwo konwoju lub doprowadzenia.",
      " nietykalność cielesną funkcjonariusza (naruszenie niebędące zamachem na życie lub zdrowie).",
      " godność osobistą funkcjonariusza publicznego.",
      " przebieg zgromadzenia publicznego, które utraciło charakter pokojowy (przy braku bezpośredniego zamachu na życie/zdrowie)."
    ],
    "correct": 0
  },
  {
    "question": "317. Policjant w trakcie kontroli drogowej jest uprawniony do wydawania wiążących poleceń:",
    "answers": [
      " uczestnikowi ruchu – co do sposobu korzystania z drogi lub używania pojazdu.",
      " pasażerowi pojazdu – co do sposobu wydatkowania środków pieniężnych.",
      " wyłącznie kierującemu pojazdem – co do trasy przejazdu, nawet jeśli nie występują utrudnienia.",
      " uczestnikowi ruchu – co do treści rozmów prowadzonych w pojeździe."
    ],
    "correct": 0
  },
  {
    "question": "318. W toku kontroli drogowej policjant ma prawo żądać poddania się badaniu w celu ustalenia zawartości w organizmie alkoholu lub środka działającego podobnie do alkoholu od:",
    "answers": [
      " kierującego pojazdem lub innej osoby, w stosunku do której zachodzi uzasadnione podejrzenie, że mogła kierować pojazdem.",
      " każdego pasażera pojazdu, niezależnie od okoliczności.",
      " świadka zdarzenia drogowego, który przebywał na chodniku i nie miał związku z pojazdem.",
      " właściciela pojazdu, który przybył na miejsce zdarzenia po fakcie, aby odebrać samochód."
    ],
    "correct": 0
  },
  {
    "question": "319. W zakresie weryfikacji przebiegu pojazdu, policjant podczas kontroli jest uprawniony do odczytu wskazań drogomierza:",
    "answers": [
      " pojazdu kontrolowanego, pojazdu holowanego oraz pojazdu przewożonego wraz z jednostką miary.",
      " wyłącznie pojazdu, którym kieruje osoba kontrolowana.",
      " tylko pojazdu, co do którego zachodzi podejrzenie cofnięcia licznika (nie ma prawa rutynowej kontroli).",
      " pojazdu kontrolowanego, ale nie ma prawa sprawdzać pojazdów przewożonych na lawecie."
    ],
    "correct": 0
  },
  {
    "question": "320. Policjant jest uprawniony do uniemożliwienia korzystania z pojazdu (np. poprzez zatrzymanie dowodu rejestracyjnego lub odholowanie), jeżeli:",
    "answers": [
      " stan techniczny, ładunek, masa lub nacisk osi zagrażają bezpieczeństwu lub porządkowi ruchu, powodują uszkodzenie drogi albo naruszają wymagania ochrony środowiska.",
      " pojazd jest brudny, co utrudnia identyfikację jego koloru, mimo czytelnych tablic rejestracyjnych.",
      " kierujący słucha głośnej muzyki, która nie podoba się funkcjonariuszowi.",
      " pojazd posiada naklejki reklamowe, które nie zasłaniają szyb ani świateł."
    ],
    "correct": 0
  },
  {
    "question": "321. Jeżeli istnieją uzasadnione i poważne zastrzeżenia co do kwalifikacji kierowcy, policjant jest uprawniony do występowania z wnioskiem o skierowanie na egzamin sprawdzający do:",
    "answers": [
      " starosty.",
      " wojewody.",
      " dyrektora Wojewódzkiego Ośrodka Ruchu Drogowego (WOR.",
      " sądu rejonowego."
    ],
    "correct": 0
  },
  {
    "question": "322. W ramach kontroli transportu odpadów, policjant jest uprawniony do:",
    "answers": [
      " zrywania plomb celem fizycznej kontroli przewożonych odpadów.",
      " wyłącznie sprawdzenia dokumentów przewozowych, bez prawa ingerencji w ładunek.",
      " nakazania kierowcy powrotu do miejsca załadunku w celu otwarcia naczepy przez nadawcę.",
      " kontroli wizualnej z zewnątrz, gdyż zrywanie plomb należy wyłącznie do Służby Celno-Skarbowej."
    ],
    "correct": 0
  },
  {
    "question": "323. Podczas kontroli drogowej weryfikacja danych o pojeździe, w tym danych o dokumentach pojazdu, odbywa się w:",
    "answers": [
      " centralnej ewidencji pojazdów.",
      " bazie danych ubezpieczycieli.",
      " rejestrach producenta danej marki pojazdu.",
      " lokalnej bazie danych komendy powiatowej, na terenie której odbywa się kontrola."
    ],
    "correct": 0
  },
  {
    "question": "324. Policjant, funkcjonariusz Straży Granicznej albo funkcjonariusz Służby Celno-Skarbowej zatrzymuje profesjonalny dowód rejestracyjny w przypadku:",
    "answers": [
      " korzystania z profesjonalnego dowodu rejestracyjnego przez osobę do tego nieuprawnioną.",
      " braku ważnych badań technicznych pojazdu wpisanych w dowodzie.",
      " nieokazania przez kierującego polisą ubezpieczenia OC.",
      " zabrudzenia dokumentu w stopniu utrudniającym jego odczytanie."
    ],
    "correct": 0
  },
  {
    "question": "325. Policjant zatrzyma prawo jazdy za pokwitowaniem w przypadku ujawnienia czynu polegającego na kierowaniu pojazdem z prędkością przekraczającą dopuszczalną o więcej niż:",
    "answers": [
      " 50 km/h na obszarze zabudowanym.",
      " 50 km/h na obszarze niezabudowanym.",
      " 30 km/h w strefie zamieszkania.",
      " 20 km/h w rejonie przejścia dla pieszych."
    ],
    "correct": 0
  },
  {
    "question": "326. Badanie w celu ustalenia zawartości w organizmie alkoholu przeprowadza się przy użyciu:",
    "answers": [
      " urządzeń elektronicznych.",
      " probierzy trzeźwości zmieniających barwę (alkomatów jednorazowych).",
      " analizy organoleptycznej (węchowej) dokonanej przez funkcjonariusza.",
      " testów na koordynację ruchową."
    ],
    "correct": 0
  },
  {
    "question": "327. Policjant zatrzyma prawo jazdy za pokwitowaniem w razie stwierdzenia podczas kontroli:",
    "answers": [
      " zniszczenia prawa jazdy w stopniu powodującym jego nieczytelność.",
      " braku aktualnego adresu zamieszkania kierującego w dokumencie.",
      " upływu terminu ważności badania technicznego pojazdu.",
      " braku przy sobie dokumentu ubezpieczenia OC."
    ],
    "correct": 0
  },
  {
    "question": "328a. Policjant zatrzyma prawo jazdy za pokwitowaniem w razie stwierdzenia braku dokumentu potwierdzającego:",
    "answers": [
      " kalibrację blokady alkoholowej lub prowadzenia pojazdu niewyposażonego w blokadę alkoholową, gdy jest ona wymagana przepisami.",
      " uiszczenie opłaty za przejazd autostradą (e-toll).",
      " legalizację tachografu w samochodzie osobowym.",
      " odbycie szkolenia z zakresu udzielania pierwszej pomocy."
    ],
    "correct": 0
  },
  {
    "question": "329. Konwój wykonują policjanci z komórki konwojowej właściwej ze względu na miejsce:",
    "answers": [
      " pobytu osoby konwojowanej.",
      " siedziby organu zlecającego konwój (np. sądu).",
      " popełnienia przestępstwa przez osobę konwojowaną.",
      " zamieszkania dowódcy konwoju."
    ],
    "correct": 0
  },
  {
    "question": "329a. Konwoje wykonuje się na podstawie pisemnego polecenia sądu, które zostało wysłane do jednostki organizacyjnej Policji nie później niż:",
    "answers": [
      " 14 dni przed datą czynności sądowej.",
      " 7 dni przed datą czynności sądowej.",
      " 30 dni przed datą czynności sądowej.",
      " 3 dni przed datą czynności sądowej."
    ],
    "correct": 0
  },
  {
    "question": "329b. Kto jest odpowiedzialny za właściwe wyposażenie i uzbrojenie konwojentów do służby?",
    "answers": [
      " Policjant przeprowadzający odprawę do służby.",
      " Dowódca konwoju.",
      " Kierownik ogniwa patrolowo-interwencyjnego.",
      " Policjant pobierający broń (każdy indywidualnie)."
    ],
    "correct": 0
  },
  {
    "question": "329c. NIE WOLNO konwojować w jednym przedziale policyjnego środka transportu:",
    "answers": [
      " osób różnej płci, nieletnich i dorosłych oraz osób, które uprawniony podmiot polecił izolować względem siebie.",
      " osób tej samej płci podejrzanych o to samo przestępstwo.",
      " więcej niż dwóch osób dorosłych jednocześnie.",
      " osób tymczasowo aresztowanych razem z osobami skazanymi prawomocnym wyrokiem."
    ],
    "correct": 0
  },
  {
    "question": "330. Pojazd wytypowany przez kontrolującego do drogowej kontroli technicznej podlega:",
    "answers": [
      " wstępnej lub szczegółowej drogowej kontroli technicznej.",
      " wyłącznie oględzinom zewnętrznym.",
      " tylko kontroli emisji spalin.",
      " obowiązkowemu odholowaniu na stację diagnostyczną."
    ],
    "correct": 0
  },
  {
    "question": "330a. Kontrolujący, zatrzymując dokument stwierdzający uprawnienie do kierowania pojazdem, wydaje:",
    "answers": [
      " pokwitowanie odrębne dla każdego zatrzymanego dokumentu.",
      " jedno zbiorcze pokwitowanie za wszystkie zatrzymane dokumenty.",
      " ustne pouczenie o zatrzymaniu dokumentu.",
      " notatkę służbową bez wydawania pokwitowania kierującemu."
    ],
    "correct": 0
  },
  {
    "question": "330-1. W przypadku podania przez kontrolującego polecenia lub sygnału do zatrzymania pojazdu kierujący tym pojazdem:",
    "answers": [
      " zatrzymuje pojazd, trzyma ręce na kierownicy i na polecenie kontrolującego wyłącza silnik, włącza światła awaryjne oraz umożliwia identyfikację pojazdu.",
      " niezwłocznie wysiada z pojazdu i udaje się w kierunku radiowozu.",
      " wyłącza silnik i przygotowuje dokumenty, szukając ich w schowku przed podejściem policjanta.",
      " uchyla szybę i oczekuje na policjanta, trzymając ręce w kieszeniach."
    ],
    "correct": 0
  },
  {
    "question": "330-1a. Legitymację służbową okazuje się w sposób umożliwiający kontrolowanemu uczestnikowi ruchu odczytanie i zanotowanie danych pozwalających na identyfikację policjanta, w szczególności dotyczących:",
    "answers": [
      " jego stopnia, imienia i nazwiska oraz nazwy organu, który wydał ten dokument.",
      " jego numeru PESEL oraz adresu zamieszkania.",
      " numeru broni służbowej i daty ważności legitymacji.",
      " wyłącznie numeru identyfikacyjnego policjanta (bez nazwisk."
    ],
    "correct": 0
  },
  {
    "question": "330-2. Usterkami powodującymi bezpośrednie zagrożenie dla bezpieczeństwa ruchu drogowego lub naruszającymi wymagania ochrony środowiska w stopniu uniemożliwiającym używanie pojazdu w ruchu drogowym, są usterki:",
    "answers": [
      " niebezpieczne.",
      " poważne.",
      " drobne.",
      " uciążliwe."
    ],
    "correct": 0
  },
  {
"question": "331. Policjant może żądać pomocy od obywatela w sytuacji:",
"answers": [
" zwracania się w nagłych wypadkach do każdej osoby o udzielenie doraźnej pomocy, w ramach obowiązujących przepisów prawa",
" prowadzenia rutynowych czynności administracyjno-porządkowych w komisariacie",
" wyłącznie w sytuacji ogłoszenia stanu klęski żywiołowej",
" braku wolnych radiowozów w celu podwiezienia funkcjonariusza do domu"
],
"correct": 0
},
{
"question": "332. W jaki sposób policjant dokumentuje czynności służbowe podjęte wobec osoby związane ze sprawdzeniem prewencyjnym?",
"answers": [
" W dokumentacji służbowej, w szczególności w notatniku służbowym, notatce służbowej lub notatce urzędowej.",
" Wyłącznie w formie protokołu zatrzymania rzeczy sporządzonego w obecności świadka.",
" Tylko poprzez złożenie ustnego meldunku dyżurnemu jednostki po zakończeniu służby.",
" Jedynie w systemie elektronicznym SWD, bez konieczności sporządzania notatek papierowych."
],
"correct": 0
},
{
"question": "333. Do kogo, po zakończeniu czynności służbowych, policjant składa raport zawierający informację o zwróceniu się do obywatela z żądaniem udzielenia przez niego niezbędnej pomocy?",
"answers": [
" Bezpośredniemu przełożonemu.",
" Prokuratorowi Rejonowemu właściwemu dla miejsca zdarzenia.",
" Komendantowi Głównemu Policji.",
" Rzecznikowi Praw Obywatelskich."
],
"correct": 0
},
{
"question": "334. Czy każdy funkcjonariusz Policji, w sytuacji niecierpiącej zwłoki, może zażądać od obywatela udzielenia mu niezbędnej pomocy?",
"answers": [
" Tak, żądanie udzielenia niezbędnej pomocy może być zgłoszone ustnie przez każdego policjanta, który jej potrzebuje.",
" Nie, uprawnienie to przysługuje wyłącznie dowódcom patrolu.",
" Tak, ale pod warunkiem uzyskania pisemnej zgody przełożonego.",
" Nie, pomoc może być żądana tylko od innych służb mundurowych."
],
"correct": 0
},
{
"question": "335. Czy policjant wykonujący czynności służbowe na pisemne polecenie sądu może zwrócić się do obywatela z żądaniem udzielenia mu niezbędnej pomocy?",
"answers": [
" Tak",
" Nie",
" Tylko jeśli obywatel wyrazi na to dobrowolną zgodę",
" Wyłącznie w obecności prokuratora"
],
"correct": 0
},
{
"question": "336. Policjant, który przystępuje do czynności służbowych związanych z legitymowaniem podaje:",
"answers": [
" swój stopień, imię i nazwisko w sposób umożliwiający odnotowanie tych danych, przyczynę podjęcia czynności, a na żądanie – podstawę prawną.",
" wyłącznie numer legitymacji służbowej oraz jednostkę, w której pełni służbę.",
" tylko imię i nazwisko, bez podawania stopnia i przyczyny, chyba że osoba jest agresywna.",
" jedynie podstawę prawną czynności, a dane personalne chroni ze względu na RODO."
],
"correct": 0
},
{
"question": "337. Co w pierwszej kolejności wykonuje policjant przy zatrzymywaniu osoby (zgodnie z § 8 ust. 1 pkt 1 rozporządzeni?",
"answers": [
" Podaje swój stopień, imię i nazwisko, przyczynę podjęcia czynności, a na żądanie osoby – podstawę prawną.",
" Zakłada kajdanki lub inne środki przymusu bezpośredniego bez ostrzeżenia.",
" Dokonuje szczegółowej rewizji osobistej w poszukiwaniu dokumentów.",
" Wzywa telefonicznie adwokata dla osoby zatrzymywanej."
],
"correct": 0
},
{
"question": "337a. Czego w szczególności dotyczy sprawdzenie prewencyjne dokonywane przez policjanta przy zatrzymywaniu osoby?",
"answers": [
" Czy osoba posiada broń, niebezpieczne przedmioty, przedmioty zabronione, mogące stanowić dowód w sprawie lub urządzenia telekomunikacyjne.",
" Czy osoba posiada przy sobie gotówkę w kwocie przekraczającej 1000 zł.",
" Czy osoba posiada ważne ubezpieczenie zdrowotne i dowód osobisty.",
" Czy odzież osoby zatrzymywanej nie nosi śladów uszkodzeń."
],
"correct": 0
},
{
"question": "337b. Co robi policjant z bronią, niebezpiecznymi przedmiotami lub urządzeniami ujawnionymi podczas sprawdzenia prewencyjnego osoby zatrzymywanej?",
"answers": [
" Odbiera je.",
" Pozostawia je osobie zatrzymanej pod warunkiem ich nieużywania.",
" Nakazuje wyrzucenie ich do najbliższego kosza na śmieci.",
" Przekazuje je osobie postronnej na przechowanie."
],
"correct": 0
},
{
"question": "337c. O czym policjant informuje osobę zatrzymywaną w trakcie wykonywania czynności zatrzymania?",
"answers": [
" O zatrzymaniu oraz uprzedza o obowiązku podporządkowania się poleceniom, a także o możliwości użycia środków przymusu bezpośredniego lub broni palnej.",
" O możliwości złożenia skargi na policjanta bezpośrednio do sądu najwyższego.",
" Wyłącznie o prawie do jednego połączenia telefonicznego z rodziną.",
" O przewidywanej wysokości wyroku sądowego za popełniony czyn."
],
"correct": 0
},
{
"question": "337d. Gdzie policjant doprowadza osobę zatrzymaną po wykonaniu wstępnych czynności na miejscu zdarzenia?",
"answers": [
" Do jednostki organizacyjnej Policji.",
" Do miejsca zamieszkania osoby zatrzymanej w celu przeszukania.",
" Bezpośrednio do zakładu karnego w celu osadzenia.",
" Do najbliższego szpitala na badania psychiatryczne."
],
"correct": 0
},
{
"question": "338. Policjant po zakończeniu legitymowania informuje osobę, wobec której została podjęta ta czynność, o prawie złożenia zażalenia na sposób jej przeprowadzenia do:",
"answers": [
" Właściwego miejscowo prokuratora.",
" Komendanta Powiatowego (Miejskiego/Rejonowego) Policji.",
" Sądu Rejonowego właściwego dla miejsca interwencji.",
" Rzecznika Praw Obywatelskich."
],
"correct": 0
},
{
"question": "339. W przypadku legitymowania osoby znajdującej się w pojeździe policjant ze względów bezpieczeństwa:",
"answers": [
" Może żądać opuszczenia pojazdu przez tę osobę oraz inne osoby znajdujące się w pojeździe.",
" Nie może żądać opuszczenia pojazdu, chyba że dokonuje zatrzymania osoby.",
" Może żądać opuszczenia pojazdu tylko przez kierującego, pasażerowie pozostają w środku.",
" Ma obowiązek wezwać wsparcie drugiego patrolu przed wydaniem polecenia wyjścia z pojazdu."
],
"correct": 0
},
{
"question": "340. W przypadku legitymowania osoby znanej osobiście policjantowi:",
"answers": [
" Ustalenie jej tożsamości nie wymaga legitymowania.",
" Należy odstąpić od czynności, ale sporządzić notatkę urzędową z napotkania osoby.",
" Wymagane jest okazanie dokumentu tożsamości, ale bez spisywania danych do notatnika.",
" Przeprowadza się legitymowanie w pełnym zakresie, niezależnie od znajomości osobistej."
],
"correct": 0
},
{
"question": "341. Policjantowi pełniącemu służbę 8 godzinną w niekorzystnych warunkach atmosferycznych czas przerw można wydłużyć do:",
"answers": [
" Do 45 minut.",
" Do 30 minut.",
" Do 60 minut.",
" Do 90 minut."
],
"correct": 0
},
{
"question": "342. W zmianowym rozkładzie czasu służby, czas wolny po 8 godzinach służby w porze dziennej wynosi:",
"answers": [
" Co najmniej 11 godzin czasu wolnego.",
" Co najmniej 8 godzin czasu wolnego.",
" Co najmniej 12 godzin czasu wolnego.",
" Co najmniej 24 godziny czasu wolnego."
],
"correct": 0
},
{
"question": "342a. W zmianowym rozkładzie czasu służby, czas wolny po 12 godzinach służby pełnionej w porze dziennej wynosi:",
"answers": [
" Co najmniej 24 godziny czasu wolnego.",
" Co najmniej 12 godzin czasu wolnego.",
" Co najmniej 36 godzin czasu wolnego.",
" Co najmniej 48 godzin czasu wolnego."
],
"correct": 0
},
{
"question": "342b. W zmianowym rozkładzie czasu służby, czas wolny po 12 godzinach służby pełnionej w porze nocnej wynosi:",
"answers": [
" Co najmniej 48 godzin czasu wolnego.",
" Co najmniej 24 godziny czasu wolnego.",
" Co najmniej 36 godzin czasu wolnego.",
" Co najmniej 72 godzin czasu wolnego."
],
"correct": 0
},
{
"question": "343. Po pięciu kolejnych służbach pełnionych w porze nocnej policjantowi udziela się czasu wolnego w wymiarze, co najmniej:",
"answers": [
" 48 godzin czasu wolnego.",
" 24 godzin czasu wolnego.",
" 36 godzin czasu wolnego.",
" 72 godzin czasu wolnego."
],
"correct": 0
},
{
"question": "344. Policjant, do którego obowiązków należy kierowanie pojazdem samochodowym, może pełnić służbę do 12 godzin na dobę, w tym kierować pojazdem nie więcej niż:",
"answers": [
" 10 godzin.",
" 8 godzin.",
" 9 godzin.",
" 11 godzin."
],
"correct": 0
},
{
"question": "345. Do czasu służby trwającej 8 godzin wlicza się czas przerwy, który wynosi:",
"answers": [
" 20 minut.",
" 15 minut.",
" 30 minut.",
" 45 minut."
],
"correct": 0
},
{
"question": "345a. Do czasu służby trwającej 12 godzin wlicza się czas przerwy, który wynosi:",
"answers": [
" 45 minut.",
" 30 minut.",
" 60 minut.",
" 90 minut."
],
"correct": 0
},
{
"question": "346. Bezpośredni przełożony, jeśli nie jest właściwy do załatwienia sprawy, przesyła wyższemu przełożonemu wniosek w sprawie osobowej wraz z opinią dotyczącą sposobu jej załatwienia w terminie:",
"answers": [
" 7 dni.",
" 3 dni.",
" 14 dni.",
" 30 dni."
],
"correct": 0
},
{
"question": "347. O sposobie załatwienia wniosku w sprawie osobowej należy zawiadomić policjanta w terminie:",
"answers": [
" 30 dni od dnia jego złożenia, o ile odrębne przepisy nie stanowią inaczej.",
" 14 dni od dnia jego złożenia.",
" 7 dni od dnia podjęcia decyzji przez przełożonego.",
" 60 dni w sprawach szczególnie skomplikowanych."
],
"correct": 0
},
{
"question": "348. Zwolnienie od zajęć służbowych w wymiarze 2 dni w ciągu roku kalendarzowego przysługuje policjantowi wychowującemu przynajmniej jedno dziecko w wieku do lat:",
"answers": [
" 14.",
" 12.",
" 10.",
" 18."
],
"correct": 0
},
{
"question": "349. Sierżant Jan N. nie mógł przyjechać na służbę, gdyż przedłużył się jego powrót z zagranicznego szkolenia, więc poinformował swojego przełożonego wysyłając do niego list. Zachowanie policjanta było:",
"answers": [
" Prawidłowe, policjant jest obowiązany poinformować bezpośredniego przełożonego osobiście lub w inny możliwy sposób o przewidywanej nieobecności w służbie lub o spóźnieniu się do służby i usprawiedliwić nieobecność lub spóźnienie.",
" Nieprawidłowe, policjant musi poinformować przełożonego wyłącznie osobiście.",
" Prawidłowe, ale tylko jeśli list został wysłany poleconym z potwierdzeniem odbioru.",
" Nieprawidłowe, ponieważ informacja musi być przekazana telefonicznie lub przez SMS."
],
"correct": 0
},
{
"question": "349a. W jakim terminie policjant jest obowiązany poinformować przełożonego o niemożności stawienia się do służby z przyczyny z góry wiadomej lub możliwej do przewidzenia?",
"answers": [
" Uprzednio.",
" Niezwłocznie, nie później jednak niż w dniu nieobecności.",
" W ciągu 24 godzin od zaistnienia przyczyny.",
" W terminie 3 dni roboczych."
],
"correct": 0
},
{
"question": "349b. W razie niestawienia się do służby z przyczyny nagłej, policjant jest obowiązany poinformować o tym przełożonego:",
"answers": [
" Niezwłocznie, nie później jednak niż w drugim dniu nieobecności.",
" Niezwłocznie, nie później jednak niż w ciągu 4 godzin od rozpoczęcia planowanej służby.",
" Najpóźniej w dniu, w którym miał pełnić służbę.",
" W terminie 7 dni od ustania przyczyny nieobecności."
],
"correct": 2
},
{
"question": "350. W razie braku możliwości stawienia się do służby można poinformować bezpośredniego przełożonego drogą pocztową, przy czym za datę przekazania informacji uważa się datę:",
"answers": [
" Stempla pocztowego.",
" Wpływu korespondencji do sekretariatu jednostki.",
" Odczytania listu przez przełożonego.",
" Nadania listu, ale tylko w przypadku listu poleconego za zwrotnym potwierdzeniem odbioru."
],
"correct": 0
},
{
"question": "351. Jeżeli policjant znajdzie się w sytuacji służbowej nieuregulowanej przepisami prawa lub nieujętej w zasadach etyki zawodowej powinien:",
"answers": [
" Kierować się zasadami współżycia społecznego i postępować tak, aby jego działania mogły być przykładem praworządności i prowadziły do pogłębiania społecznego zaufania do Policji.",
" Postępować wyłącznie według własnej intuicji, nie zważając na odbiór społeczny swoich działań.",
" Wstrzymać się od jakichkolwiek działań do czasu uzyskania pisemnej instrukcji od przełożonego.",
" Kierować się przede wszystkim interesem własnym oraz dobrem kolegów z patrolu."
],
"correct": 0
},
{
"question": "352. Policjant powinien wykonywać czynności służbowe wykazując się:",
"answers": [
" Odpowiedzialnością, odwagą i ofiarnością, a także rzetelnością i uczciwością.",
" Ambicją, brawurą i chęcią zyskania rozgłosu medialnego.",
" Rutyną i dążeniem do jak najszybszego zakończenia interwencji za wszelką cenę.",
" Rzetelnością, ale i posłuszeństwem, nawet w przypadku poleceń niezgodnych z prawem."
],
"correct": 0
},
{
"question": "353. Szczególną rozwagą powinien kierować się policjant podejmując decyzję o użyciu:",
"answers": [
" Broni palnej lub zastosowaniu środków przymusu bezpośredniego.",
" Sygnałów dźwiękowych w pojeździe uprzywilejowanym.",
" Notatnika służbowego do udokumentowania wykroczenia.",
" Środków łączności radiowej w celu wezwania wsparcia."
],
"correct": 0
},
{
"question": "354. Znajomy policjanta poprosił go o sprawdzenie czy samochód, który chce zakupić nie jest kradziony. Funkcjonariusz sprawdził w policyjnej bazie wszystkie informacje o pojeździe oraz jego właścicielu i przekazał je koledze. Policjant postąpił:",
"answers": [
" Nieetycznie, gdyż policjant nie może wykorzystywać swojego zawodu ani informacji służbowych do celów prywatnych.",
" Prawidłowo, ponieważ ochrona mienia obywateli jest podstawowym zadaniem Policji.",
" Prawidłowo, pod warunkiem, że zrobił to w czasie wolnym od służby.",
" Nieetycznie, chyba że uzyskał wcześniej ustną zgodę dyżurnego jednostki."
],
"correct": 0
},
{
"question": "355. Przełożony, oceniając podległych policjantów, jest zobowiązany kierować się:",
"answers": [
" Jasno określonymi i znanymi im kryteriami oraz sprawiedliwością i obiektywizmem.",
" Wyłącznie wynikami statystycznymi osiągniętymi w ostatnim kwartale.",
" Osobistą sympatią oraz stażem służby podwładnego.",
" Opinią środowiska lokalnego i doniesieniami medialnymi."
],
"correct": 0
},
{
"question": "356. Policjant w realizacji zadań służbowych powinien udzielać pomocy innym policjantom oraz:",
"answers": [
" Wspierać ich w rozwiązywaniu problemów osobistych.",
" Ukrywać ich błędy i niedociągnięcia przed przełożonymi.",
" Pożyczać im środki finansowe w sytuacjach kryzysowych.",
" Przejmować za nich obowiązki, jeżeli są zmęczeni."
],
"correct": 0
},
{
"question": "357. Do czego policjant powinien dostosować swoje zachowanie podczas wykonywania zadań służbowych?",
"answers": [
" Do sytuacji i cech osób uczestniczących w zdarzeniu, w szczególności wieku, płci, narodowości i wyznania.",
" Do własnego nastroju oraz poziomu zmęczenia po służbie.",
" Wyłącznie do sztywnych procedur, ignorując kontekst sytuacyjny i cechy osób.",
" Do oczekiwań gapiów i osób postronnych obserwujących interwencję."
],
"correct": 0
},
{
"question": "358. Policjant powinien wystrzegać się:",
"answers": [
" Korupcji w każdej postaci oraz zwalczać wszelkie jej przejawy.",
" Używania środków przymusu bezpośredniego, nawet jeśli sytuacja tego wymaga.",
" Podejmowania interwencji w czasie wolnym od służby.",
" Kontaktów z przedstawicielami innych służb mundurowych."
],
"correct": 0
},
{
"question": "359. Policjanci powiadomili mężczyznę o śmierci jego matki. W trakcie rozmowy jeden z funkcjonariuszy zaczął rozmawiać przez telefon o sprawach prywatnych. Zachowanie policjanta było niewłaściwe, ponieważ:",
"answers": [
" Zawiadamiając o śmierci lub przekazując wiadomość o ofierze zdarzenia, policjant powinien zachować takt.",
" Policjant nie może korzystać z prywatnego telefonu komórkowego na służbie.",
" Rozmowa telefoniczna przedłużyła czas trwania interwencji.",
" Policjant powinien w tym czasie wypełniać notatnik służbowy."
],
"correct": 0
},
{
"question": "360. W jaki sposób przełożony powinien traktować podwładnego w sprawach zawodowych i osobistych?",
"answers": [
" Powinien go wysłuchać oraz udzielić mu wsparcia bądź pomocy, z zachowaniem dyskrecji.",
" Powinien publicznie omawiać jego problemy, aby inni mogli wyciągnąć wnioski.",
" Powinien ignorować sprawy osobiste, skupiając się wyłącznie na zadaniach służbowych.",
" Powinien odesłać go do psychologa policyjnego, nie angażując się w rozmowę."
],
"correct": 0
},
{
"question": "361. Umundurowanemu policjantowi zabrania się noszenia reklamówek i siatek na zakupy oraz:",
"answers": [
" Okularów w jaskrawych oprawkach.",
" Okularów przeciwsłonecznych, nawet w słoneczne dni.",
" Zegarka na rękę, niezależnie od jego wyglądu.",
" Telefonu komórkowego w etui przyczepionym do pasa."
],
"correct": 0
},
{
"question": "361a. Jakie ozdoby z wymienionych może nosić umundurowany policjant (mężczyzna)?",
"answers": [
" Zegarek na pasku w kolorze czarnym albo na bransolecie w kolorze srebrnym lub złotym oraz obrączkę.",
" Dowolny zegarek oraz sygnet rodowy.",
" Złoty łańcuszek na szyi, o ile jest widoczny na mundurze.",
" Kolczyk w uchu, pod warunkiem, że jest mały i dyskretny."
],
"correct": 0
},
{
"question": "361b. Jaki zarost jest dopuszczalny u umundurowanego policjanta-mężczyzny?",
"answers": [
" Krótki i schludny zarost.",
" Zarost o dowolnej długości, o ile jest czysty.",
" Wyłącznie \"wąs\", broda jest całkowicie zabroniona.",
" Żaden, policjant musi być zawsze gładko ogolony."
],
"correct": 0
},
{
"question": "361c. Jakie zasady dotyczące fryzury obowiązują policjantów-kobiety w mundurze, jeżeli włosy są dłuższe niż do ramion?",
"answers": [
" Powinny być one na czas wykonywania zadań służbowych krótko upięte lub związane.",
" Powinny być rozpuszczone, ale starannie uczesane.",
" Muszą być bezwzględnie obcięte do linii ramion.",
" Powinny być schowane pod czapką służbową."
],
"correct": 0
},
{
"question": "361d. Czy umundurowany policjant może posiadać widoczny tatuaż?",
"answers": [
" Nie, zabrania się noszenia lub eksponowania widocznego tatuażu.",
" Tak, jeśli tatuaż nie zawiera treści obraźliwych.",
" Tak, ale tylko na rękach.",
" Tak, pod warunkiem zgody komendanta wojewódzkiego."
],
"correct": 0
},
{
"question": "362. Wkładanie rąk do kieszeni spodni przez umundurowanego policjanta jest:",
"answers": [
" Zabronione, jeżeli nie jest to związane z realizacją obowiązków służbowych.",
" Dozwolone, jeśli temperatura powietrza spadnie poniżej 0 stopni Celsjusza.",
" Dozwolone podczas przerwy w służbie.",
" Zabronione tylko podczas wystąpień publicznych i uroczystości."
],
"correct": 0
},
{
"question": "363. Policjantów obowiązuje wzajemne oddawanie honorów:",
"answers": [
" Zarówno w czasie służby, jak i poza nią, w sposób ustalony w przepisach służbowych.",
" Wyłącznie w czasie pełnienia służby w umundurowaniu.",
" Tylko na terenie jednostek organizacyjnych Policji.",
" Wyłącznie w relacji podwładny - przełożony, policjanci równi stopniem nie oddają sobie honorów."
],
"correct": 0
},
{
"question": "364. W czasie zajęć, odpraw lub konferencji służbowych z udziałem szeregowych policjantów i pracowników cywilnych (grupa mieszana) honory oddaje się na komendę:",
"answers": [
" „PROSZĘ WSTAĆ!”",
" „BACZNOŚĆ!”",
" „POWSTAŃ!”",
" „DO HYMNU!”"
],
"correct": 0
},
{
"question": "365. Czym jest meldunek zgodnie z regulaminem musztry?",
"answers": [
" Jest to zwięzła informacja, którą składa podwładny przełożonemu.",
" Jest to szczegółowy raport pisemny składany na koniec służby.",
" Jest to dowolna forma powitania wymieniana między policjantami równymi stopniem.",
" Jest to polecenie wydawane przez dyżurnego jednostki patrolowi."
],
"correct": 0
},
{
"question": "365a. Jaka jest prawidłowa kolejność elementów meldunku składanego przez policjanta?",
"answers": [
" Tytuł (pan/pani), stopień przełożonego (lub stanowisko cywila), swoje stanowisko, stopień, nazwisko i czynność (lub cel przybycia).",
" Swoje nazwisko, stopień, tytuł przełożonego, cel przybycia.",
" Cel przybycia, tytuł przełożonego, swoje stanowisko i nazwisko.",
" Stopień przełożonego, cel przybycia, swoje nazwisko i stopień."
],
"correct": 0
},
{
"question": "366. Komu policjant jest obowiązany oddawać honory (zgodnie z katalogiem zawartym w § 17 regulaminu musztry)?",
"answers": [
" Prezydentowi Rzeczypospolitej Polskiej, marszałkom Sejmu i Senatu, Prezesowi Rady Ministrów.",
" Wojewodom, starostom oraz wójtom (burmistrzom, prezydentom miast).",
" Wszystkim osobom duchownym oraz przedstawicielom korpusu dyplomatycznego.",
" Każdemu oficerowi Wojska Polskiego, niezależnie od stopnia."
],
"correct": 0
},
{
"question": "366a. Czy policjant ma obowiązek oddawać honory fladze państwowej?",
"answers": [
" Tak, podczas jej podnoszenia i opuszczania.",
" Nie, honory oddaje się tylko osobom.",
" Tak, ale tylko w dni świąt państwowych.",
" Tylko jeśli występuje w poczcie sztandarowym."
],
"correct": 0
},
{
"question": "367. Jak definiuje się \"skrzydło\" w szyku?",
"answers": [
" Prawe i lewe zakończenie szyku.",
" Kierunek ustawienia policjantów.",
" Odstęp między policjantami mierzony wzdłuż frontu.",
" Odległość od czoła do ogona szyku."
],
"correct": 0
},
{
"question": "367a. Jak definiuje się \"odstęp\" w szyku?",
"answers": [
" Oddalenie między policjantami (pojazdami), pododdziałami lub oddziałami, mierzone wzdłuż frontu szyku.",
" Oddalenie między policjantami, szeregami i pododdziałami, mierzone w głąb szyku.",
" Odległość od czoła do ogona kolumny.",
" Kierunek ustawienia policjantów."
],
"correct": 0
},
{
"question": "367b. Jak definiuje się \"odległość\" w szyku?",
"answers": [
" Oddalenie między policjantami, szeregami i pododdziałami (pojazdami), mierzone w głąb szyku.",
" Odstęp między skrzydłami szyku.",
" Oddalenie między policjantami mierzone wzdłuż frontu szyku.",
" Prawe i lewe zakończenie szyku."
],
"correct": 0
},
{
"question": "367c. Kim jest \"kierunkowy\" w szyku?",
"answers": [
" To poruszający się w nakazanym kierunku policjant, pojazd lub pododdział, do którego dostosowują swój ruch inni.",
" To policjant wydający komendy do zmiany kierunku marszu.",
" To zawsze dowódca uroczystości idący na czele kolumny.",
" To policjant zamykający kolumnę na lewym skrzydle."
],
"correct": 0
},
{
"question": "368. Kiedy przyjmuje się postawę swobodną i co ona umożliwia?",
"answers": [
" Przyjmuje się ją na komendę „SPOCZNIJ!” oraz samoczynnie w określonych sytuacjach; umożliwia ona częściowy odpoczynek.",
" Przyjmuje się ją na komendę „LUZ!” i pozwala ona na rozmowy w szyku i palenie tytoniu.",
" Przyjmuje się ją wyłącznie po ogłoszeniu przerwy w zajęciach i pozwala na opuszczenie miejsca zbiórki.",
" Przyjmuje się ją na komendę „ROZEJŚĆ SIĘ!” i oznacza koniec musztry."
],
"correct": 0
},
{
"question": "369. Jakie rodzaje musztry rozróżnia regulamin?",
"answers": [
" Indywidualną i zespołową pieszą oraz z pojazdami.",
" Musztrę paradną i musztrę bojową.",
" Musztrę stacjonarną i musztrę mobilną.",
" Musztrę podstawową i musztrę zaawansowaną."
],
"correct": 0
},
{
"question": "370. Co to jest droga służbowa?",
"answers": [
" Przekazywanie informacji, dokumentów lub rozkazów przez kolejnych przełożonych, od najniższego do uprawnionego do decyzji (i odwrotnie).",
" Trasa, którą policjant pokonuje z miejsca zamieszkania do jednostki Policji.",
" Ścieżka awansu zawodowego policjanta od posterunkowego do generalnego inspektora.",
" Wydzielony pas ruchu dla pojazdów uprzywilejowanych."
],
"correct": 0
},
{
"question": "371. Zapewnienie zdolności struktur organizacyjnych Policji do działań uporządkowanych, jak i ustalenie odpowiedzialności indywidualnej w przypadku naruszenia prawa, bezczynności pomimo obowiązku działania albo wykonania zadań służbowych w sposób wadliwy to cele:",
"answers": [
" Organizacji hierarchicznej.",
" Postępowania administracyjnego w sprawach osobowych.",
" Systemu szkolenia zawodowego policjantów.",
" Musztry policyjnej w szyku zwartym."
],
"correct": 0
},
{
"question": "372. Do zachowania drogi służbowej obowiązani są:",
"answers": [
" Policjanci i pracownicy Policji.",
" Wyłącznie policjanci w służbie stałej.",
" Tylko policjanci pełniący funkcje kierownicze.",
" Jedynie pracownicy cywilni Policji."
],
"correct": 0
},
{
"question": "373. W celu ochrony praw i wolności obywatelskich stosowne polecenie jest zobowiązany wydać każdy policjant:",
"answers": [
" Starszy stopniem.",
" Młodszy stopniem.",
" Przebywający na urlopie wypoczynkowym.",
" Będący słuchaczem szkoły policyjnej, niezależnie od stopnia."
],
"correct": 0
},
{
"question": "374. Na czym polega wykonywanie czynności przełożonego w zakresie kierowania przebiegiem służby lub pracy podwładnych?",
"answers": [
" Na osobistym podejmowaniu decyzji rozstrzygających zasadnicze problemy albo przez stosowanie form nadzoru zapewniających bieżącą informację, jeżeli osobisty wgląd jest utrudniony.",
" Wyłącznie na fizycznej obecności przy każdej czynności wykonywanej przez podwładnego.",
" Na sporządzaniu codziennych raportów pisemnych do Komendanta Głównego Policji.",
" Jedynie na odbieraniu meldunków końcowych po zakończeniu służby przez podwładnych."
],
"correct": 0
},
{
"question": "374a. W jaki sposób przełożony tworzy warunki do sprawnej, efektywnej i terminowej realizacji zadań przez podwładnych?",
"answers": [
" Przez przydzielanie niezbędnych środków, umożliwianie dostępu do informacji oraz wyznaczanie terminu realizacji każdego zadania.",
" Poprzez całkowite zwolnienie podwładnych z obowiązku raportowania postępów.",
" Przez delegowanie wszystkich swoich uprawnień na najniższy szczebel wykonawczy.",
" Poprzez ograniczenie dostępu do informacji służbowych w celu zachowania tajemnicy."
],
"correct": 0
},
{
"question": "374b. Czym powinien kierować się przełożony przy rozdziale zadań służbowych między podwładnych?",
"answers": [
" Indywidualnym zróżnicowaniem w zakresie umiejętności, doświadczenia zawodowego, predyspozycji osobistych oraz aktualnym obciążeniem zadaniami.",
" Wyłącznie stażem służby, przydzielając najtrudniejsze zadania najmłodszym policjantom.",
" Kolejnością alfabetyczną nazwisk podwładnych na liście obecności.",
" Osobistą sympatią i relacjami towarzyskimi z poszczególnymi funkcjonariuszami."
],
"correct": 0
},
{
"question": "375. Pełniący służbę policjant, który uzyskał informację mogącą w jego ocenie świadczyć o popełnieniu przez innego policjanta przestępstwa lub przestępstwa skarbowego przekazuje ją:",
"answers": [
" Niezwłocznie bezpośredniemu przełożonemu, a z pominięciem drogi służbowej może przekazać wyższemu przełożonemu, kierownikowi jednostki (organowi Policji) lub do BSWP.",
" Wyłącznie Rzecznikowi Praw Obywatelskich w formie pisemnej skargi.",
" Tylko i wyłącznie do wiadomości związków zawodowych działających w jednostce.",
" Do najbliższej jednostki Prokuratury, z pominięciem drogi służbowej w każdym przypadku."
],
"correct": 0
},
{
"question": "376. Kierownik jednostki organizacyjnej Policji, jeżeli nie może osobiście wykonywać czynności stosownie do zakresu swoich uprawnień (np. w sprawach dyscyplinarnych czy czasu służby):",
"answers": [
" Może upoważnić podległych przełożonych do działania w jego imieniu, jeżeli nie pozostaje to w sprzeczności z odrębnymi przepisami.",
" Musi zawiesić funkcjonowanie jednostki do czasu swojego powrotu.",
" Nie może nikogo upoważnić, czynności te muszą czekać na jego osobistą realizację.",
" Jest zobowiązany przekazać te uprawnienia prokuratorowi rejonowemu."
],
"correct": 0
},
{
"question": "377. W jakich sytuacjach policjant starszy stopniem jest zobowiązany wydać polecenie policjantowi młodszemu stopniem, chociażby nie był jego przełożonym (m.in. przywrócenie zgodności z prawem)?",
"answers": [
" W celu przywrócenia zgodności z prawem czynności służbowej, ochrony praw i wolności obywatelskich, zapobieżenia przewinieniu dyscyplinarnemu, ochrony dobrego imienia służby czy zasad bezpieczeństwa.",
" Wyłącznie w sytuacji, gdy młodszy stopniem policjant nie posiada kompletnego umundurowania.",
" Tylko wtedy, gdy obaj policjanci pełnią służbę w tym samym patrolu zmotoryzowanym.",
" Jedynie w przypadku, gdy młodszy stopniem policjant wyrazi na to pisemną zgodę."
],
"correct": 0
},
{
"question": "377a. Kiedy policjant starszy stopniem interweniuje wobec młodszego stopniem w kontekście ochrony praw i wolności obywatelskich?",
"answers": [
" Jeżeli czynność służbowa może być wykonana w sposób mniej dolegliwy lub uciążliwy dla obywatela bez uszczerbku dla skuteczności działania.",
" Jeżeli obywatel złożył ustną skargę i żąda natychmiastowego zwolnienia.",
" Zawsze, gdy czynność trwa dłużej niż 15 minut.",
" Tylko wtedy, gdy interwencja dotyczy osoby małoletniej."
],
"correct": 0
},
{
"question": "377b. Czy policjant starszy stopniem ma obowiązek wydać polecenie młodszemu stopniem w celu ochrony dobrego imienia służby lub mienia Policji?",
"answers": [
" Tak, jest to jeden z obowiązków wynikających z organizacji hierarchicznej.",
" Nie, dbałość o mienie należy wyłącznie do kwatermistrza jednostki.",
" Tak, ale tylko w obecności bezpośredniego przełożonego tego policjanta.",
" Nie, dobre imię służby chroni wyłącznie rzecznik prasowy."
],
"correct": 0
},
{
"question": "378. Zatrzymanemu przysługuje zażalenie na zasadność, legalność oraz prawidłowość zatrzymania do:",
"answers": [
" Sądu.",
" Prokuratora.",
" Komendanta Wojewódzkiego Policji.",
" Rzecznika Praw Obywatelskich."
],
"correct": 0
},
{
"question": "379. Osobę podejrzaną, jeżeli istnieje uzasadnione przypuszczenie, że popełniła ona przestępstwo, a zachodzi obawa ucieczki, ma prawo zatrzymać:",
"answers": [
" Policja.",
" Biegły sądowy.",
" Urzędnik skarbowy (w każdym przypadku).",
" Pracownik ochrony w sklepie (w trybie procesowym art. 244 kpk)."
],
"correct": 0
},
{
"question": "380. Przeszukania można dokonać na podstawie:",
"answers": [
" Postanowienia sądu bądź prokuratora, a w wypadkach niecierpiących zwłoki – nakazu kierownika jednostki lub legitymacji służbowej.",
" Wyłącznie na podstawie ustnego polecenia dyżurnego jednostki Policji.",
" Samej legitymacji służbowej, bez konieczności późniejszego zatwierdzenia przez sąd lub prokuratora.",
" Pisemnej zgody administratora budynku lub dozorcy."
],
"correct": 0
},
{
"question": "381. Przeszukania może dokonać:",
"answers": [
" Prokurator albo na polecenie sądu lub prokuratora Policja, a w wypadkach wskazanych w ustawie – także inny organ.",
" Wyłącznie funkcjonariusz Policji posiadający stopień oficerski.",
" Każdy urzędnik państwowy w ramach prowadzonych czynności administracyjnych.",
" Prywatny detektyw działający na zlecenie pokrzywdzonego."
],
"correct": 0
},
{
"question": "382. Jeżeli wydania rzeczy żąda Policja albo inny uprawniony organ działający we własnym zakresie, osoba, która rzecz wyda, ma prawo niezwłocznie złożyć wniosek o sporządzenie i doręczenie jej postanowienia sądu lub prokuratora o zatwierdzeniu zatrzymania rzeczy. W jakim terminie, od zatrzymania rzeczy, powinno nastąpić jego doręczenie?",
"answers": [
" Doręczenie powinno nastąpić w terminie 14 dni od zatrzymania rzeczy.",
" Doręczenie powinno nastąpić w terminie 7 dni od zatrzymania rzeczy.",
" Doręczenie powinno nastąpić w terminie 30 dni od zatrzymania rzeczy.",
" Doręczenie powinno nastąpić niezwłocznie, nie później niż w ciągu 48 godzin."
],
"correct": 0
},
{
"question": "383. Policja ma prawo dokonać zatrzymania osoby w związku z popełnionym wykroczeniem jeżeli:",
"answers": [
" Zachodzą podstawy do zastosowania wobec niej postępowania przyspieszonego lub nie można ustalić jej tożsamości.",
" Osoba odmówiła przyjęcia mandatu karnego kredytowanego (bez innych przesłanek).",
" Osoba nie posiada przy sobie gotówki na opłacenie mandatu gotówkowego.",
" Sprawca wykroczenia jest nieletni i przebywa pod opieką rodziców."
],
"correct": 0
},
{
"question": "383a. Czas zatrzymania osoby w związku z popełnionym wykroczeniem liczy się od momentu:",
"answers": [
" Ujęcia.",
" Doprowadzenia do jednostki Policji.",
" Osadzenia w pomieszczeniu dla osób zatrzymanych (PDOZ).",
" Sporządzenia protokołu zatrzymania."
],
"correct": 0
},
{
"question": "383b. Zatrzymanego w związku z popełnieniem wykroczenia należy natychmiast zwolnić, gdy:",
"answers": [
" Ustała przyczyna zatrzymania, a także z upływem 24 godzin od chwili ujęcia (chyba że zastosowano tryb przyspieszony – wtedy do 48h).",
" Zatrzymany złożył zażalenie na zatrzymanie.",
" Zatrzymany zażądał kontaktu z adwokatem.",
" Minęło 12 godzin od momentu osadzenia w policyjnej izbie zatrzymań."
],
"correct": 0
},
{
"question": "384. Zatrzymanemu przysługuje zażalenie na zatrzymanie do:",
"answers": [
" Sądu (rejonowego).",
" Komendanta Wojewódzkiego Policji.",
" Prokuratora Rejonowego.",
" Sądu (okręgowego)."
],
"correct": 0
},
{
"question": "385. Jeżeli wobec sprawcy wykroczenia nie można poprzestać na zastosowaniu środków oddziaływania wychowawczego:",
"answers": [
" Zastosowanie środka oddziaływania wychowawczego nie zamyka drogi do skierowania wniosku o ukaranie do sądu albo nałożenia grzywny w drodze mandatu karnego, gdy środek ten nie przyniesie efektu.",
" Należy odstąpić od jakichkolwiek czynności i zakończyć interwencję pouczeniem.",
" Policjant ma obowiązek przekazać sprawę bezpośrednio do prokuratury.",
" Jedyną dopuszczalną formą reakcji jest wówczas notatka urzędowa bez dalszych konsekwencji prawnych."
],
"correct": 0
},
{
"question": "386. W przypadku zbiegu przepisów ustawy, o którym mowa w art. 9 §1 kodeksu wykroczeń, w postępowaniu mandatowym można nałożyć grzywnę w wysokości:",
"answers": [
" Do 1000 złotych.",
" Do 500 złotych.",
" Do 2000 złotych.",
" Do 5000 złotych."
],
"correct": 0
},
{
"question": "387. W postępowaniu mandatowym, w sprawach o czyny określone w art. 54-56 i art. 57a ustawy z dnia 20 marca 2009 r. o bezpieczeństwie imprez masowych można nałożyć grzywnę w wysokości:",
"answers": [
" Nie niższej niż 2000 złotych.",
" Nie wyższej niż 500 złotych.",
" Dokładnie 1000 złotych.",
" Od 100 do 500 złotych."
],
"correct": 0
},
{
"question": "388. W postępowaniu mandatowym można nakładać grzywnę w drodze mandatu karnego:",
"answers": [
" Wydawanego ukaranemu po uiszczeniu grzywny (gotówkowy), kredytowanego lub zaocznego.",
" Przelewowego, ratalnego lub ustnego.",
" Rejestrowanego, uproszczonego lub administracyjnego.",
" Tymczasowego, warunkowego lub ostatecznego."
],
"correct": 0
},
{
"question": "388a. Mandat karny kredytowany może być nałożony na osobę:",
"answers": [
" Inną niż wymieniona w art. 98 § 2 (czyli mającą miejsce stałego pobytu na terytorium RP).",
" Czasowo przebywającą na terytorium RP, niemającą stałego miejsca zamieszkania (np. turysta zagraniczny).",
" Nieposiadającą żadnego dochodu ani majątku.",
" Której tożsamości nie można ustalić."
],
"correct": 0
},
{
"question": "388b. Mandat karny zaoczny można nałożyć, gdy:",
"answers": [
" Stwierdzono wykroczenie, którego sprawcy nie zastano na miejscu jego popełnienia, a nie zachodzi wątpliwość co do osoby sprawcy.",
" Sprawca wykroczenia uciekł z miejsca zdarzenia i nie jest znany.",
" Sprawca jest obecny na miejscu, ale odmawia przyjęcia mandatu kredytowanego.",
" Wykroczenie zostało zarejestrowane wyłącznie przez monitoring miejski, a sprawca nie przyznaje się do winy."
],
"correct": 0
},
{
"question": "389. NIE można nałożyć grzywny w drodze mandatu karnego w przypadku:",
"answers": [
" Gdy sprawca jest nieletni/niepoczytalny w chwili czynu, a także przy zbiegu przepisów, gdy nie dla wszystkich mandat jest dopuszczalny.",
" Gdy sprawca wyraża skruchę i obiecuje poprawę.",
" Gdy wykroczenie popełniono w miejscu publicznym.",
" Gdy sprawcą jest funkcjonariusz publiczny po służbie."
],
"correct": 0
},
{
"question": "389a. NIE można nałożyć grzywny w drodze mandatu karnego w przypadku:",
"answers": [
" Przy zbiegu przepisów, gdy nie dla wszystkich mandat jest dopuszczalny.",
" Gdy sprawca wyraża skruchę i obiecuje poprawę.",
" Gdy wykroczenie popełniono w strefie zamieszkania.",
" Gdy sprawcą jest funkcjonariusz publiczny w stanie spoczynku."
],
"correct": 0
},
{
"question": "390. Grzywna nałożona mandatem karnym może być uiszczona w formie bezgotówkowej u funkcjonariusza. Koszty związane z autoryzacją transakcji i przekazem środków na właściwy rachunek bankowy ponosi:",
"answers": [
" Ukarany.",
" Policja.",
" Skarb Państwa.",
" Bank obsługujący transakcję."
],
"correct": 0
},
{
"question": "391. Uprawnionym do poboru należności wynikających z grzywien nałożonych w drodze mandatu karnego, stanowiących dochód budżetu państwa, jest właściwy:",
"answers": [
" Naczelnik urzędu skarbowego.",
" Wojewoda.",
" Komendant Główny Policji.",
" Minister Sprawiedliwości."
],
"correct": 0
},
{
"question": "392. Potwierdzeniem rozliczenia się z otrzymanego wyposażenia i obowiązków służbowych przez policjanta jest karta:",
"answers": [
" Obiegowa.",
" Ewidencji czasu służby.",
" Wyposażenia indywidualnego.",
" Świadczeń socjalnych."
],
"correct": 0
},
{
"question": "393. Źródłem wszelkich wolności i praw człowieka jest:",
"answers": [
" Godność każdego człowieka.",
" Ustawa o Policji.",
" Rozkazy Komendanta Głównego Policji.",
" Umowa społeczna."
],
"correct": 0
},
{
"question": "394. Przestrzeganie praw człowieka podczas interwencji policyjnych jest:",
"answers": [
" Obowiązkowe.",
" Zalecane, o ile pozwala na to czas.",
" Zależne od postawy osoby, wobec której podejmuje się interwencję.",
" Obowiązkowe tylko w stosunku do obywateli polskich."
],
"correct": 0
},
{
"question": "395. Na mocy ustawy o Policji policjantowi za nieprzestrzeganie zasad etyki zawodowej grozi odpowiedzialność:",
"answers": [
" Dyscyplinarna.",
" Wyłącznie moralna.",
" Cywilna przed sądem polubownym.",
" Tylko służbowa w postaci rozmowy ostrzegawczej."
],
"correct": 0
},
{
"question": "396. Dyskrecja zawodowa w kontekście etyki zawodowej policjanta oznacza, że policjant powinien:",
"answers": [
" Zachować dyskrecję w odniesieniu do informacji mogących zaszkodzić społecznie pojętemu dobru służby lub dobremu imieniu osób uczestniczących w czynnościach.",
" Zatajać przed przełożonymi niewygodne fakty dotyczące służby.",
" Odmawiać składania zeznań w sądzie, zasłaniając się dobrem służby.",
" Nie informować rodziny o miejscu pełnienia służby."
],
"correct": 0
},
{
"question": "397. Jakim aktem prawnym zostały wprowadzone zasady etyczne w Policji?",
"answers": [
" Zarządzeniem Komendanta Głównego Policji.",
" Ustawą o Policji uchwaloną przez Sejm.",
" Rozporządzeniem Ministra Spraw Wewnętrznych i Administracji.",
" Decyzją Prezydenta Rzeczypospolitej Polskiej."
],
"correct": 0
},
{
"question": "398. Etyka zawodowa to:",
"answers": [
" Zespół norm wyznaczających określone obowiązki moralne związane z wykonywanym zawodem i społecznymi stosunkami zawodowymi.",
" Zbiór przepisów karnych regulujących odpowiedzialność za błędy w sztuce.",
" Kodeks pracy określający wymiar urlopu i wynagrodzenie.",
" Nieformalne zwyczaje panujące w danej grupie towarzyskiej."
],
"correct": 0
},
{
"question": "399. Fundamentalną zasadą etyki zawodowej policjanta poświęconą problematyce korupcji jest zasada:",
"answers": [
" Zwalczania wszelkich jej przejawów.",
" Zgłaszania tylko przypadków korupcji na dużą skalę.",
" Ignorowania drobnych wyrazów wdzięczności od obywateli.",
" Solidarności zawodowej nakazującej milczenie w sprawach kolegów."
],
"correct": 0
},
{
"question": "400. Tolerancja w rozumieniu ogólnym to:",
"answers": [
" Cierpliwość i wyrozumiałość dla odmienności, poszanowanie cudzych uczuć, poglądów, wierzeń i obyczajów.",
" Akceptacja zachowań niezgodnych z prawem, jeśli wynikają z kultury sprawcy.",
" Brak reakcji na zło i patologie społeczne.",
" Konieczność zmiany własnych poglądów na rzecz poglądów większości."
],
"correct": 0
},
{
"question": "401. Przełożony oceniając podległych policjantów jest zobowiązany kierować się:",
"answers": [
" Jasno określonymi i znanymi im kryteriami oraz sprawiedliwością i obiektywizmem.",
" Wyłącznie wynikami statystycznymi osiągniętymi w ostatnim okresie rozliczeniowym.",
" Własnym subiektywnym odczuciem oraz relacjami towarzyskimi z podwładnym.",
" Opinią środowiska lokalnego, niezależnie od rzeczywistych efektów służby."
],
"correct": 0
},
{
"question": "402. Zasady etyki zawodowej policjanta wynikają z:",
"answers": [
" Ogólnych wartości i norm moralnych uwzględniających specyfikę zawodu policjanta.",
" Przepisów kodeksu karnego i kodeksu postępowania karnego.",
" Regulaminów wojskowych zaadaptowanych na potrzeby formacji policyjnej.",
" Wyłącznie z poleceń i wytycznych Komendanta Głównego Policji."
],
"correct": 0
},
{
"question": "403. Podstawową wartość chronioną zasadami etyki zawodowej Policji stanowi:",
"answers": [
" Poszanowanie godności ludzkiej oraz przestrzeganie i ochrona praw człowieka.",
" Bezwzględne posłuszeństwo wobec przełożonych i dbałość o wizerunek formacji.",
" Skuteczność w zwalczaniu przestępczości za wszelką cenę.",
" Ochrona interesu Skarbu Państwa i mienia służbowego."
],
"correct": 0
},
{
"question": "404. Policjant powinien wykonywać czynności służbowe według:",
"answers": [
" Najlepszej woli i wiedzy, z należytą uczciwością, rzetelnością, wykazując się odpowiedzialnością, odwagą i ofiarnością.",
" Rutyny i utartych schematów, dążąc do jak najszybszego zakończenia interwencji.",
" Wytycznych medialnych, dbając przede wszystkim o dobry odbiór społeczny działań.",
" Zasady minimalnego ryzyka, unikając sytuacji wymagających poświęcenia."
],
"correct": 0
},
{
"question": "405. Do podstawowych zadań Policji należy m.in. ochrona życia i zdrowia ludzi oraz:",
"answers": [
" Mienia przed bezprawnymi zamachami naruszającymi te dobra.",
" Interesów ekonomicznych prywatnych przedsiębiorstw.",
" Dóbr osobistych funkcjonariuszy publicznych.",
" Wyłącznie mienia państwowego i komunalnego."
],
"correct": 0
},
{
"question": "405a. Do zadań Policji w zakresie bezpieczeństwa i porządku publicznego należy zapewnienie spokoju:",
"answers": [
" W miejscach publicznych oraz w środkach publicznego transportu i komunikacji publicznej, w ruchu drogowym i na wodach przeznaczonych do powszechnego korzystania.",
" Wyłącznie na terenie zabudowanym i w strefach zamieszkania.",
" Tylko podczas imprez masowych i zgromadzeń publicznych.",
" W miejscach prywatnych na wniosek właściciela terenu."
],
"correct": 0
},
{
"question": "405b. Jednym z zadań Policji jest prowadzenie działań kontrterrorystycznych w rozumieniu ustawy o:",
"answers": [
" Działaniach antyterrorystycznych.",
" Zarządzaniu kryzysowym.",
" Ochronie informacji niejawnych.",
" Środkach przymusu bezpośredniego i broni palnej."
],
"correct": 0
},
{
"question": "405c. Czyim zadaniem jest ochrona obiektów stanowiących siedziby członków Rady Ministrów (z wyłączeniem obiektów MON i MS)?",
"answers": [
" Policji.",
" Straży Miejskiej.",
" Żandarmerii Wojskowej.",
" Agencji Bezpieczeństwa Wewnętrznego."
],
"correct": 0
},
{
"question": "405d. Do zadań Policji należy prowadzenie zbiorów danych zawierających informacje o:",
"answers": [
" Odciskach linii papilarnych osób, niezidentyfikowanych śladach linii papilarnych z miejsc przestępstw oraz o wynikach analizy DNA.",
" Wszystkich obywatelach posiadających uprawnienia do kierowania pojazdami.",
" Stanie majątkowym osób podejrzanych o wykroczenia skarbowe.",
" Historii chorób psychicznych wszystkich obywateli."
],
"correct": 0
},
{
"question": "405e. Policja inicjuje i organizuje działania mające na celu zapobieganie popełnianiu przestępstw i wykroczeń oraz zjawiskom kryminogennym, współdziałając w tym zakresie z:",
"answers": [
" Organami państwowymi, samorządowymi i organizacjami społecznymi.",
" Wyłącznie z prokuraturą i sądami powszechnymi.",
" Tylko z innymi służbami mundurowymi podległymi MSWiA.",
" Prywatnymi agencjami detektywistycznymi i ochrony mienia."
],
"correct": 0
},
{
"question": "406. Policjanci wykonując czynności służbowe mają prawo pobierania:",
"answers": [
" Od osób odcisków linii papilarnych lub wymazu ze śluzówki.",
" Od osób próbek krwi bez konieczności uzyskania zgody lekarskiej.",
" Wyłącznie od osób podejrzanych o zbrodnie próbek włosów.",
" Od każdego obywatela próbek DNA w celu uzupełnienia bazy danych."
],
"correct": 0
},
{
"question": "407. Zasada, że policjanci w toku wykonywania czynności służbowych mają obowiązek respektowania godności ludzkiej oraz przestrzegania i ochrony praw człowieka, jest zapisana w:",
"answers": [
" par. 4 Zarządzenie nr 805 Komendanta Głównego Policji z dnia 31 grudnia 2003 r. w sprawie „Zasad etyki zawodowej policjanta”.",
" art. 1 Ustawy z dnia 24 maja 2013 r. o środkach przymusu bezpośredniego i broni palnej.",
" art. 2 Kodeksu Karnego Wykonawczego.",
" Preambule do Ustawy o Policji z 1990 roku."
],
"correct": 0
},
{
"question": "408. Czas zatrzymania w trybie przyspieszonym postępowania w sprawach o wykroczenia wynosi:",
"answers": [
" 48 godzin.",
" 24 godziny.",
" 72 godziny.",
" 14 dni."
],
"correct": 0
},
{
"question": "409. W postępowaniu mandatowym Policja może nałożyć grzywnę w wysokości do:",
"answers": [
" 500 zł, a w przypadku zbiegu wykroczeń do 1000 zł.",
" 200 zł, a w przypadku zbiegu wykroczeń do 500 zł.",
" 1000 zł, a w przypadku zbiegu wykroczeń do 2000 zł (z wyłączeniem wykroczeń drogowych).",
" 5000 zł w każdym przypadku."
],
"correct": 0
},
{
"question": "410. Mandatem karnym gotówkowym może być nałożona grzywna jedynie:",
"answers": [
" Wobec osoby czasowo przebywającej na terytorium Rzeczypospolitej Polskiej lub niemającej stałego miejsca zamieszkania albo pobytu.",
" Wobec każdej osoby, która wyrazi chęć zapłaty gotówką na miejscu.",
" Wobec osoby, która odmówiła przyjęcia mandatu kredytowanego.",
" Wyłącznie wobec cudzoziemców spoza Unii Europejskiej."
],
"correct": 0
},
{
"question": "410a. Grzywna nałożona mandatem karnym kredytowanym powinna być uiszczona w terminie:",
"answers": [
" 7 dni od daty przyjęcia mandatu.",
" 14 dni od daty przyjęcia mandatu.",
" 30 dni od daty uprawomocnienia się mandatu.",
" Niezwłocznie, nie później niż w ciągu 48 godzin."
],
"correct": 0
},
{
"question": "410b. Mandat karny zaoczny staje się prawomocny:",
"answers": [
" Z chwilą uiszczenia grzywny uprawnionemu organowi we wskazanym terminie.",
" Z chwilą pokwitowania jego odbioru przez sprawcę.",
" Po upływie 14 dni od daty jego wystawienia.",
" W momencie wrzucenia go do skrzynki pocztowej sprawcy."
],
"correct": 0
},
{
"question": "411. Wobec sprawcy wykroczenia Policja kieruje wniosek o ukaranie do sądu:",
"answers": [
" Rejonowego.",
" Okręgowego.",
" Administracyjnego.",
" Apelacyjnego."
],
"correct": 0
},
{
"question": "412. Zgodnie z art. 244 § 1 k.p.k. policja ma prawo zatrzymać osobę podejrzaną o popełnienie przestępstwa:",
"answers": [
" Jeżeli istnieje uzasadnione przypuszczenie, że popełniła ona przestępstwo, a zachodzi obawa ucieczki, ukrycia się lub zatarcia śladów albo nie można ustalić jej tożsamości.",
" Wyłącznie wtedy, gdy została ujęta na gorącym uczynku popełnienia zbrodni.",
" Tylko na podstawie pisemnego postanowienia prokuratora wydanego przed zatrzymaniem.",
" Jeżeli osoba ta odmówiła okazania dowodu osobistego podczas legitymowania, niezależnie od podejrzenia przestępstwa."
],
"correct": 0
},
{
"question": "413. Na jaki okres sąd oznacza termin tymczasowego aresztowania w postępowaniu przygotowawczym?",
"answers": [
" Na okres nie dłuższy niż 3 miesiące.",
" Na okres nie dłuższy niż 14 dni.",
" Na okres do 6 miesięcy.",
" Na czas nieokreślony, do momentu wniesienia aktu oskarżenia."
],
"correct": 0
},
{
"question": "414. Osobę zatrzymaną przez policję na podstawie art. 244 k.p.k., należy natychmiast zwolnić w przypadku:",
"answers": [
" Gdy ustanie przyczyna zatrzymania, a także jeżeli w ciągu 48 godzin nie zostanie przekazana do dyspozycji sądu wraz z wnioskiem o zastosowanie tymczasowego aresztowania.",
" Gdy zatrzymany złoży zażalenie na zatrzymanie.",
" Po upływie 24 godzin, niezależnie od przyczyny zatrzymania.",
" Gdy zatrzymany zażąda kontaktu z adwokatem."
],
"correct": 0
},
{
"question": "414a. W jakim terminie sąd musi doręczyć zatrzymanemu postanowienie o zastosowaniu lub odmowie zastosowania tymczasowego aresztowania od chwili przekazania go przez Policję?",
"answers": [
" 24 godzin.",
" 48 godzin.",
" 12 godzin.",
" 72 godzin."
],
"correct": 0
},
{
"question": "415. Jaki jest maksymalny czas zatrzymania osoby przez Policję (bez udziału sądu) przed zwolnieniem, jeśli nie wystąpiono o areszt?",
"answers": [
" 48 godzin.",
" 24 godziny.",
" 72 godziny.",
" 96 godzin."
],
"correct": 0
},
{
"question": "415a. Jaki jest łączny maksymalny czas pozbawienia wolności osoby zatrzymanej (Policja + czas dla Sądu) do momentu wydania postanowienia o tymczasowym aresztowaniu?",
"answers": [
" 72 godziny (48 + 24).",
" 48 godzin (24 + 24).",
" 24 godziny (12 + 12).",
" 7 dni (120 + 48)."
],
"correct": 0
},
{
"question": "416. Policja składa się z następujących rodzajów służb:",
"answers": [
" Kryminalnej, śledczej, spraw wewnętrznych, prewencyjnej, kontrterrorystycznej oraz wspomagającej działalność Policji.",
" Kryminalnej, patrolowej, ruchu drogowego, administracyjnej i logistycznej.",
" Operacyjnej, dochodzeniowej, prewencyjnej, antyterrorystycznej i kadr.",
" Śledczej, Wywiadowczej, Prewencyjnej, Kontrterrorystycznej i Biura Ochrony Rządu."
],
"correct": 0
},
{
"question": "417. Zastępców Komendanta Głównego Policji, w tym I zastępcę powołuje i odwołuje:",
"answers": [
" Minister właściwy do spraw wewnętrznych na wniosek Komendanta Głównego Policji.",
" Prezes Rady Ministrów na wniosek ministra właściwego do spraw wewnętrznych.",
" Komendant Główny Policji samodzielnie.",
" Prezydent Rzeczypospolitej Polskiej."
],
"correct": 0
},
{
"question": "417a. Kto powołuje i odwołuje Komendanta Głównego Policji?",
"answers": [
" Prezes Rady Ministrów na wniosek ministra właściwego do spraw wewnętrznych.",
" Minister właściwy do spraw wewnętrznych.",
" Prezydent Rzeczypospolitej Polskiej.",
" Sejm Rzeczypospolitej Polskiej."
],
"correct": 0
},
{
"question": "418. Komendanta Biura Spraw Wewnętrznych Policji powołuje i odwołuje:",
"answers": [
" Minister właściwy do spraw wewnętrznych (spośród oficerów Policji).",
" Komendant Główny Policji.",
" Prezes Rady Ministrów.",
" Szef Agencji Bezpieczeństwa Wewnętrznego."
],
"correct": 0
},
{
"question": "419. Organami administracji rządowej na obszarze województwa w sprawach ochrony bezpieczeństwa i porządku publicznego są m.in.:",
"answers": [
" Wojewoda (przy pomocy komendanta wojewódzkiego) oraz komendant powiatowy (miejski) i komendant komisariatu Policji.",
" Marszałek Województwa oraz zarząd powiatu.",
" Wyłącznie Komendant Wojewódzki Policji.",
" Starosta, wójt, burmistrz i prezydent miasta."
],
"correct": 0
},
{
"question": "419a. Kto powołuje i odwołuje Komendanta Wojewódzkiego Policji?",
"answers": [
" Minister właściwy do spraw wewnętrznych na wniosek Komendanta Głównego Policji.",
" Komendant Główny Policji samodzielnie.",
" Wojewoda w porozumieniu z Komendantem Głównym Policji.",
" Prezes Rady Ministrów."
],
"correct": 0
},
{
"question": "419b. Kto powołuje i odwołuje Komendanta Powiatowego (Miejskiego) Policji?",
"answers": [
" Komendant Wojewódzki Policji po zasięgnięciu opinii starosty (prezydenta miasta).",
" Komendant Główny Policji na wniosek Komendanta Wojewódzkiego.",
" Starosta (prezydent miasta) w porozumieniu z Wojewodą.",
" Minister właściwy do spraw wewnętrznych."
],
"correct": 0
},
{
"question": "420. Komendanci Policji składają roczne sprawozdania ze swojej działalności oraz informacje o stanie porządku i bezpieczeństwa publicznego:",
"answers": [
" Właściwym wojewodom, starostom, wójtom (burmistrzom lub prezydentom miast), a także radom powiatu i radom gmin.",
" Wyłącznie sądom i prokuraturom właściwym miejscowo.",
" Tylko Komendantowi Głównemu Policji i Ministrowi Spraw Wewnętrznych.",
" Przedstawicielom mediów na corocznej konferencji prasowej."
],
"correct": 0
},
{
"question": "421. Policja w celu rozpoznawania, zapobiegania i wykrywania przestępstw i wykroczeń wykonuje czynności:",
"answers": [
" Operacyjno-rozpoznawcze, dochodzeniowo-śledcze i administracyjno-porządkowe.",
" Wyłącznie operacyjno-rozpoznawcze i sądowe.",
" Administracyjno-prawne, wojskowe i porządkowe.",
" Dochodzeniowo-śledcze, penitencjarne i wychowawcze."
],
"correct": 0
},
{
"question": "422. Policjanta zwalnia się ze służby w przypadku skazania prawomocnym wyrokiem sądu za:",
"answers": [
" Przestępstwo lub przestępstwo skarbowe, umyślne, ścigane z oskarżenia publicznego.",
" Każde przestępstwo, również nieumyślne. C) Wyłącznie za przestępstwo przeciwko życiu i zdrowiu.",
" Wyłącznie za przestępstwo przeciwko życiu i zdrowiu.",
" Każde wykroczenie drogowe popełnione pod wpływem alkoholu."
],
"correct": 0
},
{
"question": "422a. Policjanta zwalnia się ze służby w przypadku orzeczenia przez komisję lekarską:",
"answers": [
" Trwałej niezdolności do służby.",
" Czasowej niezdolności do służby trwającej powyżej 30 dni.",
" Konieczności skierowania na urlop zdrowotny.",
" Ograniczonej zdolności do służby na zajmowanym stanowisku."
],
"correct": 0
},
{
"question": "422b. Czy policjanta zwalnia się ze służby w przypadku zrzeczenia się obywatelstwa polskiego lub nabycia obywatelstwa innego państwa?",
"answers": [
" Tak, jest to obligatoryjna przesłanka do zwolnienia.",
" Nie, policjant może posiadać podwójne obywatelstwo.",
" Tak, ale tylko w przypadku służby w pionie kryminalnym.",
" Decyzja należy do uznania przełożonego."
],
"correct": 0
},
{
"question": "422c. Policjanta zwalnia się ze służby w przypadku wymierzenia kary dyscyplinarnej:",
"answers": [
" Wydalenia ze służby.",
" Ostrzeżenia o niepełnej przydatności do służby.",
" Wyznaczenia na niższe stanowisko służbowe.",
" Obniżenia stopnia."
],
"correct": 0
},
{
"question": "423. Policjant po 25 latach służby nabywa prawo do nagrody jubileuszowej w wysokości:",
"answers": [
" 100% miesięcznego uposażenia zasadniczego, wraz z dodatkami o charakterze stałym.",
" 75% miesięcznego uposażenia zasadniczego, wraz z dodatkami o charakterze stałym.",
" 150% miesięcznego uposażenia zasadniczego, wraz z dodatkami o charakterze stałym.",
" 200% miesięcznego uposażenia zasadniczego, wraz z dodatkami o charakterze stałym."
],
"correct": 0
},
{
"question": "423a. Policjant po 20 latach służby nabywa prawo do nagrody jubileuszowej w wysokości:",
"answers": [
" 75% miesięcznego uposażenia zasadniczego.",
" 50% miesięcznego uposażenia zasadniczego.",
" 100% miesięcznego uposażenia zasadniczego.",
" Jednokrotności średniej krajowej."
],
"correct": 0
},
{
"question": "423b. Policjant po 30 latach służby nabywa prawo do nagrody jubileuszowej w wysokości:",
"answers": [
" 150% miesięcznego uposażenia zasadniczego.",
" 100% miesięcznego uposażenia zasadniczego.",
" 200% miesięcznego uposażenia zasadniczego.",
" 300% miesięcznego uposażenia zasadniczego."
],
"correct": 0
},
{
"question": "423c. Policjant po 35 latach służby nabywa prawo do nagrody jubileuszowej w wysokości:",
"answers": [
" 200% miesięcznego uposażenia zasadniczego.",
" 150% miesięcznego uposażenia zasadniczego.",
" 250% miesięcznego uposażenia zasadniczego.",
" 400% miesięcznego uposażenia zasadniczego."
],
"correct": 0
},
{
"question": "423d. Policjant po 40 latach służby nabywa prawo do nagrody jubileuszowej w wysokości:",
"answers": [
" 300% miesięcznego uposażenia zasadniczego.",
" 200% miesięcznego uposażenia zasadniczego.",
" 250% miesięcznego uposażenia zasadniczego.",
" 500% miesięcznego uposażenia zasadniczego."
],
"correct": 0
},
{
"question": "424. Karą dyscyplinarną w Policji jest:",
"answers": [
" Ostrzeżenie o niepełnej przydatności do służby na zajmowanym stanowisku.",
" Upomnienie ustne.",
" Pozbawienie prawa do emerytury policyjnej.",
" Przeniesienie do innej jednostki w innej miejscowości (bez zgody policjanta)."
],
"correct": 0
},
{
"question": "424a. Która z poniższych kar jest karą dyscyplinarną wymienioną w ustawie o Policji?",
"answers": [
" Zakaz opuszczania wyznaczonego miejsca przebywania.",
" Areszt domowy.",
" Potrącenie 50% uposażenia na okres 3 miesięcy.",
" Zawieszenie w czynnościach służbowych na stałe."
],
"correct": 0
},
{
"question": "424b. Karą dyscyplinarną w Policji jest:",
"answers": [
" Wyznaczenie na niższe stanowisko służbowe.",
" Degradacja do stopnia szeregowego (niezależnie od posiadanego stopnia).",
" Cofnięcie pozwolenia na broń prywatną.",
" Nakaz wykonywania prac społecznych."
],
"correct": 0
},
{
"question": "424c. Najsurowszą karą dyscyplinarną w Policji jest:",
"answers": [
" Wydalenie ze służby.",
" Obniżenie stopnia.",
" Ostrzeżenie o niepełnej przydatności do służby.",
" Nagana z wpisem do akt."
],
"correct": 0
},
{
"question": "425. W podstawowym rozkładzie czasu służby, po 8 godzinach służby policjantowi udziela się po zakończeniu służby w danym dniu czasu wolnego nie krótszego niż:",
"answers": [
" 11 godzin.",
" 8 godzin.",
" 12 godzin.",
" 24 godzin."
],
"correct": 0
},
{
"question": "425a. Jeżeli policjant pełnił służbę w porze nocnej, udziela mu się czasu wolnego w wymiarze co najmniej:",
"answers": [
" 14 godzin.",
" 11 godzin.",
" 12 godzin.",
" 24 godzin."
],
"correct": 0
},
{
"question": "425b. Po pięciu kolejnych służbach pełnionych w porze nocnej policjantowi udziela się czasu wolnego w wymiarze co najmniej:",
"answers": [
" 48 godzin.",
" 24 godzin.",
" 36 godzin.",
" 72 godzin."
],
"correct": 0
},
{
"question": "426. Policjant jest obowiązany poinformować przełożonego właściwego w sprawach osobowych o zmianie danych (np. nazwiska, stanu cywilnego, adresu) w terminie:",
"answers": [
" Niezwłocznie, jednakże nie później niż w terminie 7 dni od zaistnienia zdarzenia.",
" W terminie 14 dni od zaistnienia zdarzenia.",
" W terminie 30 dni od zaistnienia zdarzenia.",
" Niezwłocznie, najpóźniej następnego dnia roboczego."
],
"correct": 0
},
{
"question": "426a. O jakich zdarzeniach policjant ma obowiązek poinformować przełożonego w raporcie pisemnym?",
"answers": [
" O wszczęciu i zakończeniu postępowania karnego przeciwko niemu, małżonkowi lub dzieciom pozostającym na jego utrzymaniu.",
" O każdym wyjeździe zagranicznym w celach turystycznych.",
" O zaciągnięciu kredytu hipotecznego.",
" O przynależności do legalnie działających stowarzyszeń niepolitycznych (bez wyjątków)."
],
"correct": 0
},
{
"question": "426b. Czy policjant ma obowiązek poinformować przełożonego o ukaraniu go mandatem za wykroczenie drogowe?",
"answers": [
" Tak, policjant informuje o ukaraniu za wykroczenie.",
" Nie, tylko o przestępstwach.",
" Tak, ale tylko jeśli mandatu nie przyjął i sprawa trafiła do sądu.",
" Nie, jeśli mandat został opłacony na miejscu."
],
"correct": 0
},
{
"question": "426c. Czy policjant ma obowiązek poinformować o utracie uprawnienia niezbędnego na zajmowanym stanowisku?",
"answers": [
" Tak.",
" Nie, weryfikacja należy do kadr.",
" Tylko jeśli utrata nastąpiła z winy umyślnej.",
" Tak, ale w terminie 30 dni."
],
"correct": 0
},
{
"question": "427. W celu ochrony dobrego imienia służby, policjant starszy stopniem:",
"answers": [
" Jest zobowiązany do wydania policjantowi młodszemu stopniem, chociażby nie był podwładnym, stosownego polecenia.",
" Może jedynie złożyć raport do przełożonego policjanta młodszego stopniem.",
" Nie może wydawać poleceń, jeśli nie jest bezpośrednim przełożonym.",
" Jest zobowiązany do pouczenia policjanta młodszego stopniem, ale bez prawa wydania polecenia."
],
"correct": 0
},
{
"question": "428. Policjant ustala tożsamość osoby legitymowanej na podstawie:",
"answers": [
" Dowodu osobistego, dokumentu paszportowego, zagranicznego dokumentu tożsamości, dokumentu elektronicznego (mObywatel) lub innego dokumentu zawierającego fotografię i oznaczonego numerem lub serią.",
" Wyłącznie na podstawie dowodu osobistego lub paszportu.",
" Wyłącznie na podstawie oświadczenia ustnego osoby legitymowanej, jeśli wygląda ona na wiarygodną.",
" Karty płatniczej z podpisem właściciela lub biletu miesięcznego bez zdjęcia."
],
"correct": 0
},
{
"question": "428a. Czy policjant może ustalić tożsamość osoby na podstawie oświadczenia innej osoby?",
"answers": [
" Tak, oświadczenia innej osoby, której tożsamość została ustalona na podstawie dokumentów tożsamości.",
" Nie, prawo nie dopuszcza takiej możliwości w żadnym przypadku.",
" Tak, ale tylko jeśli tą osobą jest funkcjonariusz publiczny (np. inny policjant).",
" Tak, pod warunkiem, że osoba składająca oświadczenie jest członkiem rodziny osoby legitymowanej."
],
"correct": 0
},
{
"question": "428b. Czy dokument elektroniczny (np. w aplikacji mObywatel) jest podstawą do ustalenia tożsamości przez policjanta?",
"answers": [
" Tak, jeżeli został okazany lub przekazany celem potwierdzenia integralności, pochodzenia i ważności tego dokumentu.",
" Nie, dokumenty elektroniczne są honorowane tylko w urzędach, a nie podczas interwencji na ulicy.",
" Tak, ale tylko w obecności kierownika jednostki organizacyjnej Policji.",
" Nie, policjant musi zawsze żądać fizycznego dokumentu plastikowego (plastikowej karty)."
],
"correct": 0
},
{
"question": "429. Po zakończeniu legitymowania policjant ustnie informuje osobę, wobec której czynność tę podjęto, o prawie złożenia zażalenia do właściwego miejscowo prokuratora na:",
"answers": [
" Sposób przeprowadzenia czynności.",
" Zasadność i legalność podjęcia czynności.",
" Zachowanie policjanta naruszające zasady etyki.",
" Wysokość nałożonego mandatu karnego."
],
"correct": 0
},
{
"question": "430. Przystępując do legitymowania osoby, umundurowany policjant zobowiązany jest podać:",
"answers": [
" Swój stopień, imię i nazwisko, w sposób umożliwiający odnotowanie tych danych, przyczynę podjęcia czynności służbowych, a na żądanie – podstawę prawną.",
" Tylko numer identyfikacyjny (służbowy) oraz jednostkę, w której pełni służbę.",
" Wyłącznie przyczynę podjęcia czynności oraz podstawę prawną, dane personalne są chronione.",
" Imię, nazwisko i stopień, ale przyczynę podaje tylko w przypadku zatrzymania osoby."
],
"correct": 0
},
{
"question": "431. Policjant dokumentuje czynność kontroli osobistej w notatniku służbowym, określając w szczególności:",
"answers": [
" Datę, czas, miejsce i przyczynę przeprowadzenia czynności, dane osób objętych czynnościami i w nich uczestniczących oraz rodzaj i wynik czynności.",
" Wyłącznie fakt znalezienia przedmiotów zabronionych; w przypadku wyniku negatywnego nie dokonuje wpisu.",
" Tylko dane personalne osoby kontrolowanej i numer jej dowodu osobistego.",
" Numer sporządzonego protokołu kontroli, bez opisywania szczegółów w notatniku."
],
"correct": 0
},
{
"question": "432. Konwój to zespół czynności związanych z przemieszczaniem osoby:",
"answers": [
" Albo wartości pieniężnych lub muzealiów.",
" Wyłącznie osób podejrzanych o popełnienie przestępstwa.",
" Tylko osób pozbawionych wolności między zakładami karnymi.",
" Wyłącznie materiałów niejawnych i broni palnej."
],
"correct": 0
},
{
"question": "433. Za właściwe wyposażenie i uzbrojenie konwojentów odpowiedzialny jest:",
"answers": [
" Policjant przeprowadzający odprawę do służby.",
" Dowódca konwoju.",
" Kierownik jednostki zlecającej konwój.",
" Technik uzbrojenia wydający broń."
],
"correct": 0
},
{
"question": "434. Konwojami o zwiększonym zagrożeniu bezpieczeństwa są m.in. konwoje, w odniesieniu do których uzyskano informacje wskazujące na możliwość:",
"answers": [
" Podjęcia przez osoby konwojowane próby ucieczki, czynnej napaści na konwojentów albo zamachu na konwój.",
" Wystąpienia trudnych warunków atmosferycznych na trasie przejazdu.",
" Awarii pojazdu konwojowego ze względu na jego wiek.",
" Spóźnienia się konwoju do sądu z przyczyn losowych."
],
"correct": 0
},
{
"question": "434a. Do kategorii konwojów o zwiększonym zagrożeniu bezpieczeństwa zalicza się konwoje osób:",
"answers": [
" Wymagających szczególnego nadzoru lub wzbudzających duże zainteresowanie środków masowego przekazu.",
" Podejrzanych o drobne wykroczenia chuligańskie.",
" Nieletnich doprowadzanych do placówek opiekuńczo-wychowawczych.",
" Będących świadkami w sprawach cywilnych."
],
"correct": 0
},
{
"question": "435. Plan konwoju sporządza:",
"answers": [
" Policjant wyznaczony przez kierownika komórki organizacyjnej Policji wykonującej konwój.",
" Dowódca konwoju bezpośrednio przed wyjazdem.",
" Dyżurny jednostki Policji w trakcie trwania konwoju.",
" Prokurator zlecający doprowadzenie osoby."
],
"correct": 0
},
{
"question": "436. Konwoje wykonuje się na podstawie pisemnego polecenia sądu, które zostało wysłane do jednostki organizacyjnej Policji nie później niż:",
"answers": [
" 14 dni przed datą czynności sądowej.",
" 7 dni przed datą czynności sądowej.",
" 3 dni przed datą czynności sądowej.",
" 30 dni przed datą czynności sądowej."
],
"correct": 0
},
{
"question": "437. Nie wolno konwojować w jednym przedziale policyjnego środka transportu:",
"answers": [
" Osób różnej płci, nieletnich i dorosłych oraz osób, które uprawniony podmiot polecił izolować względem siebie.",
" Osób o różnym statusie procesowym (np. świadka i podejrzanego) bez względu na zalecenia.",
" Więcej niż dwóch osób jednocześnie, niezależnie od ich płci i wieku.",
" Osób palących tytoń i niepalących."
],
"correct": 0
},
{
"question": "437a. Czy w jednym przedziale pojazdu konwojowego można przewozić osobę dorosłą i nieletniego?",
"answers": [
" Nie, zabrania się konwojowania w jednym przedziale nieletnich i dorosłych.",
" Tak, jeśli są tej samej płci.",
" Tak, pod warunkiem, że nieletni ukończył 15 lat.",
" Tak, jeśli dorosły jest krewnym nieletniego."
],
"correct": 0
},
{
"question": "438. Policjanci wykonujący konwój osoby w przypadku, gdy zapadł wyrok uniewinniający powinni osobę:",
"answers": [
" Natychmiast zwolnić, a dokumenty stanowiące podstawę zwolnienia, pobrane z sekretariatu sądu, przekazać do właściwej jednostki penitencjarnej.",
" Odprowadzić z powrotem do zakładu karnego w celu dopełnienia formalności zwolnienia.",
" Przekazać do najbliższej jednostki Policji w celu sprawdzenia w policyjnych bazach danych.",
" Zwrócić się do sądu z wnioskiem o wstrzymanie wykonania wyroku do czasu uprawomocnienia."
],
"correct": 0
},
{
"question": "439. Osobie poddanej kontroli osobistej, zwaną „osobą kontrolowaną”, na czynność kontroli osobistej przysługuje:",
"answers": [
" Prawo złożenia zażalenia do właściwego miejscowo prokuratora na sposób przeprowadzenia tych czynności.",
" Prawo do złożenia skargi do Komendanta Głównego Policji w terminie 14 dni.",
" Prawo do odmowy poddania się kontroli bez podania przyczyny.",
" Prawo do żądania obecności adwokata podczas wykonywania czynności w każdym przypadku."
],
"correct": 0
},
{
"question": "439. Przewiezienie osoby zwolnionej w przypadku uchylenia przez sąd tymczasowego aresztowania lub wydania wyroku uniewinniającego do jednostki penitencjarnej, w której osoba zwolniona przebywała przed rozpoczęciem konwoju, może nastąpić jedynie na:",
"answers": [
" Pisemną prośbę tej osoby.",
" Polecenie sędziego przewodniczącego składu orzekającego.",
" Wniosek dowódcy konwoju zatwierdzony przez dyżurnego jednostki.",
" Żądanie rodziny osoby zwalnianej."
],
"correct": 0
},
{
"question": "440. Zgodnie z ustawą o środkach przymusu bezpośredniego i broni palnej, funkcjonariuszami uprawnionymi do ich używania są m.in.:",
"answers": [
" Funkcjonariusze Policji, Straży Granicznej, Służby Więziennej oraz inspektorzy Inspekcji Transportu Drogowego.",
" Pracownicy socjalni i kuratorzy sądowi.",
" Ratownicy medyczni w trakcie wykonywania medycznych czynności ratunkowych.",
" Członkowie ochotniczych straży pożarnych podczas akcji gaśniczych."
],
"correct": 0
},
{
"question": "441a. Czy strażnicy straży gminnych (miejskich) są uprawnieni do używania środków przymusu bezpośredniego i broni palnej na podstawie ustawy o śpbibp?",
"answers": [
" Tak, są wymienieni w katalogu podmiotów uprawnionych w art. 2 tej ustawy.",
" Nie, uprawnienia te wynikają wyłącznie z ustawy o strażach gminnych.",
" Tak, ale tylko do używania siły fizycznej i kajdanek, bez broni palnej.",
" Nie, mogą ich używać tylko w asyście Policji."
],
"correct": 0
},
{
"question": "442. Użyciem środka przymusu bezpośredniego jest zastosowanie środka przymusu bezpośredniego:",
"answers": [
" Wobec osoby.",
" Wobec zwierzęcia.",
" Wobec mienia w celu pokonania przeszkody.",
" W celu zatrzymania pojazdu mechanicznego."
],
"correct": 0
},
{
"question": "442a. Wykorzystaniem środka przymusu bezpośredniego jest zastosowanie środka przymusu bezpośredniego:",
"answers": [
" Wobec zwierzęcia albo na przeszkodę, by je obezwładnić lub pokonać (nie wobec osoby).",
" Wobec osoby w celu wymuszenia posłuszeństwa.",
" Wobec osoby w celu odparcia bezpośredniego ataku.",
" W celu doprowadzenia osoby do jednostki Policji."
],
"correct": 0
},
{
"question": "443. Policjant może użyć broni palnej w bezpośrednim pościgu za osobą, wobec której istnieje uzasadnione podejrzenie popełnienia przestępstwa:",
"answers": [
" Zabójstwa, przestępstwa terrorystycznego, ciężkiego uszczerbku na zdrowiu, zgwałcenia, wzięcia zakładnika lub rozboju.",
" Kradzieży z włamaniem, oszustwa lub paserstwa.",
" Prowadzenia pojazdu w stanie nietrzeźwości lub pod wpływem środka odurzającego.",
" Znieważenia funkcjonariusza publicznego lub naruszenia nietykalności cielesnej."
],
"correct": 0
},
{
"question": "444. W pierwszej kolejności przed użyciem broni palnej uprawniony powinien:",
"answers": [
" Zidentyfikować swoją formację okrzykiem oraz wezwać osobę do zachowania zgodnego z prawem.",
" Oddać strzał ostrzegawczy w górę bez zbędnej zwłoki.",
" Użyć paralizatora w celu obezwładnienia osoby.",
" Wezwać wsparcie drogą radiową, nie podejmując innych działań."
],
"correct": 0
},
{
"question": "444a. Jakie brzmienie ma ustawowy okrzyk ostrzegawczy przed użyciem broni palnej (po bezskutecznym wezwaniu do zachowania zgodnego z prawem)?",
"answers": [
" „Stój, bo strzelam!”.",
" „Policja, na ziemię!”.",
" „Rzuć broń, bo strzelam!”.",
" „Stój, Policja!”."
],
"correct": 0
},
{
"question": "444b. Kiedy policjant może odstąpić od procedury ostrzegania (identyfikacji, wezwania, strzału ostrzegawczego) przed użyciem broni palnej?",
"answers": [
" Jeżeli ich zrealizowanie groziłoby bezpośrednim niebezpieczeństwem dla życia lub zdrowia uprawnionego lub innej osoby.",
" Jeżeli osoba ucieka, a nie ma innej możliwości jej zatrzymania.",
" Jeżeli osoba jest pod wpływem alkoholu lub środków odurzających.",
" Jeżeli działania prowadzone są w porze nocnej na terenie niezabudowanym."
],
"correct": 0
},
{
"question": "445. Broń palną policjant może wykorzystać m.in. w celu:",
"answers": [
" Zatrzymania pojazdu, pokonania przeszkody, zaalarmowania, unieszkodliwienia zwierzęcia lub oddania strzału ostrzegawczego.",
" Odparcia bezpośredniego zamachu na życie lub zdrowie swoje lub innej osoby.",
" Zmuszenia osoby do wykonania polecenia wydania niebezpiecznego przedmiotu.",
" Zatrzymania osoby podejrzanej o popełnienie przestępstwa o charakterze chuligańskim."
],
"correct": 0
},
{
"question": "445a. Czy oddanie strzału ostrzegawczego jest traktowane jako użycie czy wykorzystanie broni palnej?",
"answers": [
" Jako wykorzystanie broni palnej.",
" Jako użycie broni palnej.",
" Nie jest ani użyciem, ani wykorzystaniem, to czynność techniczna.",
" Jest to środek przymusu bezpośredniego, a nie użycie broni."
],
"correct": 0
},
{
"question": "445b. Czy policjant może wykorzystać broń palną do unieszkodliwienia zwierzęcia?",
"answers": [
" Tak, jeżeli jego zachowanie zagraża bezpośrednio życiu lub zdrowiu uprawnionego lub innej osoby.",
" Nie, do tego służy wyłącznie siatka obezwładniająca.",
" Tak, ale tylko na terenie lasów państwowych.",
" Nie, ustawa o ochronie zwierząt zabrania strzelania do zwierząt."
],
"correct": 0
},
{
"question": "446. Policjanci na ubiorach umundurowania oraz nakryciach głowy noszą:",
"answers": [
" Dystynkcje i znaki identyfikacyjne.",
" Wyłącznie imiennik metalowy i znak korpusu.",
" Tylko stopień służbowy wyszyty złotą nicią.",
" Herb miejscowości, w której pełnią służbę."
],
"correct": 0
},
{
"question": "447. Policjant w zmianowym rozkładzie czasu służby pełni służbę na zmiany trwające po:",
"answers": [
" 8 godzin, a w szczególnie uzasadnionych przypadkach przełożony może wprowadzić zmiany po 12 godzin.",
" 12 godzin w każdym przypadku, chyba że lekarz zaleci inaczej.",
" 24 godziny, po których następują 48 godziny wolnego.",
" 6 godzin w systemie czterozmianowym."
],
"correct": 0
},
{
"question": "448. W podstawowym rozkładzie czasu służby policjantowi udziela się po zakończeniu służby w danym dniu czasu wolnego nie krótszego niż:",
"answers": [
" 11 godzin, a jeżeli pełnił on służbę w porze nocnej – co najmniej 14 godzin.",
" 8 godzin, niezależnie od pory pełnienia służby.",
" 12 godzin, a po nocy 24 godziny.",
" 10 godzin, a po nocy 12 godzin."
],
"correct": 0
},
{
"question": "448a. Ile czasu wolnego przysługuje policjantowi po zakończeniu służby pełnionej w porze nocnej (w podstawowym rozkładzie czasu służby)?",
"answers": [
" Co najmniej 14 godzin.",
" Co najmniej 11 godzin.",
" Co najmniej 24 godziny.",
" Co najmniej 48 godzin."
],
"correct": 0
},
{
"question": "449. Czas na przygotowanie się policjanta do służby, w tym pobranie uzbrojenia i wyposażenia nie powinien przekraczać:",
"answers": [
" 30 minut.",
" 15 minut.",
" 45 minut.",
" 60 minut."
],
"correct": 0
},
{
"question": "450. Policjant może pełnić dyżur domowy. Czas trwania jednego dyżuru nie może przekroczyć:",
"answers": [
" 24 godzin.",
" 12 godzin.",
" 48 godzin.",
" 8 godzin."
],
"correct": 0
},
{
"question": "450a. Czas trwania dyżuru domowego w dniu, w którym policjant pełni służbę, nie może przekroczyć:",
"answers": [
" 16 godzin.",
" 8 godzin.",
" 12 godzin.",
" 4 godzin."
],
"correct": 0
},
{
"question": "450b. Łączny czas trwania wszystkich dyżurów domowych w miesiącu nie może przekroczyć:",
"answers": [
" 48 godzin.",
" 24 godzin.",
" 72 godzin.",
" 96 godzin."
],
"correct": 0
},
{
"question": "451. Po zakończeniu kontroli osobistej policjant poucza osobę kontrolowaną o prawie do:",
"answers": [
" Złożenia zażalenia do właściwego miejscowo prokuratora na sposób przeprowadzenia tych czynności.",
" Odmowy podpisania protokołu bez podania przyczyny.",
" Żądania odszkodowania od Skarbu Państwa w trybie administracyjnym.",
" Złożenia skargi do rzecznika prasowego Policji."
],
"correct": 0
},
{
"question": "452. Kontroli osobistej policjant może dokonać:",
"answers": [
" W miarę możliwości policjant tej samej płci, co osoba kontrolowana, w pomieszczeniu niedostępnym na czas kontroli dla osób postronnych.",
" Każdy policjant, niezależnie od płci, w miejscu publicznym.",
" Policjant dowolnej płci, ale wyłącznie w obecności lekarza.",
" Tylko funkcjonariusz pionu kryminalnego w obecności świadka."
],
"correct": 0
},
{
"question": "452a. Czy policjant może dokonać sprawdzenia prewencyjnego lub kontroli osobistej w miejscu niedostępnym dla osób postronnych, gdy zachodzi konieczność natychmiastowego odebrania broni lub niebezpiecznego przedmiotu?",
"answers": [
" W takiej sytuacji można odstąpić od wymogu przeprowadzania czynności w pomieszczeniu niedostępnym dla osób postronnych oraz przez osobę tej samej płci (jeśli nie ma takiej możliwości).",
" Nie, bezwzględnie należy czekać na przybycie policjanta tej samej płci.",
" Tak, ale tylko w obecności prokuratora.",
" Nie, należy wezwać wsparcie antyterrorystów."
],
"correct": 0
},
{
"question": "453. Z kontroli osobistej policjant ma obowiązek sporządzenia protokołu:",
"answers": [
" W przypadku, gdy osoba kontrolowana zgłosiła takie żądanie bezpośrednio po jej dokonaniu oraz w przypadku, gdy w toku kontroli znaleziono broń lub przedmioty zabronione.",
" W każdym przypadku przeprowadzenia kontroli osobistej, niezależnie od wyniku.",
" Tylko wtedy, gdy osoba jest zatrzymana procesowo.",
" Wyłącznie na wyraźne polecenie dyżurnego jednostki."
],
"correct": 0
},
{
"question": "454. W jaki sposób postępuje policjant, zwracając się ustnie w nagłym wypadku do osoby o udzielenie doraźnej pomocy?",
"answers": [
" Powiadamia tę osobę o nagłym wypadku oraz przekazuje jej informacje (podstawa prawna, rodzaj i zakres pomocy, wskazanie policjanta korzystającego z pomocy).",
" Wydaje rozkaz bez podawania przyczyny i podstawy prawnej.",
" Okazuje legitymację służbową i milcząco oczekuje na reakcję.",
" Wręcza pisemne wezwanie do stawiennictwa w jednostce Policji."
],
"correct": 0
},
{
"question": "455. Policjanci wykonujący ustawowe uprawnienia mają prawo żądać niezbędnej pomocy od:",
"answers": [
" Instytucji państwowych, organów administracji rządowej i samorządu terytorialnego oraz przedsiębiorców prowadzących działalność w zakresie użyteczności publicznej.",
" Wyłącznie od innych służb mundurowych (Straż Graniczna, Wojsko).",
" Tylko od obywateli, którzy wyrazili na to pisemną zgodę.",
" Jedynie od firm ochroniarskich posiadających koncesję MSWiA."
],
"correct": 0
},
{
"question": "456. Policjanci wykonując swoje ustawowe uprawnienia mają prawo m.in. do legitymowania osób, którego celem jest:",
"answers": [
" Ustalenie ich tożsamości.",
" Sprawdzenie ich stanu trzeźwości.",
" Przeszukanie ich bagażu podręcznego.",
" Wręczenie wezwania do zapłaty zaległych podatków."
],
"correct": 0
},
{
"question": "457. Policjant ma prawo wydawania osobom poleceń określonego zachowania się w granicach niezbędnych do wykonania czynności, takich jak np. legitymowanie, zatrzymanie, przeszukanie, a także w celu:",
"answers": [
" Uniknięcia bezpośredniego zagrożenia bezpieczeństwa osób lub mienia, gdy jest to niezbędne do sprawnej realizacji zadań Policji.",
" Zmuszenia osoby do przyznania się do winy przed przedstawieniem zarzutów.",
" Wyegzekwowania należności cywilnoprawnych na rzecz osób trzecich.",
" Zapewnienia komfortu pracy policjanta, nawet jeśli nie ma to związku z bezpieczeństwem."
],
"correct": 0
},
{
"question": "457a. Czy policjant może wydawać polecenia osobom w granicach niezbędnych do ochrony przed zatarciem śladów przy zabezpieczaniu miejsca zdarzenia?",
"answers": [
" Tak, jest to jedno z ustawowych uprawnień policjanta.",
" Nie, takie uprawnienia ma tylko prokurator obecny na miejscu.",
" Tak, ale tylko wobec osób podejrzanych o sprawstwo.",
" Nie, policjant może jedynie prosić, a nie wydawać polecenia."
],
"correct": 0
},
{
"question": "458. Sprawdzenie osoby za pomocą środków technicznych niezbędnych do wykrywania urządzeń niebezpiecznych (np. bramek, detektorów metali) to w świetle Ustawy o Policji:",
"answers": [
" Sprawdzenie prewencyjne.",
" Kontrola osobista.",
" Przeszukanie osoby.",
" Rewizja powierzchowna."
],
"correct": 0
},
{
"question": "459. Policjant zatrzyma prawo jazdy za pokwitowaniem w przypadku uzasadnionego podejrzenia, że kierujący znajduje się:",
"answers": [
" W stanie nietrzeźwości lub w stanie po użyciu alkoholu albo środka działającego podobnie do alkoholu.",
" W stanie silnego wzburzenia emocjonalnego.",
" W stanie zmęczenia, jednak niepowodującego zasypiania.",
" W trakcie rozmowy przez zestaw głośnomówiący."
],
"correct": 0
},
{
"question": "459a. Policjant zatrzyma prawo jazdy za pokwitowaniem w przypadku stwierdzenia zniszczenia prawa jazdy:",
"answers": [
" W stopniu powodującym jego nieczytelność.",
" W stopniu nieznacznym, np. zagięcia rogu.",
" Jeżeli dokument nosi ślady normalnego zużycia eksploatacyjnego.",
" Tylko wtedy, gdy zniszczenie dotyczy zdjęcia kierowcy."
],
"correct": 0
},
{
"question": "459b. Policjant zatrzyma prawo jazdy za pokwitowaniem w przypadku ujawnienia czynu polegającego na kierowaniu pojazdem z prędkością przekraczającą dopuszczalną o więcej niż:",
"answers": [
" 50 km/h na obszarze zabudowanym.",
" 30 km/h na obszarze zabudowanym.",
" 50 km/h poza obszarem zabudowanym.",
" 20 km/h w strefie zamieszkania."
],
"correct": 0
},
{
"question": "459c. Czy policjant zatrzyma prawo jazdy w przypadku przewożenia osób w liczbie przekraczającej liczbę miejsc określoną w dowodzie rejestracyjnym?",
"answers": [
" Tak, o ile liczba ta przekracza liczbę miejsc o co najmniej 3 (z wyjątkami dotyczącymi transportu zbiorowego).",
" Nie, jest to wykroczenie karane jedynie mandatem, bez zatrzymania uprawnień.",
" Tak, za każdą nadprogramową osobę powyżej jednej.",
" Tak, ale tylko w przypadku przewozu dzieci bez fotelików."
],
"correct": 0
},
{
"question": "459d. Kiedy policjant może (fakultatywnie) zatrzymać prawo jazdy za pokwitowaniem?",
"answers": [
" W razie uzasadnionego podejrzenia, że kierowca popełnił przestępstwo lub wykroczenie, za które może być orzeczony zakaz prowadzenia pojazdów.",
" W każdym przypadku nałożenia mandatu karnego powyżej 500 zł.",
" Gdy kierowca nie posiada przy sobie fizycznego dokumentu prawa jazdy (mimo posiadania uprawnień).",
" Gdy kierowca zachowuje się niekulturalnie wobec funkcjonariusza."
],
"correct": 0
},
{
"question": "460. Policjant zatrzymując dowód rejestracyjny nie może zezwolić na dalsze używanie pojazdu (nie może wydać pokwitowania uprawniającego do jazdy), gdy pojazd:",
"answers": [
" Zagraża bezpieczeństwu (w szczególności po wypadku z uszkodzeniem elementów nośnych) lub narusza wymagania ochrony środowiska.",
" Nie posiada ważnych badań technicznych, ale jest w pełni sprawny.",
" Ma nieczytelne tablice rejestracyjne.",
" Został poddany niefachowym przeróbkom wizualnym nie wpływającym na bezpieczeństwo."
],
"correct": 0
},
{
"question": "460a. Na jaki okres policjant może wydać pokwitowanie za zatrzymany dowód rejestracyjny uprawniające do używania pojazdu (jeśli nie ma zagrożenia bezpieczeństwa/środowisk?",
"answers": [
" Na okres do 7 dni.",
" Na okres do 14 dni.",
" Na okres do 24 godzin.",
" Na czas nieokreślony do momentu naprawy usterki."
],
"correct": 0
},
  {
    question: "461. Policjant nieumundurowany jest uprawniony do zatrzymania kierującego pojazdem:",
    answers: [
      " Wyłącznie na obszarze zabudowanym.",
      " Zarówno na obszarze zabudowanym, jak i poza nim, w porze dziennej.",
      " W każdym miejscu, pod warunkiem poruszania się oznakowanym radiowozem.",
      " Wyłącznie poza obszarem zabudowanym, jeżeli używa tarczy do zatrzymywania pojazdów."
    ],
    correct: 0
  },
  {
    question: "461a. Policjant nieumundurowany zatrzymuje pojazd do kontroli drogowej:",
    answers: [
      " Wyłącznie przy użyciu tarczy do zatrzymywania pojazdów (tzw. lizak, a w warunkach niedostatecznej widoczności – latarki z czerwonym światłem.",
      " Przy użyciu tarczy do zatrzymywania pojazdów lub machając ręką.",
      " Wyłącznie przy użyciu latarki z czerwonym światłem, niezależnie od pory dnia.",
      " Poprzez włączenie sygnałów świetlnych w pojeździe prywatnym."
    ],
    correct: 0
  },
  {
    question: "462. Policjant zatrzymując dowód rejestracyjny NIE dopuszcza pojazdu do dalszej jazdy (nie wydaje pokwitowania umożliwiającego jazdę), gdy stwierdzi:",
    answers: [
      " Zagrożenie bezpieczeństwa lub naruszenie wymagań ochrony środowiska.",
      " Brak aktualnych badań technicznych, mimo że pojazd jest w pełni sprawny.",
      " Że dowód rejestracyjny jest zniszczony w stopniu powodującym jego nieczytelność.",
      " Brak ważnej polisy OC w przypadku pojazdu zarejestrowanego w kraju UE."
    ],
    correct: 0
  },
  {
    question: "462a. Na jaki okres policjant może wydać pokwitowanie uprawniające do używania pojazdu po zatrzymaniu dowodu rejestracyjnego (np. za brak badań technicznych lub usterkę niezagrażającą bezpieczeństwu)?",
    answers: [
      " Na okres do 7 dni.",
      " Na okres do 14 dni.",
      " Na okres do 24 godzin.",
      " Na okres do 30 dni."
    ],
    correct: 0
  },
  {
    question: "463. Pojazd może być unieruchomiony przez zastosowanie urządzenia do blokowania kół w przypadku:",
    answers: [
      " Pozostawienia go w miejscu, gdzie jest to zabronione, lecz nieutrudniającego ruchu lub niezagrażającego bezpieczeństwu.",
      " Pozostawienia go w miejscu zabronionym, jeżeli utrudnia ruch lub zagraża bezpieczeństwu.",
      " Zaparkowania w miejscu przeznaczonym dla osób niepełnosprawnych przez osobę nieuprawnioną (wówczas obligatoryjnie lawet.",
      " Kierowania pojazdem pomimo braku uprawnień."
    ],
    correct: 0
  },
  {
    question: "463a. W jakim przypadku pojazd jest usuwany z drogi na koszt właściciela (odholowywany), a nie blokowany?",
    answers: [
      " Gdy jest pozostawiony w miejscu, gdzie jest to zabronione i utrudnia ruch lub w inny sposób zagraża bezpieczeństwu.",
      " Gdy kierujący przekroczył dopuszczalną prędkość o więcej niż 50 km/h.",
      " Gdy pojazd jest zaparkowany w strefie płatnego parkowania bez uiszczenia opłaty.",
      " Gdy kierujący nie posiada przy sobie dowodu rejestracyjnego."
    ],
    correct: 0
  },
  {
    question: "464. Do podstawowych zadań Policji należy m.in.:",
    answers: [
      " Ochrona życia i zdrowia ludzi oraz mienia przed bezprawnymi zamachami naruszającymi te dobra.",
      " Wydawanie wyroków w sprawach o wykroczenia w trybie nakazowym.",
      " Ochrona granicy państwowej Rzeczypospolitej Polskiej.",
      " Prowadzenie rejestru wszystkich obywateli RP."
    ],
    correct: 0
  },
  {
    question: "464a. Jednym z zadań Policji jest prowadzenie działań kontrterrorystycznych w rozumieniu ustawy o:",
    answers: [
      " Działaniach antyterrorystycznych.",
      " Zarządzaniu kryzysowym.",
      " Stanach nadzwyczajnych.",
      " Bezpieczeństwie imprez masowych."
    ],
    correct: 0
  },
  {
    question: "464b. Do zadań Policji należy ochrona obiektów stanowiących siedziby członków Rady Ministrów, z wyłączeniem obiektów służących:",
    answers: [
      " Ministrowi Obrony Narodowej i Ministrowi Sprawiedliwości.",
      " Ministrowi Spraw Wewnętrznych i Administracji.",
      " Ministrowi Spraw Zagranicznych.",
      " Prezesowi Rady Ministrów."
    ],
    correct: 0
  },
  {
    question: "464c. Do zadań Policji należy nadzór nad:",
    answers: [
      " Specjalistycznymi uzbrojonymi formacjami ochronnymi w zakresie określonym w odrębnych przepisach.",
      " Strażami gminnymi i miejskimi w zakresie spraw porządkowych.",
      " Ochotniczymi Strażami Pożarnymi.",
      " Działalnością detektywistyczną w sprawach cywilnych."
    ],
    correct: 0
  },
  {
    question: "464d. Policja współdziała z policjami innych państw oraz organami UE na podstawie:",
    answers: [
      " Umów i porozumień międzynarodowych oraz odrębnych przepisów.",
      " Wyłącznie ustnych uzgodnień Komendanta Głównego Policji.",
      " Decyzji administracyjnych wydawanych przez wojewodów.",
      " Rozporządzeń porządkowych władz lokalnych."
    ],
    correct: 0
  },
  {
    question: "465. Policjant w związku z wykonywaniem czynności kontroli ruchu drogowego może m.in.:",
    answers: [
      " Legitymować uczestnika ruchu, wydawać mu wiążące polecenia, sprawdzać dokumenty i stan techniczny pojazdu oraz weryfikować dane o pojeździe w centralnej ewidencji pojazdów.",
      " Dokonywać wpisów w dowodzie rejestracyjnym przedłużających ważność badań technicznych pojazdu.",
      " Pobierać na miejscu kontroli podatek od środków transportowych w formie gotówkowej.",
      " Wydawać licencje na wykonywanie transportu drogowego taksówką."
    ],
    correct: 0
  },
  {
    question: "465a. Czy policjant podczas kontroli drogowej ma prawo do ingerencji we wskazania drogomierza?",
    answers: [
      " Tak, ma prawo do odczytu wskazań drogomierza pojazdu, pojazdu holowanego oraz przewożonego wraz z jednostką miary.",
      " Nie, odczytu drogomierza może dokonać tylko diagnosta na stacji kontroli pojazdów.",
      " Tak, ale tylko w przypadku uzasadnionego podejrzenia, że licznik został cofnięty.",
      " Nie, policjant jedynie weryfikuje wpis w systemie CEPiK, nie sprawdzając fizycznie licznika."
    ],
    correct: 0
  },
  {
    question: "465b. W jakich sytuacjach policjant ma prawo uniemożliwić kierowanie pojazdem (zgodnie z art. 129 ust. 2 pkt 8)?",
    answers: [
      " Gdy kierujący znajduje się w stanie nietrzeźwości (lub po użyciu alkoholu/środka podobnego) albo nie posiada wymaganych dokumentów uprawniających do kierowania.",
      " Gdy kierujący nie posiada przy sobie dowodu osobistego, mimo ustalonej tożsamości.",
      " Gdy pojazd jest zabrudzony w stopniu utrudniającym określenie jego koloru.",
      " Gdy kierujący odmawia przyjęcia mandatu karnego."
    ],
    correct: 0
  },
  {
    question: "465c. Kiedy policjant może uniemożliwić korzystanie z pojazdu ze względów technicznych?",
    answers: [
      " Gdy stan techniczny, ładunek, masa lub nacisk osi zagrażają bezpieczeństwu lub porządkowi ruchu, powodują uszkodzenie drogi albo naruszają wymagania ochrony środowiska.",
      " Wyłącznie wtedy, gdy pojazd nie posiada aktualnych badań technicznych, niezależnie od jego faktycznego stanu.",
      " Gdy w pojeździe nie działa klimatyzacja lub ogrzewanie.",
      " Gdy opony nie zostały wymienione na zimowe w okresie od 1 listopada do 1 marca."
    ],
    correct: 0
  },
  {
    question: "465d. Jakie uprawnienia posiada policjant w zakresie kontroli transportu odpadów?",
    answers: [
      " Ma prawo do kontroli transportu odpadów oraz zrywania plomb celem fizycznej kontroli przewożonych odpadów.",
      " Może jedynie sprawdzić dokumenty przewozowe, bez prawa fizycznej ingerencji w ładunek.",
      " Ma prawo kontrolować odpady tylko w obecności inspektora ochrony środowiska.",
      " Nie posiada uprawnień do kontroli odpadów; jest to zadanie wyłączne Inspekcji Transportu Drogowego."
    ],
    correct: 0
  },
  {
    question: "465e. Co może zrobić policjant, jeżeli ma uzasadnione i poważne zastrzeżenia co do kwalifikacji kierowcy?",
    answers: [
      " Wystąpić do starosty z wnioskiem o skierowanie kierowcy na egzamin sprawdzający kwalifikacje.",
      " Unieważnić prawo jazdy na miejscu kontroli i zniszczyć dokument.",
      " Nakazać kierowcy ponowne odbycie pełnego kursu na prawo jazdy.",
      " Zawiesić uprawnienia kierowcy na okres 3 miesięcy w trybie administracyjnym."
    ],
    correct: 0
  },
  {
    question: "465f. Policjant ma prawo wystąpić z wnioskiem o ocenę stanu zdrowia kierującego pojazdem:",
    answers: [
      " W uzasadnionym przypadku, jeśli istnieją uzasadnione wątpliwości co do jego zdolności do kierowania.",
      " Tylko jeśli kierowca ukończył 65. rok życia.",
      " Wyłącznie po spowodowaniu przez kierowcę wypadku, gdzie jest ranny lub zabity.",
      " Zawsze, gdy kierowca nosi okulary."
    ],
    correct: 0
  },
  {
    question: "466. Policjant w związku z wykonywaniem czynności kontroli ruchu drogowego jest uprawniony do uniemożliwienia kierowania pojazdem osobie:",
    answers: [
      " Znajdującej się w stanie nietrzeźwości lub w stanie po użyciu alkoholu albo środka działającego podobnie do alkoholu.",
      " Która przekroczyła dozwoloną prędkość o mniej niż 10 km/h.",
      " Która nie posiada przy sobie okularów przeciwsłonecznych w słoneczny dzień.",
      " Która spożywa posiłek w trakcie postoju na parkingu."
    ],
    correct: 0
  },
  {
    question: "466a. Policjant uniemożliwia korzystanie z pojazdu, jeżeli jego stan techniczny, ładunek, masa lub nacisk osi:",
    answers: [
      " Zagrażają bezpieczeństwu lub porządkowi ruchu, powodują uszkodzenie drogi albo naruszają wymagania ochrony środowiska.",
      " Powodują nadmierne zużycie paliwa, nie przekraczając jednak norm spalania.",
      " Są niezgodne z zaleceniami producenta, ale nie zagrażają bezpieczeństwu.",
      " Powodują dyskomfort akustyczny pasażerów wewnątrz pojazdu."
    ],
    correct: 0
  },
  {
    question: "466b. W jakiej sytuacji policjant uniemożliwi korzystanie z pojazdu zarejestrowanego w kraju niebędącym państwem członkowskim UE?",
    answers: [
      " Jeżeli kierujący nie okazał dokumentu potwierdzającego zawarcie umowy obowiązkowego ubezpieczenia OC lub dowodu opłacenia składki (Zielona Karta/ubezpieczenie graniczne).",
      " Jeżeli pojazd nie posiada polskiego godła na tablicy rejestracyjnej.",
      " Jeżeli kierujący nie posiada przy sobie mapy drogowej Polski.",
      " Jeżeli w pojeździe brakuje gaśnicy, mimo że w kraju rejestracji nie jest wymagana (Konwencja Wiedeńsk."
    ],
    correct: 0
  },
  {
    question: "467. Kontrolę ruchu drogowego oprócz Policji może przeprowadzać również:",
    answers: [
      " Funkcjonariusz Straży Granicznej, Służby Celno-Skarbowej oraz inspektor Inspekcji Ochrony Środowiska.",
      " Pracownik ochrony mienia posiadający licencję drugiego stopnia.",
      " Strażak Państwowej Straży Pożarnej, którego jednostka należy do systemu KSRG.",
      " Każdy urzędnik państwowy posiadający legitymację służbową."
    ],
    correct: 0
  },
  {
    question: "467a. Czy funkcjonariusz Straży Leśnej lub Straży Parku ma uprawnienia do kontroli ruchu drogowego?",
    answers: [
      " Tak, na terenie lasów lub parków narodowych w zakresie określonym w ustawie.",
      " Nie, nigdy nie posiadają takich uprawnień.",
      " Tak, ale tylko w asyście policjanta.",
      " Tak, na wszystkich drogach publicznych w kraju."
    ],
    correct: 0
  },
  {
    question: "468. Pojazd może być usunięty z drogi na koszt właściciela (jeśli nie ma możliwości zabezpieczenia go w inny sposó, w przypadku gdy kierowała nim osoba:",
    answers: [
      " Znajdująca się w stanie nietrzeźwości (lub po użyciu alkoholu/środka podobnego) albo nieposiadająca przy sobie dokumentów uprawniających do kierowania lub używania pojazdu.",
      " Która przekroczyła prędkość o 20 km/h.",
      " Która nie zapięła pasów bezpieczeństwa.",
      " Która korzystała z telefonu komórkowego podczas jazdy."
    ],
    correct: 0
  },
  {
    question: "469a. Pojazd może być usunięty z drogi na koszt właściciela (jeśli nie ma możliwości zabezpieczenia go w inny sposó, w przypadku gdy jego stan techniczny:",
    answers: [
      " Zagraża bezpieczeństwu ruchu drogowego, powoduje uszkodzenie drogi albo narusza wymagania ochrony środowiska.",
      " Wskazuje na brak płynu do spryskiwaczy.",
      " Obejmuje pęknięcie zderzaka, które nie posiada ostrych krawędzi.",
      " Świadczy o niesprawnym radioodtwarzaczu."
    ],
    correct: 0
  },
  {
    question: "469b. Pojazd jest usuwany z drogi na koszt właściciela (obligatoryjnie) w przypadku:",
    answers: [
      " Pozostawienia go w miejscu, gdzie jest to zabronione i utrudnia ruch lub w inny sposób zagraża bezpieczeństwu.",
      " Pozostawienia go w miejscu płatnego parkowania bez uiszczenia opłaty.",
      " Przekroczenia terminu badania technicznego o jeden dzień.",
      " Braku trójkąta ostrzegawczego w wyposażeniu."
    ],
    correct: 0
  },
  {
    question: "470. Do pojazdu Policji uczestnik ruchu może być wpuszczony w razie konieczności poddania go badaniu w celu ustalenia zawartości w organizmie alkoholu:",
    answers: [
      " Jeżeli wykonanie tej czynności w innych warunkach byłoby niemożliwe lub mogłoby zakłócić porządek.",
      " Zawsze, na każde żądanie osoby kontrolowanej.",
      " Wyłącznie w porze nocnej, w dzień badanie wykonuje się na zewnątrz.",
      " Tylko wtedy, gdy kierowca przyznaje się do spożycia alkoholu."
    ],
    correct: 0
  },
  {
    question: "470a. Czy uczestnik ruchu może zostać wpuszczony do pojazdu Policji w celu umożliwienia uiszczenia grzywny nałożonej mandatem karnym?",
    answers: [
      " Tak, za pomocą karty płatniczej lub innego instrumentu płatniczego w formie bezgotówkowej.",
      " Nie, płatności dokonuje się wyłącznie na poczcie.",
      " Tak, ale tylko płatności gotówkowej.",
      " Nie, terminale płatnicze nie mogą znajdować się w radiowozach."
    ],
    correct: 0
  },
  {
    question: "470b. Do pojazdu Policji uczestnik ruchu może być wpuszczony w razie konieczności okazania:",
    answers: [
      " Przebiegu zarejestrowanego wykroczenia (wideorejestrator).",
      " Zdjęć z wakacji funkcjonariusza.",
      " Wyposażenia służbowego radiowozu.",
      " Mapy okolicy w systemie nawigacji policyjnej."
    ],
    correct: 0
  },
  {
    question: "471. Usterki stwierdzone podczas drogowej kontroli technicznej pojazdu dzielą się na kategorie. Usterki bez znaczącego wpływu na bezpieczeństwo lub środowisko, niepowodujące ograniczenia w używaniu pojazdu to:",
    answers: [
      " Usterki drobne.",
      " Usterki poważne.",
      " Usterki niebezpieczne.",
      " Usterki dopuszczalne."
    ],
    correct: 0
  },
  {
    question: "471a. Usterki mogące zagrażać bezpieczeństwu lub środowisku, dające podstawę do ograniczenia dalszego używania pojazdu i określenia warunków tego używania to:",
    answers: [
      " Usterki poważne.",
      " Usterki drobne.",
      " Usterki krytyczne.",
      " Usterki eliminujące."
    ],
    correct: 0
  },
  {
    question: "471b. Usterki powodujące bezpośrednie zagrożenie dla bezpieczeństwa lub środowiska w stopniu uniemożliwiającym używanie pojazdu (niedopuszczenie do dalszej jazdy) to:",
    answers: [
      " Usterki niebezpieczne.",
      " Usterki poważne.",
      " Usterki istotne.",
      " Usterki techniczne."
    ],
    correct: 0
  },
  {
    question: "472. Kontrolujący może kierować kontrolowanym pojazdem w zakresie posiadanych uprawnień, jeżeli jest to niezbędne dla:",
    answers: [
      " Dokonania sprawdzenia stanu technicznego (np. hamulców, masy) lub sprowadzenia pojazdu w bezpieczne miejsce (gdy zatrzymany w złym miejscu lub kierowca nietrzeźwy).",
      " Przetestowania osiągów silnika na autostradzie.",
      " Odwiezienia kierującego do miejsca zamieszkania w ramach przysługi.",
      " Przestawienia pojazdu w miejsce, gdzie kierujący uniknie opłaty parkingowej."
    ],
    correct: 0
  },
  {
    question: "473. Zgodnie z rozporządzeniem MSWiA, policjanci noszą dystynkcje i znaki identyfikacyjne:",
    answers: [
      " Na ubiorach umundurowania oraz na nakryciach głowy.",
      " Wyłącznie na kurtkach służbowych.",
      " Tylko na pagonach koszuli.",
      " Na kamizelkach odblaskowych, ale nie na mundurze wyjściowym."
    ],
    correct: 0
  },
  {
    question: "474. Policja ma prawo przy zachowaniu niezbędnych procedur opisanych w ustawie o Policji stosować kontrolę operacyjną w celu:",
    answers: [
      " Zapobieżenia, wykrycia, ustalenia sprawców, a także uzyskania i utrwalenia dowodów, ściganych z oskarżenia publicznego, umyślnych przestępstw.",
      " Wykrywania wykroczeń drogowych oraz egzekwowania mandatów karnych.",
      " Prowadzenia postępowań w sprawach o rozwód i podział majątku.",
      " Inwigilacji obywateli bez uzasadnionego podejrzenia popełnienia przestępstwa, w celach statystycznych."
    ],
    correct: 0
  },
  {
    question: "475. Udzielenie informacji o prowadzonych czynnościach operacyjno-rozpoznawczych oraz o stosowanych środkach i metodach ich realizacji może nastąpić m.in.:",
    answers: [
      " W przypadku gdy istnieje uzasadnione podejrzenie popełnienia przestępstwa ściganego z oskarżenia publicznego w związku z wykonywaniem tych czynności.",
      " Na każdy pisemny wniosek rodziny osoby objętej czynnościami.",
      " W przypadku zainteresowania mediów daną sprawą, za zgodą rzecznika prasowego.",
      " Zawsze po zakończeniu czynności, w ramach dostępu do informacji publicznej."
    ],
    correct: 0
  },
  {
    question: "475a. Dzielenie informacji o czynnościach operacyjno-rozpoznawczych może nastąpić również w związku ze współpracą prowadzoną z:",
    answers: [
      " Innymi organami, służbami lub instytucjami państwowymi do tego uprawnionymi",
      " Agencjami detektywistycznymi posiadającymi licencję MSWiA.",
      " Firmami ubezpieczeniowymi w zakresie likwidacji szkód.",
      " Organizacjami pozarządowymi zajmującymi się prawami człowieka."
    ],
    correct: 0
  },
  {
    question: "476. Osobę przyjętą do służby w Policji mianuje się policjantem w służbie przygotowawczej na okres:",
    answers: [
      " 3 lat.",
      " 1 roku.",
      " 2 lat.",
      " 5 lat."
    ],
    correct: 0
  },
  {
    question: "476a. W przypadkach zasługujących na szczególne uwzględnienie przełożony (Komendant Główny lub Wojewódzki) może skrócić okres służby przygotowawczej policjanta albo zwolnić go z odbywania tej służby, jednak okres ten nie może być krótszy niż:",
    answers: [
      " Nie określa się minimalnego okresu.",
      " 1 rok.",
      " 18 miesięcy.",
      " 6 miesięcy."
    ],
    correct: 0
  },
  {
    question: "476b. Po upływie okresu służby przygotowawczej policjanta mianuje się na stałe, pod warunkiem:",
    answers: [
      " Uzyskania pozytywnej opinii służbowej.",
      " Ukończenia 30. roku życia.",
      " Posiadania wyższego wykształcenia magisterskiego.",
      " Zaliczenia testu sprawności fizycznej z oceną przynajmniej dobrą."
    ],
    correct: 0
  },
  {
    question: "477. W korpusie oficerów młodszych Policji najniższym stopniem jest:",
    answers: [
      " Podkomisarz.",
      " Aspirant sztabowy.",
      " Nadkomisarz.",
      " Podinspektor."
    ],
    correct: 0
  },
  {
    question: "477a. Który z poniższych stopni należy do korpusu aspirantów Policji?",
    answers: [
      " Młodszy aspirant.",
      " Sierżant sztabowy.",
      " Podkomisarz.",
      " Starszy posterunkowy."
    ],
    correct: 0
  },
  {
    question: "477b. Najwyższym stopniem w korpusie podoficerów Policji jest:",
    answers: [
      " Sierżant sztabowy.",
      " Starszy sierżant.",
      " Młodszy aspirant.",
      " Starszy aspirant."
    ],
    correct: 0
  },
  {
    question: "478. Środkami przymusu bezpośredniego są m.in.:",
    answers: [
      " Siła fizyczna, kajdanki, pałka służbowa, pies służbowy.",
      " Broń palna bojowa (pistolety, karabinki).",
      " Groźba użycia broni palnej oraz strzał ostrzegawczy.",
      " Przymus psychiczny oraz szantaż emocjonalny."
    ],
    correct: 0
  },
  {
    question: "478a. Czy wodne środki obezwładniające (armatki wodne) są środkiem przymusu bezpośredniego?",
    answers: [
      " Tak, bezwarunkowo.",
      " Nie, są środkiem technicznym wsparcia.",
      " Tak, ale tylko w stanie wyjątkowym.",
      " Nie, zostały wycofane z użycia."
    ],
    correct: 0
  },
  {
    question: "478b. Do środków przymusu bezpośredniego zaliczamy środki pirotechniczne o właściwościach:",
    answers: [
      " Ogłuszających lub olśniewających.",
      " Zapalających i burzących.",
      " Wyłącznie dymotwórczych (zasłaniających).",
      " Trujących i paraliżujących układ nerwowy."
    ],
    correct: 0
  },
  {
    question: "478c. Środkami przymusu bezpośredniego są m.in.:",
    answers: [
      " Chemiczne środki obezwładniające, Taser, pociski niepenetracyjne.",
      " Broń palna bojowa (pistolety, karabinki).",
      " Groźba użycia broni palnej oraz strzał ostrzegawczy.",
      " Przymus psychiczny oraz szantaż emocjonalny."
    ],
    correct: 0
  },
  {
    question: "479. Kontrolę nad uzyskiwaniem przez Policję danych telekomunikacyjnych, pocztowych lub internetowych sprawuje:",
    answers: [
      " Właściwy sąd okręgowy.",
      " Prokurator Rejonowy nadzorujący dane postępowanie.",
      " Prezes Urzędu Komunikacji Elektronicznej.",
      " Minister Spraw Wewnętrznych i Administracji."
    ],
    correct: 0
  },
  {
    question: "480. W celu zapobiegania lub wykrywania przestępstw Policja może uzyskiwać dane niestanowiące treści przekazu, czyli tzw.:",
    answers: [
      " Dane telekomunikacyjne, pocztowe lub internetowe.",
      " Treść rozmów telefonicznych i wiadomości SMS.",
      " Treść listów i przesyłek kurierskich.",
      " Zapisy wideo z prywatnych kamer wewnątrz mieszkań."
    ],
    correct: 0
  },
  {
    question: "481. Przedmioty wydane lub znalezione w czasie przeszukania należy:",
    answers: [
      " Po dokonaniu oględzin, sporządzeniu spisu i opisu zabrać albo oddać na przechowanie osobie godnej zaufania z zaznaczeniem obowiązku przedstawienia na każde żądanie.",
      " Natychmiast zniszczyć, jeżeli nie przedstawiają wartości handlowej.",
      " Przekazać na licytację komorniczą bez sporządzania protokołu.",
      " Pozostawić na miejscu bez żadnego zabezpieczenia i opisu."
    ],
    correct: 0
  },
  {
    question: "482. Jeżeli zatrzymanie rzeczy lub przeszukanie nastąpiło bez uprzedniego polecenia sądu lub prokuratora (tzw. tryb na legitymację), a w ciągu 7 dni nie nastąpiło zatwierdzenie tej czynności:",
    answers: [
      " Należy niezwłocznie zwrócić zatrzymane rzeczy osobie uprawnionej, chyba że nastąpiło dobrowolne wydanie, a osoba ta nie złożyła wniosku o doręczenie postanowienia.",
      " Rzeczy przepadają na rzecz Skarbu Państwa.",
      " Policja może zatrzymać rzeczy na kolejne 30 dni w celu wyjaśnienia sprawy.",
      " Należy wystąpić do sądu o zgodę na zniszczenie rzeczy."
    ],
    correct: 0
  },
  {
    question: "483. Przeszukania zamieszkałych pomieszczeń można dokonać w porze nocnej (22:00–6:00):",
    answers: [
      " Tylko w wypadkach niecierpiących zwłoki.",
      " W każdym przypadku, gdy policjant uzna to za stosowne.",
      " Wyłącznie za pisemną zgodą właściciela mieszkania.",
      " Nigdy, prawo zabrania przeszukań w nocy."
    ],
    correct: 0
  },
  {
    question: "483a. Przeszukanie rozpoczęte za dnia można prowadzić nadal w porze nocnej:",
    answers: [
      " Tak.",
      " Nie, należy je przerwać o godzinie 22:00 i wznowić o 6:00.",
      " Tak, ale tylko za zgodą prokuratora.",
      " Nie, chyba że właściciel wyrazi na to zgodę."
    ],
    correct: 0
  },
  {
    question: "484. Ujęcie osoby na gorącym uczynku przestępstwa lub w pościgu podjętym bezpośrednio po jego popełnieniu przez osobę niebędącą policjantem (np. ochroniarza, świadk to:",
    answers: [
      " Ujęcie obywatelskie.",
      " Zatrzymanie procesowe.",
      " Zatrzymanie prewencyjne.",
      " Aresztowanie tymczasowe."
    ],
    correct: 0
  },
  {
    question: "484a. Osobę ujętą w trybie ujęcia obywatelskiego należy:",
    answers: [
      " Niezwłocznie oddać w ręce Policji.",
      " Przesłuchać i spisać jej dane personalne przed wezwaniem Policji.",
      " Przetrzymać w zamknięciu do czasu, aż przyzna się do winy.",
      " Ukarać grzywną na miejscu zdarzenia."
    ],
    correct: 0
  },
  {
    question: "485. W wypadkach niecierpiących zwłoki, jeżeli postanowienie sądu lub prokuratora nie mogło zostać wydane, dokumentem uprawniającym policjanta do czynności przeszukania jest:",
    answers: [
      " Nakaz kierownika jednostki lub legitymacja służbowa, po czym należy niezwłocznie zwrócić się do sądu lub prokuratora o zatwierdzenie przeszukania.",
      " Wyłącznie ustne polecenie dyżurnego jednostki Policji.",
      " Pisemna zgoda właściciela przeszukiwanego pomieszczenia lub osoby je użytkującej.",
      " Notatka urzędowa sporządzona przed przystąpieniem do czynności."
    ],
    correct: 0
  },
  {
    question: "486. Osobę zatrzymaną za popełnione przestępstwo należy natychmiast zwolnić, jeśli nie została przekazana do dyspozycji sądu z wnioskiem o zastosowanie tymczasowego aresztowania w ciągu:",
    answers: [
      " 48 godzin od chwili zatrzymania.",
      " 24 godzin od chwili zatrzymania.",
      " 72 godzin od chwili zatrzymania.",
      " 14 dni od chwili zatrzymania."
    ],
    correct: 0
  },
  {
    question: "486a. Osobę zatrzymaną należy zwolnić, jeżeli w ciągu 24 godzin od przekazania jej do dyspozycji sądu:",
    answers: [
      " Nie doręczono jej postanowienia o zastosowaniu tymczasowego aresztowania.",
      " Sąd nie wyznaczył terminu rozprawy głównej.",
      " Nie przesłuchano jej w charakterze świadka koronnego.",
      " Prokurator nie wniósł aktu oskarżenia."
    ],
    correct: 0
  },
  {
    question: "487. W jednostkach organizacyjnych Policji wprowadza się rozkład czasu służby:",
    answers: [
      " Zmianowy (na stanowiskach wymagających służby zmianowej lub ciągłej) oraz podstawowy (na pozostałych stanowiskach).",
      " Wyłącznie zmianowy w systemie 12/24.",
      " Biurowy (od 7:30 do 15:30) oraz operacyjny (nienormowany).",
      " Dzienny i nocny."
    ],
    correct: 0
  },
  {
    question: "488. W korpusie oficerów młodszych Policji występują następujące stopnie służbowe:",
    answers: [
      " Podkomisarz, komisarz, nadkomisarz.",
      " Podinspektor, młodszy inspektor, inspektor.",
      " Aspirant, starszy aspirant, aspirant sztabowy.",
      " Podporucznik, porucznik, kapitan."
    ],
    correct: 0
  },
  {
    question: "489. W granicach swych zadań Policja wykonuje czynności m.in.:",
    answers: [
      " Operacyjno-rozpoznawcze, dochodzeniowo-śledcze i administracyjno-porządkowe.",
      " Sądowe, penitencjarne i resocjalizacyjne.",
      " Wywiadowcze, kontrwywiadowcze i dyplomatyczne.",
      " Legislacyjne, wykonawcze i sądownicze."
    ],
    correct: 0
  },
  {
    question: "490. Policja wykonuje czynności operacyjno-rozpoznawcze m.in. w celu zapobieżenia, wykrycia, ustalenia sprawców oraz uzyskania dowodów:",
    answers: [
      " Umyślnych przestępstw ściganych z oskarżenia publicznego.",
      " Wszystkich wykroczeń drogowych i porządkowych.",
      " Spraw cywilnych o podział majątku i odszkodowania.",
      " Przestępstw ściganych wyłącznie z oskarżenia prywatnego."
    ],
    correct: 0
  },
  {
    question: "491. Kto może zarządzić kontrolę operacyjną (podsłuch) w drodze postanowienia?",
    answers: [
      " Sąd Okręgowy.",
      " Prokurator Rejonowy.",
      " Komendant Główny Policji.",
      " Minister Sprawiedliwości."
    ],
    correct: 0
  },
  {
    question: "491a. Kto składa wniosek o zarządzenie kontroli operacyjnej w przypadku spraw prowadzonych przez Komendę Wojewódzką Policji?",
    answers: [
      " Komendant Wojewódzki Policji po uzyskaniu pisemnej zgody Prokuratora Okręgowego.",
      " Komendant Główny Policji po uzyskaniu zgody Ministra Spraw Wewnętrznych.",
      " Naczelnik Wydziału Kryminalnego KWP samodzielnie.",
      " Prokurator Regionalny bez wniosku Policji."
    ],
    correct: 0
  },
  {
    question: "491b. Kto składa wniosek o zarządzenie kontroli operacyjnej w przypadku spraw prowadzonych przez CBŚP?",
    answers: [
      " Komendant CBŚP po uzyskaniu pisemnej zgody Prokuratora Generalnego.",
      " Komendant Wojewódzki Policji właściwy dla miejsca działania.",
      " Dyrektor biura wywiadu kryminalnego KGP.",
      " Sędzia penitencjarny."
    ],
    correct: 0
  },
  {
    question: "492. Kto nie popełnia przestępstwa, wykonując czynności związane z zakupem kontrolowanym lub niejawnym nadzorowaniem (przesyłki/przedmiotu)?",
    answers: [
      " Ten, kto jest do tego uprawniony i wykonuje zgodnie z prawem czynności.",
      " Każdy obywatel działający w stanie wyższej konieczności.",
      " Wyłącznie funkcjonariusz ABW, policjanci nie mają takiego immunitetu.",
      " Tylko prokurator nadzorujący śledztwo."
    ],
    correct: 0
  },
  {
    question: "493. Policja przy wykonywaniu swych zadań może korzystać z pomocy osób niebędących policjantami. Ujawnianie danych o osobie udzielającej takiej pomocy w zakresie czynności operacyjno-rozpoznawczych jest:",
    answers: [
      " Zabronione.",
      " Dozwolone za zgodą przełożonego.",
      " Dozwolone, jeśli osoba ta wyrazi na to ustną zgodę.",
      " Obowiązkowe w każdym raporcie rocznym jednostki."
    ],
    correct: 0
  },
  {
    question: "494. W skład Policji wchodzi Policja sądowa oraz m.in.:",
    answers: [
      " Wyższa Szkoła Policji, ośrodki szkolenia, szkoły policyjne, wyodrębnione oddziały prewencji i instytuty badawcze.",
      " Straż Marszałkowska i Służba Ochrony Państwa.",
      " Straże Gminne i Miejskie.",
      " Agencje ochrony mienia i osób."
    ],
    correct: 0
  },
  {
    question: "495. W jakim akcie prawnym zapisane są przypadki użycia środków przymusu bezpośredniego i broni palnej?",
    answers: [
      " W Ustawie z dnia 24 maja 2013 r. o środkach przymusu bezpośredniego i broni palnej.",
      " W Kodeksie Karnym z 1997 roku.",
      " W Rozporządzeniu Rady Ministrów w sprawie postępowania przy wykonywaniu niektórych uprawnień policjantów.",
      " W Ustawie o Policji z 1990 roku (w całości, bez odrębnej ustawy)."
    ],
    correct: 0
  },
  {
    question: "496. W jakim akcie prawnym zapisane są „Zasady etyki zawodowej policjanta”?",
    answers: [
      " W Zarządzeniu nr 805 Komendanta Głównego Policji z dnia 31 grudnia 2003 r.",
      " W Konstytucji Rzeczypospolitej Polskiej.",
      " W Ustawie o służbie cywilnej.",
      " W Kodeksie Etyki Służb Mundurowych uchwalonym przez Sejm."
    ],
    correct: 0
  },
  {
    question: "497. Do podstawowych zadań Policji należy m.in. ochrona życia i zdrowia ludzi oraz:",
    answers: [
      " Mienia przed bezprawnymi zamachami naruszającymi te dobra.",
      " Interesów politycznych partii rządzącej.",
      " Wyłącznie mienia należącego do Skarbu Państwa.",
      " Dóbr osobistych funkcjonariuszy publicznych w procesach cywilnych."
    ],
    correct: 0
  },
  {
    question: "497a. Do zadań Policji w zakresie bezpieczeństwa i porządku publicznego należy zapewnienie spokoju:",
    answers: [
      " W miejscach publicznych oraz w środkach publicznego transportu i komunikacji publicznej, w ruchu drogowym i na wodach przeznaczonych do powszechnego korzystania.",
      " Wyłącznie na terenie zakładów pracy chronionej.",
      " W domach prywatnych, nawet bez zgłoszenia interwencji przez mieszkańców.",
      " Tylko w strefach zamieszkania i na drogach wewnętrznych."
    ],
    correct: 0
  },
  {
    question: "497b. Do zadań Policji należy prowadzenie działań kontrterrorystycznych w rozumieniu ustawy o:",
    answers: [
      " Działaniach antyterrorystycznych.",
      " Zarządzaniu kryzysowym i obronie cywilnej.",
      " Stanie wojennym oraz o kompetencjach Naczelnego Dowódcy Sił Zbrojnych.",
      " Agencji Bezpieczeństwa Wewnętrznego oraz Agencji Wywiadu."
    ],
    correct: 0
  },
  {
    question: "497c. Do zadań Policji należy ochrona obiektów stanowiących siedziby członków Rady Ministrów, z wyłączeniem obiektów służących:",
    answers: [
      " Ministrowi Obrony Narodowej i Ministrowi Sprawiedliwości.",
      " Ministrowi Spraw Wewnętrznych i Administracji.",
      " Ministrowi Finansów oraz Ministrowi Aktywów Państwowych.",
      " Prezesowi Rady Ministrów (Kancelarii Premier."
    ],
    correct: 0
  },
  {
    question: "497d. Policja sprawuje nadzór nad:",
    answers: [
      " Specjalistycznymi uzbrojonymi formacjami ochronnymi w zakresie określonym w odrębnych przepisach.",
      " Strażami gminnymi i miejskimi w zakresie ich budżetowania.",
      " Ochotniczymi Strażami Pożarnymi w zakresie taktyki gaśniczej.",
      " Prywatnymi detektywami w zakresie prowadzonych przez nich spraw rozwodowych."
    ],
    correct: 0
  },
  {
    question: "497e. Do zadań Policji należy prowadzenie zbiorów danych zawierających informacje o:",
    answers: [
      " Odciskach linii papilarnych osób, niezidentyfikowanych śladach linii papilarnych z miejsc przestępstw oraz o wynikach analizy DNA.",
      " Historii rachunków bankowych wszystkich obywateli RP.",
      " Poglądach politycznych i wyznaniu osób podejrzanych.",
      " Wszystkich receptach lekarskich realizowanych przez apteki."
    ],
    correct: 0
  },
  {
    question: "498. Broni palnej używa się lub wykorzystuje się ją wyłącznie, jeżeli użycie lub wykorzystanie środków przymusu bezpośredniego:",
    answers: [
      " Okazało się niewystarczające do osiągnięcia celów tego użycia lub wykorzystania lub nie jest możliwe ze względu na okoliczności zdarzenia.",
      " Jest zbyt czasochłonne w ocenie policjanta.",
      " Zostało zabronione przez dyżurnego jednostki.",
      " Nie spowoduje trwałego uszczerbku na zdrowiu osoby."
    ],
    correct: 0
  },
  {
    question: "499. Komendanta Wojewódzkiego Policji powołuje i odwołuje:",
    answers: [
      " Minister właściwy do spraw wewnętrznych na wniosek Komendanta Głównego Policji złożony po zasięgnięciu opinii wojewody.",
      " Komendant Główny Policji samodzielnie.",
      " Wojewoda w porozumieniu z Komendantem Głównym Policji.",
      " Prezes Rady Ministrów na wniosek wojewody."
    ],
    correct: 0
  },
  {
    question: "500. Policjanta zwalnia się ze służby w przypadku skazania prawomocnym wyrokiem sądu za:",
    answers: [
      " Przestępstwo lub przestępstwo skarbowe, umyślne, ścigane z oskarżenia publicznego.",
      " Wykroczenie drogowe popełnione w czasie wolnym od służby.",
      " Przestępstwo nieumyślne, jeżeli orzeczono karę grzywny.",
      " Każde przestępstwo, również ścigane z oskarżenia prywatnego."
    ],
    correct: 0
  },
  {
    question: "500a. Obligatoryjne zwolnienie policjanta ze służby następuje w przypadku orzeczenia przez komisję lekarską:",
    answers: [
      " Trwałej niezdolności do służby.",
      " Czasowej niezdolności do służby trwającej powyżej 3 miesięcy.",
      " Konieczności skierowania na rehabilitację leczniczą.",
      " Ograniczonej zdolności do służby na zajmowanym stanowisku."
    ],
    correct: 0
  },
  {
    question: "500b. Policjanta zwalnia się ze służby w przypadku zrzeczenia się obywatelstwa polskiego lub:",
    answers: [
      " Nabycia obywatelstwa innego państwa.",
      " Zawarcia związku małżeńskiego z obywatelem innego państwa.",
      " Wyjazdu na stałe za granicę, bez zrzeczenia się obywatelstwa.",
      " Uzyskania statusu rezydenta w innym kraju Unii Europejskiej."
    ],
    correct: 0
  },
  {
    question: "500c. Policjanta zwalnia się ze służby w przypadku wymierzenia kary dyscyplinarnej:",
    answers: [
      " Wydalenia ze służby.",
      " Ostrzeżenia o niepełnej przydatności do służby.",
      " Wyznaczenia na niższe stanowisko służbowe.",
      " Obniżenia stopnia policyjnego."
    ],
    correct: 0
  },
  {
    question: "500d. Policjanta zwalnia się ze służby w przypadku stwierdzenia w opinii służbowej w okresie służby przygotowawczej:",
    answers: [
      " Nieprzydatności do służby.",
      " Niskiej motywacji do pracy.",
      " Braków w wyszkoleniu strzeleckim, możliwych do uzupełnienia.",
      " Trudności w adaptacji do warunków służby, niewpływających na jej przebieg."
    ],
    correct: 0
  },
  {
    question: "501. Do korpusu oficerów starszych Policji zaliczamy stopnie policyjne w następującym porządku (od najniższego):",
    answers: [
      " Podinspektor, młodszy inspektor, inspektor.",
      " Podkomisarz, komisarz, nadkomisarz.",
      " Aspirant sztabowy, podinspektor, inspektor.",
      " Nadkomisarz, podinspektor, generał inspektor."
    ],
    correct: 0
  },
  {
    question: "502. Kto odpowiada za przebieg i sposób wykonania konwoju?",
    answers: [
      " Dowódca konwoju.",
      " Policjant kierujący pojazdem konwojowym.",
      " Dyżurny jednostki zlecającej konwój.",
      " Najstarszy stopniem policjant wchodzący w skład konwoju."
    ],
    correct: 0
  },
  {
    question: "503. Policjant jest obowiązany nie później niż w terminie 7 dni od zaistnienia zdarzenia, poinformować w pisemnym raporcie drogą służbową przełożonego właściwego w sprawach osobowych m.in. o:",
    answers: [
      " Zmianie lub ustaleniu pisowni nazwiska, zmianie stanu cywilnego, zmianie adresu zamieszkania lub urodzeniu się dziecka.",
      " Planowanym wyjeździe zagranicznym w celach turystycznych do krajów Unii Europejskiej.",
      " Zawarciu każdej umowy cywilnoprawnej o wartości powyżej 1000 zł.",
      " Każdej wizycie lekarskiej, nawet jeśli nie skutkuje ona zwolnieniem lekarskim."
    ],
    correct: 0
  },
  {
    question: "503a. Czy policjant ma obowiązek poinformować przełożonego o wszczęciu postępowania karnego przeciwko członkom jego rodziny?",
    answers: [
      " Tak, przeciwko małżonkowi lub dzieciom pozostającym na jego utrzymaniu.",
      " Nie, tylko o postępowaniach przeciwko sobie.",
      " Tak, ale tylko w przypadku postępowań przeciwko małżonkowi.",
      " Tak, przeciwko wszystkim członkom rodziny wspólnie zamieszkującym (rodzice, rodzeństwo)."
    ],
    correct: 0
  },
  {
    question: "503b. W jakim terminie policjant musi poinformować przełożonego o ukaraniu go za wykroczenie?",
    answers: [
      " Nie później niż w terminie 7 dni od zaistnienia zdarzenia.",
      " Niezwłocznie, nie później niż w ciągu 24 godzin.",
      " W terminie 14 dni od uprawomocnienia się mandatu lub wyroku.",
      " W terminie 30 dni od zaistnienia zdarzenia."
    ],
    correct: 0
  },
  {
    question: "503c. Czy policjant ma obowiązek poinformować o utracie uprawnienia (np. prawa jazdy), które pozostaje w bezpośrednim związku z zajmowanym stanowiskiem?",
    answers: [
      " Tak.",
      " Nie, weryfikacja uprawnień leży po stronie kadr.",
      " Tylko jeśli utrata nastąpiła na skutek przestępstwa.",
      " Tak, ale tylko jeśli utrata jest trwała (dożywotni."
    ],
    correct: 0
  },
  {
    question: "504. Policjant powinien rozliczyć się z otrzymanego wyposażenia oraz obowiązków służbowych m.in. w przypadku zwolnienia ze służby oraz:",
    answers: [
      " Przeniesienia do pełnienia służby w innej miejscowości lub jednostce, delegowania poza granice państwa lub zawieszenia w czynnościach służbowych.",
      " Każdorazowego pójścia na urlop wypoczynkowy trwający dłużej niż 14 dni.",
      " Zwolnienia lekarskiego trwającego krócej niż 30 dni.",
      " Awansu na wyższy stopień służbowy w ramach tej samej jednostki."
    ],
    correct: 0
  },
  {
    question: "504a. Czy policjant musi rozliczyć się z wyposażenia w przypadku udzielenia mu urlopu wychowawczego lub bezpłatnego?",
    answers: [
      " Tak.",
      " Nie, wyposażenie pozostaje w jego depozycie domowym.",
      " Tak, ale tylko z broni służbowej, mundur zachowuje.",
      " Nie, rozliczenie następuje dopiero po powrocie z urlopu."
    ],
    correct: 0
  },
  {
    question: "504b. Czy policjant musi rozliczyć się z wyposażenia w przypadku oddelegowania do pełnienia zadań służbowych poza Policją?",
    answers: [
      " Tak.",
      " Nie, ponieważ nadal pozostaje w stosunku służbowym.",
      " Tak, ale tylko z legitymacji służbowej.",
      " Decyzję podejmuje każdorazowo bezpośredni przełożony."
    ],
    correct: 0
  },
  {
    question: "505. Święto Policji obchodzone jest w rocznicę powołania w 1919 r. Policji Państwowej w II Rzeczypospolitej Polskiej, w dniu:",
    answers: [
      " 24 lipca.",
      " 11 listopada.",
      " 3 maja.",
      " 6 kwietnia."
    ],
    correct: 0
  },
  {
    question: "506. Szczegółowy zakres zadań i zasady organizacji policji sądowej określa:",
    answers: [
      " Minister właściwy do spraw wewnętrznych w porozumieniu z ministrem właściwym do spraw sprawiedliwości (w drodze rozporządzeni.",
      " Komendant Główny Policji w drodze zarządzenia.",
      " Minister Sprawiedliwości samodzielnie w drodze rozporządzenia.",
      " Prezes Rady Ministrów w drodze uchwały."
    ],
    correct: 0
  },
  {
    question: "507. Do korpusu oficerów starszych Policji należą stopnie policyjne:",
    answers: [
      " Podinspektor, młodszy inspektor, inspektor.",
      " Podkomisarz, komisarz, nadkomisarz.",
      " Aspirant sztabowy, podinspektor, inspektor.",
      " Nadinspektor, generalny inspektor."
    ],
    correct: 0
  },
  {
    question: "508. Komendant Główny Policji powoływany i odwoływany jest przez:",
    answers: [
      " Prezesa Rady Ministrów na wniosek ministra właściwego do spraw wewnętrznych.",
      " Prezydenta Rzeczypospolitej Polskiej na wniosek Prezesa Rady Ministrów.",
      " Ministra właściwego do spraw wewnętrznych samodzielnie.",
      " Sejm Rzeczypospolitej Polskiej bezwzględną większością głosów."
    ],
    correct: 0
  },
  {
    question: "509. Policjant nie może podejmować zajęcia zarobkowego poza służbą:",
    answers: [
      " Bez pisemnej zgody przełożonego.",
      " Bez ustnego powiadomienia dyżurnego jednostki.",
      " Pod żadnym warunkiem, ustawa całkowicie tego zabrania.",
      " Może, chyba że jest to praca o charakterze naukowym lub dydaktycznym."
    ],
    correct: 0
  },
  {
    question: "509a. Czy policjant może być członkiem partii politycznej?",
    answers: [
      " Nie, policjant nie może być członkiem partii politycznej.",
      " Tak, ale nie może pełnić w niej funkcji kierowniczych.",
      " Tak, ale członkostwo ulega zawieszeniu na czas służby.",
      " Tak, ustawa o Policji nie reguluje kwestii przynależności partyjnej."
    ],
    correct: 0
  },
  {
    question: "510. Po 8 godzinach służby pełnionej w porze nocnej, podczas zmianowego rozkładu czasu służby policjantowi udziela się co najmniej:",
    answers: [
      " 14 godzin czasu wolnego.",
      " 11 godzin czasu wolnego.",
      " 12 godzin czasu wolnego.",
      " 24 godzin czasu wolnego."
    ],
    correct: 0
  },
  {
    question: "511. Policjantowi przysługuje czas na bezpośrednie przygotowanie do służby i jej zdanie, który wlicza się do czasu służby. Czas ten nie powinien być dłuższy niż:",
    answers: [
      " 30 minut.",
      " 15 minut.",
      " 45 minut.",
      " 60 minut."
    ],
    correct: 0
  },
  {
    question: "512. Do podstawowych zadań Policji należy m.in. ochrona życia i zdrowia ludzi oraz:",
    answers: [
      " Mienia przed bezprawnymi zamachami naruszającymi te dobra.",
      " Interesów partii politycznych.",
      " Wyłącznie mienia państwowego.",
      " Dóbr osobistych celebrytów."
    ],
    correct: 0
  },
  {
    question: "512a. Jednym z zadań Policji jest ochrona bezpieczeństwa i porządku publicznego, w tym zapewnienie spokoju:",
    answers: [
      " W miejscach publicznych, w środkach publicznego transportu, w ruchu drogowym i na wodach przeznaczonych do powszechnego korzystania.",
      " Wyłącznie na terenie jednostek administracji publicznej.",
      " W domach prywatnych, nawet bez zgłoszenia mieszkańców.",
      " Tylko w strefach zamieszkania."
    ],
    correct: 0
  },
  {
    question: "512b. Do zadań Policji należy prowadzenie działań kontrterrorystycznych w rozumieniu ustawy o:",
    answers: [
      " Działaniach antyterrorystycznych.",
      " Stanie wojennym.",
      " Zarządzaniu kryzysowym.",
      " Ochronie informacji niejawnych."
    ],
    correct: 0
  },
  {
    question: "512c. Policja zajmuje się ochroną obiektów stanowiących siedziby członków Rady Ministrów, z wyłączeniem obiektów służących:",
    answers: [
      " Ministrowi Obrony Narodowej i Ministrowi Sprawiedliwości.",
      " Ministrowi Spraw Wewnętrznych i Administracji.",
      " Ministrowi Finansów.",
      " Prezesowi Rady Ministrów."
    ],
    correct: 0
  },
  {
    question: "512d. Do zadań Policji należy prowadzenie zbiorów danych zawierających informacje o:",
    answers: [
      " Odciskach linii papilarnych osób, niezidentyfikowanych śladach linii papilarnych z miejsc przestępstw oraz o wynikach analizy DNA.",
      " Wszystkich transakcjach bankowych obywateli.",
      " Historii chorób wszystkich pacjentów NFZ.",
      " Preferencjach wyborczych obywateli."
    ],
    correct: 0
  },
  {
    question: "513. Centralnym organem administracji rządowej, właściwym w sprawach ochrony bezpieczeństwa ludzi oraz utrzymania bezpieczeństwa i porządku publicznego, jest:",
    answers: [
      " Komendant Główny Policji, podległy ministrowi właściwemu do spraw wewnętrznych.",
      " Komendant Główny Policji, podległy Prezesowi Rady Ministrów.",
      " Wojewoda właściwy dla siedziby KGP.",
      " Minister Sprawiedliwości."
    ],
    correct: 0
  },
  {
    question: "514. Okres służby przygotowawczej policjanta trwa:",
    answers: [
      " 3 lata.",
      " 2 lata.",
      " 1 rok.",
      " 5 lat."
    ],
    correct: 0
  },
  {
    question: "515. Zgodnie z ustawą o środkach przymusu bezpośredniego i broni palnej, do podmiotów uprawnionych do ich używania lub wykorzystywania należą m.in.:",
    answers: [
      " Funkcjonariusze Policji, ABW, CBA, Służby Więziennej oraz strażnicy straży gminnych (miejskich).",
      " Ratownicy medyczni i lekarze pogotowia.",
      " Funkcjonariusze Państwowej Straży Pożarnej (w zakresie działań o charakterze ratowniczo-gaśniczych).",
      " Pracownicy socjalni i kuratorzy sądowi."
    ],
    correct: 0
  },
  {
    question: "515a. Czy inspektorzy Inspekcji Transportu Drogowego są uprawnieni do używania środków przymusu bezpośredniego?",
    answers: [
      " Tak.",
      " Nie.",
      " Tak, ale tylko kajdanek, bez innych środków.",
      " Nie, muszą wzywać Policję do każdej czynności przymusowej."
    ],
    correct: 0
  },
  {
    question: "515b. Czy pracownicy ochrony mogą być uprawnieni do użycia środków przymusu bezpośredniego lub broni palnej?",
    answers: [
      " Tak, o ile są uprawnieni na podstawie przepisów ustawy o ochronie osób i mienia.",
      " Nie, pracownik ochrony nigdy nie może używać środków przymusu bezpośredniego.",
      " Tak, ale tylko pracownicy ochrony w bankach.",
      " Nie, prawo to przysługuje tylko służbom państwowym."
    ],
    correct: 0
  },
  {
    question: "516. Użycie lub wykorzystanie środków przymusu bezpośredniego przez pododdział zwarty następuje na rozkaz:",
    answers: [
      " Dowódcy tego pododdziału.",
      " Każdego policjanta wchodzącego w skład pododdziału (decyzja indywidualn.",
      " Prokuratora obecnego na miejscu zdarzenia.",
      " Wojewody wydającego polecenie przez telefon."
    ],
    correct: 0
  },
  {
    question: "516a. Czy policjant wchodzący w skład pododdziału zwartego może użyć środków przymusu bezpośredniego bez rozkazu dowódcy?",
    answers: [
      " Tak, ale tylko w sytuacji gwałtownego zamachu na życie lub zdrowie policjanta lub innej osoby.",
      " Tak, w każdym przypadku, gdy uzna to za stosowne.",
      " Nie, w pododdziale zwartym obowiązuje bezwzględny zakaz działania bez rozkazu.",
      " Tak, jeśli posiada wyższy stopień niż dowódca pododdziału."
    ],
    correct: 0
  },
  {
    question: "517. Policjant jako funkcjonariusz publiczny powinien:",
    answers: [
      " Wystrzegać się korupcji w każdej postaci oraz zwalczać wszelkie jej przejawy.",
      " Zwalczać korupcję tylko w przypadku, gdy dotyczy ona kwot powyżej 500 zł.",
      " Ignorować drobne przejawy korupcji w imię dobrych relacji z otoczeniem.",
      " Przyjmować drobne upominki, jeśli są wyrazem wdzięczności obywatela, nie informując o tym przełożonego."
    ],
    correct: 0
  },
  {
    question: "518. Wykonywanie czynności podwładnego w szczególności polega na:",
    answers: [
      " Terminowej, dokładnej i starannej realizacji zadań stałych, określonych w kartach opisów stanowisk pracy oraz poleceń przełożonego.",
      " Wykonywaniu poleceń tylko wtedy, gdy są zgodne z jego prywatnymi przekonaniami.",
      " Realizacji zadań w dowolnym terminie, o ile zostaną one wykonane poprawnie.",
      " Modyfikowaniu treści poleceń przełożonego bez jego wiedzy, w celu ich usprawnienia."
    ],
    correct: 0
  },
  {
    question: "518a. Czy podwładny ma obowiązek informować przełożonego o trudnościach w wykonaniu zadania?",
    answers: [
      " Tak, polega to na niezwłocznym powiadamianiu przełożonego o okoliczności utrudniającej lub uniemożliwiającej realizację zadania.",
      " Nie, podwładny powinien samodzielnie rozwiązywać wszystkie problemy bez angażowania przełożonego.",
      " Tak, ale tylko w formie pisemnego raportu składanego po zakończeniu służby.",
      " Nie, informowanie o trudnościach jest postrzegane jako brak kompetencji."
    ],
    correct: 0
  },
  {
    question: "518b. Jak powinien zachować się podwładny, który dostrzega możliwość sprawniejszego wykonania polecenia?",
    answers: [
      " Niezwłocznie powiadomić przełożonego o dostrzeżonych możliwościach wykonania polecenia w sposób sprawniejszy lub skuteczniejszy.",
      " Wykonać polecenie po swojemu, a o efektach poinformować po fakcie.",
      " Zachować tę wiedzę dla siebie, aby nie podważać autorytetu przełożonego.",
      " Skonsultować zmianę sposobu wykonania z kolegami, pomijając drogę służbową."
    ],
    correct: 0
  },
  {
    question: "518c. W przypadku zmiany stanu faktycznego w trakcie wykonywania polecenia, podwładny powinien:",
    answers: [
      " Zawiadomić przełożonego o zmianie uzasadniającej modyfikację polecenia, a gdy to niemożliwe – wykonać je z uwzględnieniem zmienionych warunków.",
      " Przerwać wykonywanie zadania i wrócić do jednostki w oczekiwaniu na nowe rozkazy.",
      " Wykonać polecenie dokładnie tak, jak brzmiało pierwotnie, ignorując zmianę warunków.",
      " Złożyć pisemne zażalenie na nieprecyzyjne wydanie polecenia."
    ],
    correct: 0
  },
  {
    question: "519. Sprawy osobowe policjantów dotyczą m.in.:",
    answers: [
      " Przyjęcia do służby w Policji, mianowania na stanowisko, zwolnienia ze służby oraz opiniowania służbowego.",
      " Przydziału broni służbowej i środków przymusu bezpośredniego.",
      " Planowania grafików służb patrolowych.",
      " Prowadzenia postępowań przygotowawczych w sprawach o wykroczenia."
    ],
    correct: 0
  },
  {
    question: "519a. Do spraw osobowych policjantów zalicza się m.in.:",
    answers: [
      " Przenoszenie lub delegowanie do czasowego pełnienia służby w innej miejscowości lub poza granice państwa.",
      " Wydawanie poleceń w zakresie taktyki pełnienia służby konwojowej.",
      " Rozliczanie zużycia paliwa w pojazdach służbowych.",
      " Nadzór nad depozytami broni w jednostce."
    ],
    correct: 0
  },
  {
    question: "519b. Czy udzielanie urlopów i zwolnień od zajęć służbowych jest sprawą osobową?",
    answers: [
      " Tak, podobnie jak udzielanie zezwolenia na podjęcie zajęcia zarobkowego poza służbą.",
      " Nie, jest to sprawa wyłącznie finansowa.",
      " Tak, ale tylko w przypadku urlopów bezpłatnych.",
      " Nie, urlopy są w gestii bezpośredniego dowódcy patrolu, a nie kadr."
    ],
    correct: 0
  },
  {
    question: "519c. Sprawy osobowe obejmują również:",
    answers: [
      " Udzielanie wyróżnień, przyznawanie nagród motywacyjnych oraz wykonywanie kar dyscyplinarnych.",
      " Prowadzenie postępowań karnych przeciwko policjantom.",
      " Organizację szkoleń strzeleckich w ramach doskonalenia zawodowego.",
      " Zakup umundurowania i wyposażenia specjalnego."
    ],
    correct: 0
  },
  {
    question: "520. W przypadku legitymowania osoby znajdującej się w pojeździe policjant, ze względów bezpieczeństwa:",
    answers: [
      " Może żądać opuszczenia pojazdu przez tę osobę oraz inne osoby znajdujące się w pojeździe.",
      " Nie ma prawa żądać opuszczenia pojazdu, chyba że dokonuje zatrzymania procesowego.",
      " Może żądać opuszczenia pojazdu tylko od kierowcy, pasażerowie muszą pozostać w środku.",
      " Musi najpierw uzyskać zgodę dyżurnego jednostki na wydanie takiego polecenia."
    ],
    correct: 0
  },
  {
    question: "521. W przypadku gdy osoba legitymowana jest znana osobiście policjantowi:",
    answers: [
      " Ustalenie jej tożsamości nie wymaga legitymowania (okazywania dokumentu).",
      " Należy odstąpić od wszelkich czynności służbowych.",
      " Policjant ma obowiązek wylegitymować ją ponownie w celu potwierdzenia danych w systemie.",
      " Legitymowanie przeprowadza się wyłącznie w obecności świadka."
    ],
    correct: 0
  },
  {
    question: "522. Do czasu służby trwającej 8 godzin wlicza się:",
    answers: [
      " 20 minut przerwy.",
      " 30 minut przerwy.",
      " 45 minut przerwy.",
      " 15 minut przerwy."
    ],
    correct: 0
  },
  {
    question: "522a. Do czasu służby trwającej 12 godzin wlicza się:",
    answers: [
      " 45 minut przerwy.",
      " 60 minut przerwy.",
      " 30 minut przerwy.",
      " 90 minut przerwy."
    ],
    correct: 0
  },
  {
    question: "522b. Policjantowi pełniącemu służbę w niekorzystnych warunkach atmosferycznych czas przerw w służbie 8-godzinnej można przedłużyć do:",
    answers: [
      " 45 minut.",
      " 30 minut.",
      " 60 minut.",
      " 90 minut."
    ],
    correct: 0
  },
  {
    question: "522c. Kto ustala czas przerw w służbie?",
    answers: [
      " Policjant nadzorujący pełnienie służby.",
      " Policjant pełniący służbę (samodzielnie).",
      " Komendant Główny Policji w drodze zarządzenia.",
      " Dyżurny operacyjny kraju."
    ],
    correct: 0
  },
  {
    question: "523. Zdolność fizyczną i psychiczną do służby w Policji ustalają:",
    answers: [
      " Komisje lekarskie podległe ministrowi właściwemu do spraw wewnętrznych.",
      " Lekarze medycyny pracy w publicznych przychodniach zdrowia.",
      " Bezpośredni przełożeni na podstawie testów sprawnościowych.",
      " Komendanci Wojewódzcy Policji na podstawie opinii psychologa."
    ],
    correct: 0
  },
  {
    question: "524. Które z poniższych zachowań jest niezgodne z zasadami etyki zawodowej policjanta?",
    answers: [
      " Niedbanie o schludny wygląd oraz noszenie munduru w sposób niedbały.",
      " Wykonywanie czynności z należytą starannością i rzetelnością.",
      " Wykazywanie się odwagą i ofiarnością w służbie.",
      " Dbałość o społeczny wizerunek Policji jako formacji."
    ],
    correct: 0
  },
  {
    question: "525. Zasady etyki zawodowej policjanta wynikają z:",
    answers: [
      " Ogólnych wartości i norm moralnych, uwzględniających specyfikę zawodu policjanta.",
      " Przepisów Kodeksu Postępowania Karnego.",
      " Regulaminu musztry w Policji.",
      " Wyłącznie z tradycji służb mundurowych II RP."
    ],
    correct: 0
  },
  {
    question: "526. Przestrzeganie zasad etyki zawodowej policjanta jest dla funkcjonariusza tej formacji:",
    answers: [
      " Obowiązkiem.",
      " Jedynie zaleceniem, do którego można się stosować dobrowolnie.",
      " Wymogiem tylko dla kadry kierowniczej.",
      " Zależne od stażu służby – obowiązuje tylko policjantów w służbie stałej."
    ],
    correct: 0
  },
  {
    question: "527. Policjant powinien wykonywać czynności służbowe:",
    answers: [
      " Według najlepszej woli i wiedzy, z należytą uczciwością, rzetelnością, wykazując się odpowiedzialnością, odwagą i ofiarnością.",
      " Kierując się przede wszystkim chęcią szybkiego awansu i nagród.",
      " Rutynowo, bez angażowania się w problemy obywateli.",
      " Wyłącznie w oparciu o ustne polecenia, ignorując własną wiedzę i doświadczenie."
    ],
    correct: 0
  },
  {
    question: "528. Wykonując zadania służbowe policjant powinien dostosowywać swoje zachowanie w szczególności do:",
    answers: [
      " Sytuacji i cech osób uczestniczących w zdarzeniu oraz uwzględniać ich uzasadnione potrzeby.",
      " Swojego nastroju oraz poziomu zmęczenia.",
      " Oczekiwań przełożonych co do statystyki nałożonych mandatów.",
      " Wyłącznie do sztywnych procedur, nie zważając na specyfikę sytuacji."
    ],
    correct: 0
  },
  {
    question: "529. W stosunku do ofiar przestępstwa lub innego zdarzenia policjant powinien zachować:",
    answers: [
      " Szczególną wrażliwość i takt.",
      " Dystans i urzędowy chłód.",
      " Podejrzliwość i brak zaufania.",
      " Obojętność, aby nie angażować się emocjonalnie."
    ],
    correct: 0
  },
  {
    question: "530. Postępowanie policjanta w kontaktach z ludźmi powinna cechować:",
    answers: [
      " Życzliwość oraz bezstronność wykluczająca uprzedzenia.",
      " Poczucie wyższości wynikające z posiadanej władzy.",
      " Surowość i brak tolerancji dla jakichkolwiek błędów obywateli.",
      " Kierowanie się osobistymi sympatiami i poglądami politycznymi."
    ],
    correct: 0
  },
  {
    question: "531. Do wystrzegania się jakiego przestępstwa literalnie, wprost zobowiązują policjantów zasady etyki zawodowej?",
    answers: [
      " Przestępstwa korupcji.",
      " Przestępstwa kradzieży mienia służbowego.",
      " Przestępstwa ujawnienia tajemnicy państwowej.",
      " Przestępstwa przekroczenia uprawnień."
    ],
    correct: 0
  },
  {
    question: "532. Do przesłanek ujęcia obywatelskiego (ujęcia osoby na gorącym uczynku lub w bezpośrednim pościgu) należy obawa:",
    answers: [
      " Ukrycia się tej osoby lub niemożność ustalenia jej tożsamości.",
      " Że osoba popełni w przyszłości kolejne przestępstwo.",
      " Że osoba zniszczy dowody przestępstwa.",
      " Że osoba będzie zastraszać świadków zdarzenia."
    ],
    correct: 0
  },
  {
    question: "533. Policja ma prawo zatrzymać osobę podejrzaną, jeżeli istnieje uzasadnione przypuszczenie, że popełniła ona przestępstwo, a zachodzi obawa:",
    answers: [
      " Ucieczki, ukrycia się tej osoby lub zatarcia śladów przestępstwa bądź też nie można ustalić jej tożsamości.",
      " Że osoba nie zapłaci ewentualnej grzywny.",
      " Że osoba straci pracę w wyniku postępowania karnego.",
      " Że osoba będzie składać fałszywe zeznania."
    ],
    correct: 0
  },
  {
    question: "534. Jaki jest maksymalny czas zatrzymania osoby przez Policję?",
    answers: [
      " 48 godzin.",
      " 24 godziny.",
      " 7 dni.",
      " 3 miesiące."
    ],
    correct: 0
  },
  {
    question: "534a. Zatrzymanego należy zwolnić, jeżeli w ciągu 24 godzin od przekazania go do dyspozycji sądu:",
    answers: [
      " Nie doręczono mu postanowienia o zastosowaniu wobec niego tymczasowego aresztowania (lub nie ogłoszono go).",
      " Nie odbyła się pierwsza rozprawa.",
      " Prokurator nie wniósł aktu oskarżenia.",
      " Nie przydzielono mu obrońcy z urzędu."
    ],
    correct: 0
  },
  {
    question: "535. Osobę ujętą w ramach tzw. ujęcia obywatelskiego należy:",
    answers: [
      " Niezwłocznie oddać w ręce Policji.",
      " Przetrzymać do czasu przyjazdu prokuratora.",
      " Przesłuchać i zwolnić do domu.",
      " Doprowadzić do najbliższego sądu rejonowego w ciągu 24 godzin."
    ],
    correct: 0
  },
  {
    question: "536. Zatrzymany przez Policję w zażaleniu na zatrzymanie może domagać się zbadania:",
    answers: [
      " Zasadności, legalności oraz prawidłowości jego zatrzymania.",
      " Wyłącznie legalności zatrzymania.",
      " Celowości i ekonomiki procesowej zatrzymania.",
      " Wysokości grożącej mu kary za popełnione przestępstwo."
    ],
    correct: 0
  },
  {
    question: "536. W wypadkach niecierpiących zwłoki (gdy nie ma postanowienia sądu/prokurator, dokumentem uprawniającym policjanta do dokonania przeszukania jest:",
    answers: [
      " Nakaz kierownika jednostki Policji lub legitymacja służbowa.",
      " Ustne polecenie dyżurnego jednostki.",
      " Pisemna zgoda właściciela lokalu.",
      " Nakaz wydany przez burmistrza lub wójta."
    ],
    correct: 0
  },
  {
    question: "537. Jeżeli nie zachodzi wypadek niecierpiący zwłoki, przeszukanie pomieszczenia zamieszkałego Policja może rozpocząć najwcześniej o godzinie:",
    answers: [
      " 6:00.",
      " 7:00.",
      " 8:00.",
      " 5:00."
    ],
    correct: 0
  },
  {
    question: "538a. Za porę nocną w kontekście przeszukania uważa się czas:",
    answers: [
      " Od godziny 22:00 do godziny 6:00.",
      " Od godziny 23:00 do godziny 5:00.",
      " Od zmierzchu do świtu.",
      " Od godziny 20:00 do godziny 7:00."
    ],
    correct: 0
  },
  {
    question: "539. Termin na zatwierdzenie przez sąd lub prokuratora czynności zatrzymania rzeczy (dokonanego bez wcześniejszego postanowieni wynosi:",
    answers: [
      " 7 dni od dnia wykonania czynności.",
      " 14 dni od dnia wykonania czynności.",
      " 48 godzin od dnia wykonania czynności.",
      " 30 dni od dnia wykonania czynności."
    ],
    correct: 0
  },
  {
    question: "540. Kodeks postępowania karnego przewiduje uzyskanie rzeczy dla potrzeb postępowania m.in. poprzez:",
    answers: [
      " Przeszukanie osoby, miejsca, rzeczy i systemu informatycznego.",
      " Użycie przymusu psychicznego wobec podejrzanego.",
      " Zatrzymanie rzeczy na podstawie domniemania bez protokołu.",
      " Konfiskatę mienia bez pokwitowania."
    ],
    correct: 0
  },
  {
    question: "540a. Przeszukania osoby i odzieży należy dokonywać w miarę możności:",
    answers: [
      " Za pośrednictwem osoby tej samej płci.",
      " W obecności lekarza.",
      " Wyłącznie w jednostce Policji.",
      " W obecności co najmniej dwóch świadków."
    ],
    correct: 0
  },
  {
    question: "541. Jeżeli osoba, u której dokonuje się przeszukania, nie uniemożliwia ani nie utrudnia czynności, to podczas przeszukania może być obecna:",
    answers: [
      " Osoba wskazana przez tego, u kogo dokonuje się przeszukania.",
      " Osoba wskazana przez policjanta dokonującego przeszukania.",
      " Przedstawiciel rady osiedla lub sołtys.",
      " Dowolny sąsiad wezwany na świadka."
    ],
    correct: 0
  },
  {
    question: "542. Załącznik do zarządzenia nr 805 Komendanta Głównego Policji z dnia 31 grudnia 2003 r. zawiera:",
    answers: [
      " Zasady etyki zawodowej policjanta.",
      " Regulamin musztry w Policji.",
      " Zasady przyznawania nagród i wyróżnień.",
      " Procedury użycia broni palnej."
    ],
    correct: 0
  },
  {
    question: "543. W sytuacjach nieuregulowanych przepisami prawa lub nieujętych w zasadach etyki, policjant powinien kierować się:",
    answers: [
      " Zasadami współżycia społecznego i postępować tak, aby być przykładem praworządności.",
      " Własnym interesem i wygodą służby.",
      " Oczekiwaniami przełożonych, nawet jeśli budzą wątpliwości moralne.",
      " Głosem większości opinii publicznej."
    ],
    correct: 0
  },
  {
    question: "544. Policjant powinien wykonywać czynności służbowe według najlepszej woli i wiedzy, oraz:",
    answers: [
      " Z należytą uczciwością, rzetelnością, wykazując się odpowiedzialnością, odwagą i ofiarnością.",
      " Rutynowo, starając się nie wychylać przed szereg.",
      " Kierując się chęcią zyskania rozgłosu medialnego.",
      " Dążąc do jak najszybszego zamknięcia sprawy, nawet kosztem dokładności."
    ],
    correct: 0
  },
  {
    question: "545. Podejmując decyzję o użyciu broni palnej lub środków przymusu bezpośredniego, policjant powinien zachować:",
    answers: [
      " Szczególną rozwagę i stale mieć na uwadze charakter tych środków.",
      " Bezwzględność i dążyć do całkowitego podporządkowania osoby.",
      " Obojętność wobec skutków użycia tych środków.",
      " Zasadę, że cel uświęca środki."
    ],
    correct: 0
  },
  {
    question: "546. Policjant powinien przestrzegać zasad poprawnego zachowania, kultury osobistej i dbać o:",
    answers: [
      " Schludny wygląd.",
      " O to, aby jego mundur budził respekt.",
      " Posiadanie modelu telefonu komórkowego zgodnego z rozporządzeniem nr 805.",
      " O to, aby zawsze kierować się zasadami współżycia społecznego, nawet kosztem dokładności."
    ],
    correct: 0
  },
  {
    question: "546a. W relacjach z innymi policjantami funkcjonariusz powinien kierować się:",
    answers: [
      " Zasadami solidarności zawodowej, która nie może jednak prowadzić do ukrywania przewinień.",
      " Zasadą rywalizacji o awanse za wszelką cenę.",
      " Całkowitą lojalnością, nawet w przypadku łamania prawa przez kolegę.",
      " Obojętnością na problemy współpracowników."
    ],
    correct: 0
  },
  {
    question: "547. Zgodnie z zasadami etyki zawodowej policjanta, funkcjonariusz powinien dostosowywać swoje zachowanie do cech osób uczestniczących w zdarzeniu, takich jak:",
    answers: [
      " Wiek, płeć, narodowość i wyznanie, uwzględniając ich uzasadnione potrzeby.",
      " Status majątkowy, wykształcenie, płeć oraz przynależność polityczna osoby.",
      " Pozycja społeczna, wiek, wyznanie oraz karalność osoby legitymowanej.",
      " Wygląd zewnętrzny, płeć, narodowość oraz poziom agresji osoby."
    ],
    correct: 0
  },
  {
    question: "548. Które z poniższych zachowań jest zgodne z zasadami etyki zawodowej policjanta?",
    answers: [
      " Wszystkie odpowiedzi są prawidłowe.",
      " Dostosowywanie zachowania do sytuacji i cech osób uczestniczących w zdarzeniu.",
      " Zachowanie taktu i wrażliwości w stosunku do ofiar przestępstwa.",
      " Udzielanie pomocy innym policjantom w realizacji zadań służbowych."
    ],
    correct: 0
  },
  {
    question: "549. Zgodnie z zasadami etyki zawodowej, przełożony powinien dbać o właściwe warunki wykonywania zadań, rozwój zawodowy policjantów oraz o:",
    answers: [
      " Atmosferę pracy i dobre stosunki międzyludzkie.",
      " Bezwzględną dyscyplinę i subordinację w zespole.",
      " Terminowość wykonywania poleceń za wszelką cenę.",
      " Wyniki statystyczne osiągane przez jednostkę."
    ],
    correct: 0
  },
  {
    question: "550. Przełożony, kierując działaniami podległych policjantów, powinien zgodnie z etyką zawodową:",
    answers: [
      " Wydawać jasne i zrozumiałe polecenia oraz inspirować i motywować ich do działania.",
      " Skupiać się wyłącznie na egzekwowaniu kar dyscyplinarnych za błędy.",
      " Wydawać polecenia w formie pisemnej, aby uniknąć odpowiedzialności.",
      " Kontrolować każdy aspekt ich pracy, nie pozostawiając swobody działania."
    ],
    correct: 0
  },
  {
    question: "551. Oceniając podległych policjantów, przełożony jest zobowiązany kierować się:",
    answers: [
      " Jasno określonymi i znanymi im kryteriami oraz sprawiedliwością i obiektywizmem.",
      " Opinią środowiska lokalnego i doniesieniami medialnymi.",
      " Osobistymi sympatiami i relacjami towarzyskimi z podwładnymi.",
      " Wyłącznie wynikami ilościowymi (liczbą mandatów i zatrzymań)."
    ],
    correct: 0
  },
  {
    question: "552. Zgodnie z art. 1 ust. 1 Ustawy o Policji, formacja ta przeznaczona jest do:",
    answers: [
      " Ochrony bezpieczeństwa ludzi oraz do utrzymywania bezpieczeństwa i porządku publicznego.",
      " Zwalczania przestępczości zorganizowanej i terroryzmu międzynarodowego.",
      " Ochrony granic państwowych i kontroli ruchu granicznego.",
      " Nadzoru nad przestrzeganiem prawa pracy i przepisów sanitarnych."
    ],
    correct: 0
  },
  {
    question: "553. Zgodnie z art. 4 ust. 1 Ustawy o Policji, w skład Policji wchodzą służby:",
    answers: [
      " Kryminalna, śledcza, spraw wewnętrznych, prewencyjna, kontrterrorystyczna i wspomagająca.",
      " Dochodzeniowa, operacyjna, prewencyjna, ruchu drogowego i logistyczna.",
      " Śledcza, prewencyjna, wywiadowcza, techniki kryminalistycznej i kadr.",
      " Kryminalna, patrolowa, interwencyjna, ochrony rządu i administracyjna."
    ],
    correct: 0
  },
  {
    question: "554. Centralnym organem administracji rządowej właściwym w sprawach ochrony bezpieczeństwa ludzi i porządku publicznego jest:",
    answers: [
      " Komendant Główny Policji.",
      " Minister Spraw Wewnętrznych i Administracji.",
      " Prezes Rady Ministrów.",
      " Wojewoda."
    ],
    correct: 0
  },
  {
    question: "555. Komendanci (Główny, wojewódzki, powiatowy/miejski) wykonują swoje zadania przy pomocy podległych im:",
    answers: [
      " Komend, a komendant komisariatu Policji – przy pomocy komisariatu.",
      " Urzędów, a komendant komisariatu – przy pomocy posterunków.",
      " Jednostek budżetowych i zakładów pomocniczych.",
      " Sztabów kryzysowych i centrów powiadamiania ratunkowego."
    ],
    correct: 0
  },
  {
    question: "556. W granicach swych zadań Policja wykonuje czynności:",
    answers: [
      " Operacyjno-rozpoznawcze, dochodzeniowo-śledcze i administracyjno-porządkowe.",
      " Wywiadowcze, kontrwywiadowcze i analityczno-informacyjne.",
      " Prewencyjne, represyjne i resocjalizacyjne.",
      " Administracyjne, sądowe i egzekucyjne."
    ],
    correct: 0
  },
  {
    question: "557. Stosunek służbowy policjanta powstaje w drodze:",
    answers: [
      " Mianowania na podstawie dobrowolnego zgłoszenia się do służby.",
      " Podpisania umowy o pracę na czas nieokreślony.",
      " Powołania na stanowisko przez właściwego ministra.",
      " Wyboru w drodze konkursu na stanowisko urzędnicze."
    ],
    correct: 0
  },
  {
    question: "558. Policjantowi można powierzyć pełnienie obowiązków na innym stanowisku w tej samej miejscowości na czas nieprzekraczający:",
    answers: [
      " 12 miesięcy.",
      " 6 miesięcy.",
      " 3 miesięcy.",
      " 18 miesięcy."
    ],
    correct: 0
  },
  {
    question: "559. Który z poniższych stopni nie należy do korpusu podoficerów Policji?",
    answers: [
      " Młodszy aspirant.",
      " Sierżant.",
      " Starszy sierżant.",
      " Sierżant sztabowy."
    ],
    correct: 0
  },
  {
    question: "560. Policjant obowiązany jest odmówić wykonania rozkazu lub polecenia służbowego, jeżeli jego wykonanie łączyłoby się z popełnieniem:",
    answers: [
      " Przestępstwa.",
      " Wykroczenia.",
      " Naruszenia dyscypliny służbowej.",
      " Czynu niezgodnego z zasadami etyki."
    ],
    correct: 0
  },
  {
    question: "561. Policjantowi, który wzorowo wykonuje obowiązki, przejawia inicjatywę w służbie i doskonali kwalifikacje zawodowe, można udzielić wyróżnienia w formie:",
    answers: [
      " Pochwały, nagrody pieniężnej, urlopu, odznaki lub przedterminowego mianowania na wyższy stopień.",
      " Przeniesienia na wyższe stanowisko służbowe z pominięciem konkursu.",
      " Jednorazowego dodatku do uposażenia w wysokości 50% pensji zasadniczej.",
      " Skrócenia czasu służby o 2 godziny dziennie przez okres tygodnia."
    ],
    correct: 0
  },
  {
    question: "562. Centralnym organem administracji rządowej, właściwym w sprawach ochrony bezpieczeństwa ludzi oraz utrzymania bezpieczeństwa i porządku publicznego, jest:",
    answers: [
      " Komendant Główny Policji, podległy ministrowi właściwemu do spraw wewnętrznych.",
      " Minister Spraw Wewnętrznych i Administracji.",
      " Prezes Rady Ministrów.",
      " Wojewoda właściwy dla siedziby Komendy Głównej."
    ],
    correct: 0
  },
  {
    question: "563. Centralny Pododdział Kontrterrorystyczny Policji „BOA” jest jednostką organizacyjną Policji podległą:",
    answers: [
      " Bezpośrednio Komendantowi Głównemu Policji.",
      " Ministrowi Spraw Wewnętrznych i Administracji.",
      " Komendantowi Stołecznemu Policji.",
      " Dowódcy Operacyjnemu Rodzajów Sił Zbrojnych."
    ],
    correct: 0
  },
  {
    question: "564. Komendanta Wojewódzkiego Policji powołuje i odwołuje:",
    answers: [
      " Minister właściwy do spraw wewnętrznych na wniosek Komendanta Głównego Policji złożony po zasięgnięciu opinii wojewody.",
      " Komendant Główny Policji samodzielnie.",
      " Wojewoda w porozumieniu z Komendantem Głównym Policji.",
      " Prezes Rady Ministrów na wniosek wojewody."
    ],
    correct: 0
  },
  {
    question: "565. W razie zwolnienia stanowiska komendanta powiatowego (miejskiego) Policji, komendant wojewódzki powierza pełnienie obowiązków innemu oficerowi na okres nie dłuższy niż:",
    answers: [
      " 6 miesięcy.",
      " 3 miesiące.",
      " 12 miesięcy.",
      " 30 dni."
    ],
    correct: 0
  },
  {
    question: "566. Komisariat kolejowy, wodny, lotniczy lub inny komisariat specjalistyczny tworzy, w razie potrzeby:",
    answers: [
      " Komendant wojewódzki Policji w porozumieniu z Komendantem Głównym Policji.",
      " Komendant powiatowy Policji za zgodą starosty.",
      " Minister właściwy do spraw wewnętrznych w drodze rozporządzenia.",
      " Komendant Główny Policji na wniosek wojewody."
    ],
    correct: 0
  },
  {
    question: "567. Jeżeli zachodzą wątpliwości co do popełnienia przewinienia dyscyplinarnego, przełożony zleca czynności wyjaśniające. Należy je ukończyć w terminie:",
    answers: [
      " 30 dni.",
      " 14 dni.",
      " 7 dni.",
      " 60 dni."
    ],
    correct: 0
  },
  {
    question: "568. Jeżeli wobec sprawcy wykroczenia nie można poprzestać na zastosowaniu środków oddziaływania wychowawczego:",
    answers: [
      " Nakłada się grzywnę w drodze mandatu karnego albo kieruje się wniosek o ukaranie do sądu.",
      " Stosuje się pouczenie pisemne z wpisem do rejestru wykroczeń.",
      " Zatrzymuje się sprawcę do czasu wyjaśnienia sprawy w trybie przyspieszonym (obligatoryjnie).",
      " Kieruje się sprawę do komisji rozwiązywania problemów społecznych."
    ],
    correct: 0
  },
  {
    question: "569. Policjanta zawiesza się w czynnościach służbowych w razie wszczęcia przeciwko niemu postępowania karnego w sprawie o przestępstwo umyślne ścigane z oskarżenia publicznego na czas nie dłuższy niż:",
    answers: [
      " 3 miesiące.",
      " 1 miesiąc.",
      " 6 miesięcy.",
      " Do czasu prawomocnego zakończenia postępowania karnego."
    ],
    correct: 0
  },
  {
    question: "569a. Czy okres zawieszenia policjanta w czynnościach służbowych (w przypadku postawienia zarzutów o przestępstwo umyślne) może zostać przedłużony?",
    answers: [
      " Tak, do czasu prawomocnego zakończenia postępowania karnego, jeżeli jest to celowe.",
      " Nie, 3 miesiące to termin ostateczny i nieprzekraczalny.",
      " Tak, ale maksymalnie o kolejne 3 miesiące (łącznie 6).",
      " Tak, ale tylko za zgodą prokuratora prowadzącego sprawę."
    ],
    correct: 0
  },
  {
    question: "570. Umundurowana i uzbrojona formacja służąca społeczeństwu i przeznaczona do ochrony bezpieczeństwa ludzi oraz do utrzymywania bezpieczeństwa i porządku publicznego, to:",
    answers: [
      " Policja.",
      " Służba Ochrony Państwa.",
      " Straż Graniczna.",
      " Agencja Bezpieczeństwa Wewnętrznego."
    ],
    correct: 0
  },
  {
    question: "571. Który z poniższych rodzajów służb NIE wchodzi w skład Policji (nie jest wymieniony w art. 4 Ustawy o Policji)?",
    answers: [
      " Służba administracyjno-biurowa.",
      " Służba kryminalna.",
      " Służba śledcza.",
      " Służba spraw wewnętrznych."
    ],
    correct: 0
  },
  {
    question: "571a. W skład Policji wchodzą m.in. służby:",
    answers: [
      " Kryminalna, śledcza, spraw wewnętrznych, prewencyjna, kontrterrorystyczna oraz wspomagająca.",
      " Operacyjna, dochodzeniowa, patrolowa i logistyczna.",
      " Wywiadowcza, techniki operacyjnej, kadr i szkolenia.",
      " Ochrony rządu, straży granicznej i pożarnej."
    ],
    correct: 0
  },
  {
    question: "572. Kto jest przełożonym wszystkich funkcjonariuszy Policji?",
    answers: [
      " Komendant Główny Policji.",
      " Minister Spraw Wewnętrznych i Administracji.",
      " Prezydent Rzeczypospolitej Polskiej.",
      " Prezes Rady Ministrów."
    ],
    correct: 0
  },
  {
    question: "573. Kto powołuje Zastępców Komendanta Wojewódzkiego Policji?",
    answers: [
      " Komendant Główny Policji na wniosek komendanta wojewódzkiego Policji.",
      " Minister Spraw Wewnętrznych na wniosek wojewody.",
      " Wojewoda na wniosek komendanta wojewódzkiego.",
      " Komendant wojewódzki Policji samodzielnie."
    ],
    correct: 0
  },
  {
    question: "574. W korpusie podoficerów Policji wyróżniamy następujące stopnie policyjne:",
    answers: [
      " Sierżant, starszy sierżant, sierżant sztabowy.",
      " Posterunkowy, starszy posterunkowy.",
      " Młodszy aspirant, aspirant, starszy aspirant, aspirant sztabowy.",
      " Podkomisarz, komisarz, nadkomisarz."
    ],
    correct: 0
  },
  {
    question: "575. W korpusie oficerów starszych Policji wyróżniamy następujące stopnie policyjne:",
    answers: [
      " Podinspektor, młodszy inspektor, inspektor.",
      " Nadkomisarz, podinspektor, inspektor.",
      " Podkomisarz, komisarz, nadkomisarz.",
      " Nadinspektor, generalny inspektor."
    ],
    correct: 0
  },
  {
    question: "576. Osobę przyjętą do służby w Policji mianuje się policjantem w służbie przygotowawczej na okres:",
    answers: [
      " 3 lat.",
      " 2 lat.",
      " 1 roku.",
      " 1,5 roku."
    ],
    correct: 0
  },
  {
    question: "577. Zasady etyki policjantów określa:",
    answers: [
      " Zarządzenie nr 805 Komendanta Głównego Policji.",
      " Ustawa o Policji.",
      " Rozporządzenie Rady Ministrów.",
      " Konstytucja RP."
    ],
    correct: 0
  },
  {
    question: "578. Przed podjęciem służby policjant składa ślubowanie, w którym zobowiązuje się m.in. do przestrzegania:",
    answers: [
      " Zasad etyki zawodowej.",
      " Regulaminu pracy jednostki.",
      " Wyłącznie poleceń przełożonych.",
      " Zasad współżycia społecznego (zamiast etyki)."
    ],
    correct: 0
  },
  {
    question: "579. Za naruszenie zasad etyki zawodowej policjant ponosi odpowiedzialność:",
    answers: [
      " Dyscyplinarną.",
      " Karną (bezpośrednio z kodeksu karnego za samo naruszenie etyki).",
      " Cywilną przed sądem powszechnym.",
      " Administracyjną przed wojewodą."
    ],
    correct: 0
  },
  {
    question: "580. Do zadań Policji należy m.in. ochrona życia i zdrowia ludzi oraz mienia, a także:",
    answers: [
      " Wszystkie odpowiedzi są prawidłowe.",
      " Wykrywanie przestępstw i wykroczeń oraz ściganie ich sprawców.",
      " Ochrona bezpieczeństwa i porządku publicznego w ruchu drogowym.",
      " Kontrola przestrzegania przepisów porządkowych w miejscach publicznych."
    ],
    correct: 0
  },
  {
    question: "580a. Do zadań Policji należy prowadzenie działań kontrterrorystycznych w rozumieniu ustawy o:",
    answers: [
      " Działaniach antyterrorystycznych.",
      " Stanie wojennym oraz o kompetencjach Naczelnego Dowódcy Sił Zbrojnych.",
      " Zarządzaniu kryzysowym.",
      " Agencji Bezpieczeństwa Wewnętrznego oraz Agencji Wywiadu."
    ],
    correct: 0
  },
  {
    question: "580b. Do zadań Policji należy ochrona obiektów stanowiących siedziby członków Rady Ministrów, z wyłączeniem obiektów służących:",
    answers: [
      " Ministrowi Obrony Narodowej i Ministrowi Sprawiedliwości.",
      " Ministrowi Spraw Wewnętrznych i Administracji.",
      " Prezesowi Rady Ministrów.",
      " Ministrowi Aktywów Państwowych."
    ],
    correct: 0
  },
  {
    question: "580c. Policja prowadzi zbiory danych zawierające informacje gromadzone przez uprawnione organy o:",
    answers: [
      " Odciskach linii papilarnych, niezidentyfikowanych śladach linii papilarnych z miejsc przestępstw oraz o wynikach analizy DNA.",
      " Stanie majątkowym wszystkich funkcjonariuszy publicznych.",
      " Historii chorób psychicznych osób ubiegających się o prawo jazdy.",
      " Wszystkich transakcjach finansowych powyżej 1000 zł."
    ],
    correct: 0
  },
  {
    question: "581. Centralnym organem administracji rządowej, właściwym w sprawach ochrony bezpieczeństwa ludzi oraz utrzymania bezpieczeństwa i porządku publicznego, jest:",
    answers: [
      " Komendant Główny Policji, podległy ministrowi właściwemu do spraw wewnętrznych.",
      " Minister Spraw Wewnętrznych i Administracji, podległy Prezesowi Rady Ministrów.",
      " Wojewoda właściwy ze względu na siedzibę Komendy Głównej Policji.",
      " Prezes Rady Ministrów, wykonujący zadania przy pomocy Wojewodów."
    ],
    correct: 0
  },
  {
    question: "582. Centralne Biuro Śledcze Policji „CBŚP”, jest jednostką organizacyjną Policji służby śledczej, realizującą na obszarze całego kraju zadania w zakresie:",
    answers: [
      " Rozpoznawania, zapobiegania i zwalczania przestępczości zorganizowanej.",
      " Zwalczania przestępczości pospolitej i wykroczeń o charakterze chuligańskim.",
      " Ochrony najważniejszych osób w państwie oraz obiektów rządowych.",
      " Rozpoznawania i zwalczania przestępczości popełnianej przez policjantów i pracowników Policji."
    ],
    correct: 0
  },
  {
    question: "582a. Komendanta Centralnego Biura Śledczego Policji powołuje i odwołuje:",
    answers: [
      " Minister właściwy do spraw wewnętrznych na wniosek Komendanta Głównego Policji.",
      " Komendant Główny Policji samodzielnie.",
      " Prezes Rady Ministrów na wniosek Ministra Sprawiedliwości.",
      " Prezydent Rzeczypospolitej Polskiej."
    ],
    correct: 0
  },
  {
    question: "582b. Jednostką organizacyjną Policji służby spraw wewnętrznych, realizującą zadania w zakresie rozpoznawania, zapobiegania i zwalczania przestępczości popełnianej przez policjantów i pracowników Policji jest:",
    answers: [
      " Biuro Spraw Wewnętrznych Policji (BSWP).",
      " Centralne Biuro Śledcze Policji (CBŚP).",
      " Centralny Pododdział Kontrterrorystyczny Policji „BOA”.",
      " Biuro Wywiadu i Informacji Kryminalnych (BWiIK)."
    ],
    correct: 0
  },
  {
    question: "582c. Komendanta Biura Spraw Wewnętrznych Policji powołuje i odwołuje:",
    answers: [
      " Minister właściwy do spraw wewnętrznych.",
      " Komendant Główny Policji.",
      " Prezes Rady Ministrów.",
      " Prokurator Generalny."
    ],
    correct: 0
  },
  {
    question: "583. Policjanci w toku wykonywania czynności służbowych:",
    answers: [
      " Mają obowiązek respektowania godności ludzkiej oraz przestrzegania i ochrony praw człowieka.",
      " Mogą ograniczać prawa człowieka, jeżeli wymaga tego dobro służby, bez względu na przepisy.",
      " Kierują się przede wszystkim skutecznością, a w drugiej kolejności godnością osób zatrzymanych.",
      " Są zwolnieni z obowiązku ochrony praw człowieka w przypadku działania w stanie wyższej konieczności."
    ],
    correct: 0
  },
  {
    question: "584. Policja w celu realizacji ustawowych zadań może przetwarzać dane o osobie uzyskane przez inne organy, służby i instytucje państwowe w wyniku czynności operacyjno-rozpoznawczych:",
    answers: [
      " Bez wiedzy i zgody osoby, której dane te dotyczą.",
      " Wyłącznie za pisemną zgodą osoby, której dane dotyczą.",
      " Tylko po uzyskaniu zgody sądu okręgowego na ich przetworzenie.",
      " Jedynie w przypadku, gdy osoba ta ma status podejrzanego w sprawie karnej."
    ],
    correct: 0
  },
  {
    question: "585. Służbę w Policji może pełnić obywatel polski o nieposzlakowanej opinii, który m.in. posiada co najmniej wykształcenie:",
    answers: [
      " Średnie lub średnie branżowe.",
      " Wyższe licencjackie.",
      " Zasadnicze zawodowe.",
      " Podstawowe, o ile posiada uprawnienia specjalistyczne."
    ],
    correct: 0
  },
  {
    question: "585a. Służbę w Policji może pełnić osoba, która nie była skazana prawomocnym wyrokiem sądu za:",
    answers: [
      " Przestępstwo lub przestępstwo skarbowe.",
      " Wykroczenie drogowe.",
      " Wykroczenie przeciwko porządkowi publicznemu.",
      " Naruszenie dyscypliny w poprzednim miejscu pracy."
    ],
    correct: 0
  },
  {
    question: "585b. Kandydat do służby w Policji musi posiadać zdolność fizyczną i psychiczną do służby w formacjach uzbrojonych oraz dawać rękojmię:",
    answers: [
      " Zachowania tajemnicy stosownie do wymogów określonych w przepisach o ochronie informacji niejawnych.",
      " Bezstronności politycznej potwierdzonej przez wojewodę.",
      " Dobrej znajomości co najmniej jednego języka obcego.",
      " Posiadania stałego miejsca zamieszkania na terenie województwa, w którym aplikuje."
    ],
    correct: 0
  },
  {
    question: "586. Początek służby w Policji liczy się od dnia:",
    answers: [
      " Określonego w rozkazie o mianowaniu funkcjonariusza Policji.",
      " Złożenia ślubowania przed przełożonym.",
      " Podpisania listy obecności w pierwszym dniu pracy.",
      " Rozpoczęcia szkolenia podstawowego w jednostce szkoleniowej."
    ],
    correct: 0
  },
  {
    question: "587. W korpusie podoficerów Policji występują następujące stopnie:",
    answers: [
      " Sierżant, starszy sierżant, sierżant sztabowy.",
      " Posterunkowy, starszy posterunkowy.",
      " Młodszy aspirant, aspirant, starszy aspirant.",
      " Plutonowy, sierżant, starszy sierżant."
    ],
    correct: 0
  },
  {
    question: "588. Komendant Centralnego Biura Śledczego Policji (CBŚP) jest organem Policji podległym:",
    answers: [
      " Komendantowi Głównemu Policji.",
      " Ministrowi właściwemu do spraw wewnętrznych.",
      " Szefowi Agencji Bezpieczeństwa Wewnętrznego.",
      " Prokuratorowi Krajowemu."
    ],
    correct: 0
  },
  {
    question: "589. Komendanta wojewódzkiego Policji powołuje i odwołuje:",
    answers: [
      " Minister właściwy do spraw wewnętrznych na wniosek Komendanta Głównego Policji (po opinii wojewody).",
      " Komendant Główny Policji samodzielnie.",
      " Wojewoda w porozumieniu z Ministrem Spraw Wewnętrznych.",
      " Prezes Rady Ministrów na wniosek wojewody."
    ],
    correct: 0
  },
  {
    question: "590. Programy szkoleń zawodowych policjantów określa:",
    answers: [
      " Komendant Główny Policji.",
      " Minister właściwy do spraw wewnętrznych.",
      " Komendant-Rektor Wyższej Szkoły Policji w Szczytnie.",
      " Dyrektor Biura Kadr, Szkolenia i Obsługi Prawnej KGP."
    ],
    correct: 0
  },
  {
    question: "591. W granicach swych zadań Policja wykonuje czynności:",
    answers: [
      " Operacyjno-rozpoznawcze, dochodzeniowo-śledcze i administracyjno-porządkowe.",
      " Wywiadowcze, kontrwywiadowcze i analityczno-informacyjne.",
      " Prewencyjne, penitencjarne i sądowo-administracyjne.",
      " Śledcze, operacyjne i kwatermistrzowskie."
    ],
    correct: 0
  },
  {
    question: "592. Kontrolę nad uzyskiwaniem przez Policję danych telekomunikacyjnych, pocztowych lub internetowych sprawuje:",
    answers: [
      " Sąd okręgowy właściwy dla siedziby organu Policji, któremu udostępniono te dane.",
      " Sąd rejonowy właściwy dla miejsca zamieszkania abonenta.",
      " Prokuratura Regionalna nadzorująca daną jednostkę Policji.",
      " Urząd Komunikacji Elektronicznej w porozumieniu z MSWiA."
    ],
    correct: 0
  },
  {
    question: "593. Postępowanie kwalifikacyjne do służby w Policji składa się m.in. z testu wiedzy oraz:",
    answers: [
      " Testu sprawności fizycznej, testu psychologicznego i rozmowy kwalifikacyjnej.",
      " Egzaminu z posługiwania się bronią palną i środkami przymusu bezpośredniego.",
      " Sprawdzianu umiejętności prowadzenia pojazdów uprzywilejowanych.",
      " Testu znajomości języka obcego na poziomie średniozaawansowanym."
    ],
    correct: 0
  },
  {
    question: "593a. Etapem postępowania kwalifikacyjnego do Policji jest przeprowadzenie postępowania sprawdzającego określonego w przepisach o:",
    answers: [
      " Ochronie informacji niejawnych.",
      " Ochronie danych osobowych (RODO).",
      " Ochronie osób i mienia.",
      " Bezpieczeństwie imprez masowych."
    ],
    correct: 0
  },
  {
    question: "594. Stosunek służbowy policjanta powstaje w drodze:",
    answers: [
      " Mianowania na podstawie dobrowolnego zgłoszenia się do służby.",
      " Zawarcia umowy o pracę na czas nieokreślony.",
      " Powołania na stanowisko w drodze decyzji administracyjnej wojewody.",
      " Wyboru w drodze otwartego konkursu ofert."
    ],
    correct: 0
  },
  {
    question: "595. Policja jest formacją służącą społeczeństwu i przeznaczoną do:",
    answers: [
      " Ochrony bezpieczeństwa ludzi oraz do utrzymywania bezpieczeństwa i porządku publicznego.",
      " Wyłącznie zwalczania przestępczości gospodarczej i korupcyjnej.",
      " Ochrony granicy państwowej i kontroli ruchu granicznego.",
      " Zapewnienia bezpieczeństwa w komunikacji międzynarodowej."
    ],
    correct: 0
  },
  {
    question: "596. Stopniami w korpusie oficerów młodszych Policji są:",
    answers: [
      " Podkomisarz, komisarz, nadkomisarz.",
      " Podinspektor, młodszy inspektor, inspektor.",
      " Aspirant, starszy aspirant, aspirant sztabowy.",
      " Podporucznik, porucznik, kapitan."
    ],
    correct: 0
  },
  {
    question: "597. Która z poniższych kar NIE jest karą dyscyplinarną wymienioną w ustawie o Policji?",
    answers: [
      " Pozbawienie prawa do emerytury policyjnej.",
      " Zakaz opuszczania wyznaczonego miejsca przebywania.",
      " Ostrzeżenie o niepełnej przydatności do służby na zajmowanym stanowisku.",
      " Wyznaczenie na niższe stanowisko służbowe."
    ],
    correct: 0
  },
  {
    question: "597a. Najsurowszą karą dyscyplinarną w Policji jest:",
    answers: [
      " Wydalenie ze służby.",
      " Obniżenie stopnia.",
      " Nagana z ostrzeżeniem.",
      " Zawieszenie w czynnościach służbowych na 3 miesiące."
    ],
    correct: 0
  },
  {
    question: "598. Policjantowi po 25 latach służby przysługuje nagroda jubileuszowa w wysokości:",
    answers: [
      " 100% miesięcznego uposażenia zasadniczego wraz z dodatkami stałymi.",
      " 75% miesięcznego uposażenia zasadniczego wraz z dodatkami stałymi.",
      " 150% miesięcznego uposażenia zasadniczego wraz z dodatkami stałymi.",
      " 200% miesięcznego uposażenia zasadniczego wraz z dodatkami stałymi."
    ],
    correct: 0
  },
  {
    question: "599. Służby w Policji NIE może pełnić obywatel, który:",
    answers: [
      " Był skazany prawomocnym wyrokiem sądu za przestępstwo lub przestępstwo skarbowe.",
      " Posiada wyłącznie obywatelstwo polskie.",
      " Posiada wykształcenie wyższe magisterskie.",
      " Korzysta z pełni praw publicznych."
    ],
    correct: 0
  },
  {
    question: "600. O pozbawieniu stopnia oficerskiego policjanta decyduje:",
    answers: [
      " Komendant Główny Policji.",
      " Minister Spraw Wewnętrznych i Administracji.",
      " Prezydent Rzeczypospolitej Polskiej.",
      " Wojewoda właściwy dla miejsca pełnienia służby."
    ],
    correct: 0
  },
  {
    question: "600a. O mianowaniu na pierwszy stopień oficerski (podkomisarz decyduje:",
    answers: [
      " Prezydent Rzeczypospolitej Polskiej na wniosek ministra właściwego do spraw wewnętrznych.",
      " Komendant Główny Policji.",
      " Prezes Rady Ministrów.",
      " Minister Spraw Wewnętrznych i Administracji samodzielnie."
    ],
    correct: 0
  },
  {
    question: "600b. O obniżeniu stopnia policyjnego (innego niż oficerski) decyduje:",
    answers: [
      " Przełożony właściwy do mianowania na ten stopień.",
      " Sąd honorowy przy Komendancie Głównym Policji.",
      " Bezpośredni przełożony policjanta.",
      " Prokurator prowadzący postępowanie przeciwko policjantowi."
    ],
    correct: 0
  },
  {
    question: "601. Stosunek służbowy policjanta powstaje w drodze mianowania na podstawie:",
    answers: [
      " Dobrowolnego zgłoszenia się do służby.",
      " Skierowania do pracy przez Powiatowy Urząd Pracy.",
      " Decyzji administracyjnej o przymusowym wcieleniu do służby.",
      " Zawarcia cywilnoprawnej umowy o świadczenie usług."
    ],
    correct: 0
  },
  {
    question: "602. Czas pełnienia służby policjanta został określony w wymiarze 40-godzinnego tygodnia służby w okresach rozliczeniowych:",
    answers: [
      " Półrocznych.",
      " Kwartalnych.",
      " Miesięcznych.",
      " Rocznych."
    ],
    correct: 0
  },
  {
    question: "603. Okres służby przygotowawczej w Policji wynosi:",
    answers: [
      " 3 lata.",
      " 2 lata.",
      " 12 miesięcy.",
      " 5 lat."
    ],
    correct: 0
  },
  {
    question: "604. Święto Policji obchodzone jest:",
    answers: [
      " 24 lipca.",
      " 11 listopada.",
      " 3 maja.",
      " 6 kwietnia."
    ],
    correct: 0
  },
  {
    question: "605. Policja składa się ze służby: kryminalnej, śledczej, spraw wewnętrznych, prewencyjnej, kontrterrorystycznej oraz wspomagającej, a także z:",
    answers: [
      " Policji sądowej.",
      " Żandarmerii Wojskowej.",
      " Straży Ochrony Kolei.",
      " Służby Więziennej."
    ],
    correct: 0
  },
  {
    question: "606. Przesłanką obligatoryjnego zwolnienia policjanta ze służby w Policji, jest orzeczenie:",
    answers: [
      " Trwałej niezdolności do służby przez komisję lekarską.",
      " Czasowej niezdolności do służby trwającej powyżej 30 dni.",
      " Ograniczonej zdolności do służby, jeżeli nie ma wakatu na odpowiednim stanowisku.",
      " Urodzenia drugiego dziecka w trakcie trwania służby przygotowawczej."
    ],
    correct: 0
  },
  {
    question: "607. Policjant skierowany do szkoły lub na przeszkolenie albo na studia w kraju:",
    answers: [
      " Otrzymuje uposażenie oraz inne należności pieniężne.",
      " Nie otrzymuje uposażenia, przysługuje mu jedynie stypendium socjalne.",
      " Otrzymuje 50% uposażenia zasadniczego.",
      " Jest urlopowany bezpłatnie na czas trwania nauki."
    ],
    correct: 0
  },
  {
    question: "608. Policjantowi przysługuje nagroda jubileuszowa w wysokości miesięcznego uposażenia zasadniczego wraz z dodatkami o charakterze stałym po 20 latach służby w wysokości:",
    answers: [
      " 75%.",
      " 100%.",
      " 50%.",
      " 25%."
    ],
    correct: 0
  },
  {
    question: "608a. Nagroda jubileuszowa w wysokości 100% miesięcznego uposażenia przysługuje policjantowi po:",
    answers: [
      " 25 latach służby.",
      " 20 latach służby.",
      " 30 latach służby.",
      " 35 latach służby."
    ],
    correct: 0
  },
  {
    question: "609. Policjantowi, w związku z mianowaniem na stałe, przysługuje zasiłek na zagospodarowanie w wysokości:",
    answers: [
      " Jednomiesięcznego uposażenia zasadniczego wraz z dodatkami o charakterze stałym, należnymi w dniu mianowania na stałe.",
      " Trzymiesięcznego uposażenia zasadniczego wraz z dodatkami o charakterze stałym, należnymi w dniu mianowania na stałe.",
      " Dwukrotności przeciętnego wynagrodzenia w sektorze przedsiębiorstw.",
      " Stałej kwoty bazowej określonej w ustawie budżetowej na dany rok."
    ],
    correct: 0
  },
  {
    question: "610. Uposażenie policjanta składa się:",
    answers: [
      " Z uposażenia zasadniczego i z dodatków do uposażenia.",
      " Wyłącznie z uposażenia zasadniczego i premii uznaniowej.",
      " Z wynagrodzenia za pracę oraz ekwiwalentu za umundurowanie.",
      " Z uposażenia bazowego i dodatku stażowego, inne dodatki są opcjonalne."
    ],
    correct: 0
  },
  {
    question: "610a. Jakie dodatki do uposażenia mają charakter stały (zgodnie z ustawą)?",
    answers: [
      " Dodatek za stopień, dodatek funkcyjny i dodatek za wysługę lat.",
      " Dodatek za pracę w godzinach nadliczbowych i dodatek świąteczny.",
      " Dodatek motywacyjny i nagroda roczna.",
      " Dodatek mieszkaniowy i równoważnik za brak lokalu."
    ],
    correct: 0
  },
  {
    question: "611. Policjantowi przysługuje prawo do corocznego płatnego urlopu wypoczynkowego w wymiarze:",
    answers: [
      " 26 dni roboczych.",
      " 20 dni roboczych.",
      " 30 dni kalendarzowych.",
      " 35 dni roboczych."
    ],
    correct: 0
  },
  {
    question: "611a. Policjantowi przysługuje coroczny płatny urlop dodatkowy w wymiarze do 13 dni roboczych z tytułu:",
    answers: [
      " Pełnienia służby w warunkach szczególnie uciążliwych lub szkodliwych dla zdrowia albo osiągnięcia określonego wieku lub stażu służby.",
      " Posiadania wyższego wykształcenia kierunkowego.",
      " Wychowywania co najmniej trójki dzieci (Karta Dużej Rodziny).",
      " Pełnienia służby w porze nocnej w wymiarze przekraczającym 100 godzin rocznie."
    ],
    correct: 0
  },
  {
    question: "612. Do korpusu szeregowych Policji zaliczamy stopnie:",
    answers: [
      " Posterunkowy i starszy posterunkowy.",
      " Szeregowy i starszy szeregowy.",
      " Posterunkowy i sierżant.",
      " Kadet i starszy kadet."
    ],
    correct: 0
  },
  {
    question: "613. Osobę zgłaszającą się do podjęcia służby w Policji mianuje się policjantem w służbie przygotowawczej, na okres:",
    answers: [
      " 3 lat.",
      " 2 lat.",
      " 1 roku.",
      " 5 lat."
    ],
    correct: 0
  },
{
"question": "614. Kiedy została uchwalona ustawa o Policji?",
"answers": [
"6 kwietnia 1990 r.",
"6 maja 1990 r.",
"16 kwietnia 1990 r.",
"16 maja 1990 r."
],
"correct": 0
},
{
"question": "615. Z jaką datą uchwalono obowiązujący Kodeks karny?",
"answers": [
"6 czerwca 1997 r.",
"6 lipca 1997 r.",
"16 czerwca 1997 r.",
"6 czerwca 1998 r."
],
"correct": 0
},
{
"question": "616. Kiedy uchwalono obecnie obowiązujący Kodeks postępowania karnego?",
"answers": [
"6 czerwca 1997 r.",
"1 września 1998 r.",
"6 lipca 1997 r.",
"1 stycznia 1998 r."
],
"correct": 0
},
{
"question": "617. Z jaką datą został uchwalony Kodeks karny wykonawczy?",
"answers": [
"6 czerwca 1997 r.",
"6 sierpnia 1997 r.",
"1 września 1997 r.",
"6 czerwca 1996 r."
],
"correct": 0
},
{
"question": "618. Z jaką datą uchwalono Kodeks karny skarbowy?",
"answers": [
"10 września 1999 r.",
"10 października 1999 r.",
"1 września 1999 r.",
"10 września 1998 r."
],
"correct": 0
},
{
"question": "619. Z jaką datą uchwalono obowiązujący Kodeks wykroczeń?",
"answers": [
"20 maja 1971 r.",
"20 czerwca 1971 r.",
"21 maja 1971 r.",
"20 maja 1970 r."
],
"correct": 0
},
{
"question": "620. Na czym polega zasada domniemania niewinności w polskim prawie karnym?",
"answers": [
"Oskarżonego uważa się za niewinnego, dopóki wina jego nie zostanie udowodniona i stwierdzona prawomocnym wyrokiem sądu.",
"Oskarżonego uważa się za niewinnego, dopóki wina jego nie zostanie udowodniona i stwierdzona nieprawomocnym wyrokiem sądu.",
"Podejrzanego uważa się za niewinnego, dopóki prokurator nie wniesie aktu oskarżenia do właściwego sądu.",
"Oskarżonego uważa się za niewinnego tylko w przypadku całkowitego braku bezpośrednich dowodów jego winy na etapie postępowania przygotowawczego."
],
"correct": 0
},
{
"question": "621. Zgodnie z Konstytucją RP, zasadę trójpodziału władzy realizują:",
"answers": [
"Władzę ustawodawczą sprawują Sejm i Senat, władzę wykonawczą Prezydent RP i Rada Ministrów, a władzę sądowniczą sądy i trybunały.",
"Władzę ustawodawczą sprawuje Sejm, władzę wykonawczą Prezydent RP i Rada Ministrów, a władzę sądowniczą Sąd Najwyższy.",
"Władzę ustawodawczą sprawują Sejm i Senat, władzę wykonawczą wyłącznie Rada Ministrów, a władzę sądowniczą sądy powszechne.",
"Władzę ustawodawczą sprawuje Zgromadzenie Narodowe, władzę wykonawczą Prezydent RP, a władzę sądowniczą sądy i trybunały."
],
"correct": 0
},
{
"question": "622. Czym w prawie jest \"vacatio legis\"?",
"answers": [
"Jest to okres pomiędzy publikacją aktu prawnego w dzienniku urzędowym a jego wejściem w życie.",
"Jest to okres pomiędzy uchwaleniem aktu prawnego przez Sejm a jego podpisaniem przez Prezydenta RP.",
"Jest to czas, w którym dany akt prawny bezpowrotnie traci swoją moc obowiązującą.",
"Jest to okres pomiędzy wejściem w życie ustawy a wydaniem do niej odpowiednich rozporządzeń wykonawczych."
],
"correct": 0
},
{
"question": "623. Co oznacza w prawie rzymska zasada \"Ignorantia iuris nocet\" (nieznajomość prawa szkodzi)?",
"answers": [
"Oznacza, że nie można zasłaniać się nieznajomością normy prawnej, aby uniknąć odpowiedzialności za jej naruszenie.",
"Oznacza, że organ państwowy nie może nałożyć kary na obywatela, jeśli ten bezspornie udowodni, że nie znał danego przepisu.",
"Oznacza, że prawo działa wstecz wyłącznie wtedy, gdy sprawca nie miał świadomości o istnieniu nowelizacji przepisu.",
"Oznacza, że udokumentowana nieznajomość prawa jest obligatoryjną okolicznością łagodzącą przy wymierzaniu kary przez sąd."
],
"correct": 0
},
{
"question": "624. Zgodnie z art. 7 Kodeksu karnego, zbrodnią jest czyn zabroniony:",
"answers": [
"Zagrożony karą pozbawienia wolności na czas nie krótszy od lat 3 albo karą surowszą.",
"Zagrożony karą pozbawienia wolności na czas nie krótszy od lat 5 albo karą surowszą.",
"Zagrożony karą pozbawienia wolności na czas nie krótszy od lat 3, niezależnie od możliwości nadzwyczajnego złagodzenia kary.",
"Zagrożony karą pozbawienia wolności powyżej lat 3 albo karą dożywotniego pozbawienia wolności."
],
"correct": 0
},
{
"question": "625. Zgodnie z art. 8 Kodeksu karnego, występek można popełnić:",
"answers": [
"Zarówno umyślnie, jak i nieumyślnie, jeżeli ustawa tak stanowi.",
"Tylko umyślnie, chyba że dany czyn stanowi jednocześnie zbrodnię.",
"Zarówno umyślnie, jak i nieumyślnie w każdym przypadku przewidzianym w części szczególnej Kodeksu karnego.",
"Tylko nieumyślnie, ponieważ wszystkie czyny umyślne stanowią zbrodnię."
],
"correct": 0
},
{
"question": "626. Zgodnie z art. 25 Kodeksu karnego, obrona konieczna zachodzi wtedy, gdy:",
"answers": [
"Odpiera się bezpośredni, bezprawny zamach na jakiekolwiek dobro chronione prawem.",
"Odpiera się bezpośredni, bezprawny zamach wyłącznie na życie lub zdrowie ludzkie.",
"Odpiera się potencjalny, bezprawny zamach na dobro własne lub dobro innej osoby.",
"Odpiera się bezpośredni zamach na mienie, pod warunkiem że jego wartość przekracza próg ustawowy."
],
"correct": 0
},
{
"question": "627. Zgodnie z art. 26 Kodeksu karnego (stan wyższej konieczności), nie popełnia przestępstwa, kto działa w celu uchylenia bezpośredniego niebezpieczeństwa:",
"answers": [
"Jeżeli niebezpieczeństwa nie można inaczej uniknąć, a dobro poświęcone nie przedstawia wartości oczywiście wyższej od dobra ratowanego.",
"Jeżeli niebezpieczeństwa nie można inaczej uniknąć, a dobro poświęcone ma dokładnie taką samą wartość jak dobro ratowane.",
"Jeżeli niebezpieczeństwa można było uniknąć w inny sposób, ale sprawca wybrał poświęcenie dobra o wartości niższej niż dobro ratowane.",
"Jeżeli niebezpieczeństwa nie można inaczej uniknąć, a dobro poświęcone przedstawia wartość znacznie wyższą od dobra ratowanego."
],
"correct": 0
},
{
"question": "628. Zgodnie z art. 1 Kodeksu wykroczeń, odpowiedzialności za wykroczenie podlega ten, kto popełnia czyn społecznie szkodliwy, zagrożony:",
"answers": [
"Karą aresztu, ograniczenia wolności, grzywny do 5000 złotych lub naganą.",
"Karą aresztu, ograniczenia wolności, grzywny do 50000 złotych lub naganą.",
"Karą aresztu, pozbawienia wolności, grzywny do 5000 złotych lub naganą.",
"Karą ograniczenia wolności, grzywny do 5000 złotych lub upomnieniem."
],
"correct": 0
},
{
"question": "629. Zgodnie z art. 5 Kodeksu wykroczeń, wykroczenie można popełnić:",
"answers": [
"Umyślnie, a także nieumyślnie, jeżeli ustawa tak stanowi.",
"Wyłącznie umyślnie, ponieważ czyny nieumyślne nie są karane z mocy Kodeksu wykroczeń.",
"Zarówno umyślnie, jak i nieumyślnie, w każdym z przypadków opisanych w części szczególnej Kodeksu wykroczeń.",
"Tylko wtedy, gdy sprawca miał zamiar bezpośredni jego popełnienia."
],
"correct": 0
},
{
"question": "630. Ile trwa kara aresztu za wykroczenie (zgodnie z art. 19 Kodeksu wykroczeń)?",
"answers": [
"Od 5 do 30 dni.",
"Od 1 do 30 dni.",
"Od 5 do 60 dni.",
"Od 14 do 30 dni."
],
"correct": 0
},
{
"question": "631. Młodocianym w rozumieniu Kodeksu karnego (art. 115 § 10) jest sprawca:",
"answers": [
"Który w chwili popełnienia czynu zabronionego nie ukończył 21 lat i w czasie orzekania w pierwszej instancji 24 lat.",
"Który w chwili popełnienia czynu zabronionego nie ukończył 18 lat i w czasie orzekania w pierwszej instancji 21 lat.",
"Który w chwili popełnienia czynu zabronionego nie ukończył 21 lat i w czasie orzekania w drugiej instancji 24 lat.",
"Który w chwili popełnienia czynu zabronionego nie ukończył 24 lat, bez względu na wiek w czasie orzekania."
],
"correct": 0
},
{
"question": "632. Zgodnie z art. 18 § 2 Kodeksu karnego, podżeganie polega na:",
"answers": [
"Nakłanianiu innej osoby do dokonania czynu zabronionego w zamiarze, aby go dokonała.",
"Udzieleniu innej osobie pomocy do dokonania czynu zabronionego w zamiarze, aby go dokonała.",
"Nakłanianiu innej osoby do dokonania czynu zabronionego, niezależnie od tego, czy miało się taki zamiar, czy działało się nieumyślnie.",
"Ułatwieniu innej osobie popełnienia czynu zabronionego poprzez fizyczne dostarczenie narzędzia."
],
"correct": 0
},
{
"question": "633. Zgodnie z art. 18 § 3 Kodeksu karnego, pomocnictwo polega na:",
"answers": [
"Ułatwieniu innej osobie popełnienia czynu zabronionego w zamiarze, aby go dokonała, w szczególności przez dostarczenie narzędzia, środka przewozu, udzielenie rady lub informacji.",
"Nakłonieniu innej osoby do popełnienia czynu zabronionego w zamiarze, aby go dokonała.",
"Kierowaniu wykonaniem czynu zabronionego przez inną osobę, w tym wydawaniu jej bezpośrednich poleceń.",
"Wykorzystaniu uzależnienia innej osoby i poleceniu jej wykonania czynu zabronionego, ułatwiając tym samym proces sprawczy."
],
"correct": 0
},
{
"question": "634. Co do zasady, jakie jest podstawowe rozróżnienie definicyjne między przestępstwem a wykroczeniem w polskim systemie prawnym?",
"answers": [
"Przestępstwem jest czyn zabroniony pod groźbą kary jako zbrodnia lub występek, natomiast wykroczeniem jest czyn społecznie szkodliwy, zagrożony karą aresztu, ograniczenia wolności, grzywny do 5000 zł lub naganą.",
"Przestępstwem jest czyn zabroniony pod groźbą bezwzględnej kary pozbawienia wolności, natomiast wykroczeniem jest czyn zabroniony zagrożony wyłącznie karą grzywny do 5000 zł lub naganą.",
"Przestępstwem jest czyn wysoce szkodliwy społecznie ścigany z oskarżenia publicznego, natomiast wykroczeniem jest czyn ścigany wyłącznie na wniosek pokrzywdzonego, zagrożony karą do 5000 zł.",
"Przestępstwem jest czyn zabroniony popełniony wyłącznie w sposób umyślny, natomiast wykroczeniem jest czyn zabroniony popełniony zawsze ze świadomą nieumyślnością."
],
"correct": 0
},
{
"question": "635. Co stanowi podstawowe kryterium rozgraniczające tzw. czyny przepołowione (np. kradzież, zniszczenie mienia) między przestępstwem a wykroczeniem?",
"answers": [
"Wartość wyrządzonej szkody lub wartość przedmiotu czynu zabronionego, określana mianem progu kwotowego, wynoszącego obecnie 800 zł.",
"Rodzaj winy sprawcy, gdzie czyn popełniony nieumyślnie jest kwalifikowany jako wykroczenie, a umyślnie jako przestępstwo.",
"Uprzednia karalność sprawcy, gdzie pierwszy popełniony czyn jest wykroczeniem, a każdy kolejny przestępstwem, niezależnie od wartości przedmiotu.",
"Wysokość ewentualnego wzbogacenia się sprawcy, o ile przekracza ona wartość stanowiącą równowartość minimalnego wynagrodzenia za pracę."
],
"correct": 0
},
{
"question": "636. Zgodnie z art. 2 Kodeksu karnego, odpowiedzialności karnej za przestępstwo skutkowe popełnione przez zaniechanie podlega ten:",
"answers": [
"Na kim ciążył prawny, szczególny obowiązek zapobiegnięcia skutkowi.",
"Na kim ciążył ogólny, moralny obowiązek zapobiegnięcia skutkowi, wynikający z powszechnie akceptowanych zasad współżycia społecznego.",
"Kto swoim uprzednim działaniem, choćby nieumyślnym, wywołał jakiekolwiek zagrożenie dla dóbr chronionych prawem.",
"Kto posiadał fizyczną możliwość i umiejętności zapobiegnięcia skutkowi, niezależnie od łączących go z pokrzywdzonym relacji prawnych."
],
"correct": 0
},
{
"question": "637. Zgodnie z art. 7 Kodeksu karnego, zbrodnią jest czyn zabroniony zagrożony karą pozbawienia wolności:",
"answers": [
"Na czas nie krótszy od lat 3 albo karą surowszą.",
"Powyżej lat 3 albo karą dożywotniego pozbawienia wolności.",
"Na czas nie krótszy od lat 5 albo karą surowszą.",
"Wymierzoną w latach, przy czym dolna granica ustawowego zagrożenia nie może być niższa niż rok."
],
"correct": 0
},
{
"question": "638. Wskaż w pełni prawdziwe twierdzenie dotyczące strony podmiotowej zbrodni w polskim prawie karnym:",
"answers": [
"Zbrodnię można popełnić tylko umyślnie.",
"Zbrodnię można popełnić zarówno umyślnie, jak i nieumyślnie, jeżeli ustawa karna w części szczególnej tak stanowi.",
"Zbrodnię można popełnić wyłącznie w zamiarze bezpośrednim, zamiar ewentualny jest w tym przypadku wykluczony.",
"Zbrodnię można popełnić umyślnie, a w wyjątkowych przypadkach sprowadzenia powszechnego niebezpieczeństwa, również przez lekkomyślność."
],
"correct": 0
},
{
"question": "639. Zgodnie z Kodeksem karnym, występkiem jest czyn zabroniony zagrożony grzywną powyżej 30 stawek dziennych albo powyżej 5000 złotych, karą ograniczenia wolności albo karą pozbawienia wolności przekraczającą:",
"answers": [
"1 miesiąc.",
"3 miesiące.",
"6 miesięcy.",
"1 rok."
],
"correct": 0
},
{
"question": "640. Zgodnie z art. 9 § 1 Kodeksu karnego, czyn zabroniony popełniony jest umyślnie, jeżeli sprawca:",
"answers": [
"Ma zamiar jego popełnienia, to jest chce go popełnić albo przewidując możliwość jego popełnienia, na to się godzi.",
"Ma zamiar jego popełnienia, to jest wyłącznie chce go popełnić, podejmując w tym celu określone, zaplanowane działania.",
"Przewiduje możliwość jego popełnienia i bezpodstawnie przypuszcza, że tego skutku uda mu się uniknąć.",
"Chce go popełnić albo nie przewiduje możliwości jego popełnienia, chociaż w danych okolicznościach może i powinien to przewidzieć."
],
"correct": 0
},
{
"question": "641. Tzw. zamiar ewentualny (dolus eventualis) w prawie karnym zachodzi wówczas, gdy sprawca:",
"answers": [
"Przewiduje możliwość popełnienia czynu zabronionego i na to się godzi.",
"Nie chce popełnić czynu zabronionego, ale z uwagi na rażące naruszenie zasad bezpieczeństwa do niego doprowadza.",
"Przewiduje możliwość popełnienia czynu zabronionego, ale bezpodstawnie przypuszcza, że tego uniknie.",
"Chce popełnić czyn zabroniony, jednak jego finalną realizację uzależnia od wystąpienia sprzyjających warunków zewnętrznych."
],
"correct": 0
},
{
"question": "642. Zamiar bezpośredni (dolus directus) charakteryzuje się w prawie karnym tym, że sprawca:",
"answers": [
"Chce popełnić czyn zabroniony.",
"Przewiduje możliwość popełnienia czynu zabronionego i na to się godzi, traktując to jako skutek uboczny.",
"Ma świadomość wysokiego prawdopodobieństwa popełnienia czynu i akceptuje ten stan rzeczy z obojętnością.",
"Działa pod wpływem silnego wzburzenia usprawiedliwionego okolicznościami i z tego powodu dąży do wyrządzenia szkody."
],
"correct": 0
},
{
"question": "643. Zgodnie z art. 9 § 2 Kodeksu karnego, czyn zabroniony popełniony jest nieumyślnie, jeżeli sprawca nie mając zamiaru jego popełnienia, popełnia go na skutek:",
"answers": [
"Niezachowania ostrożności wymaganej w danych okolicznościach, mimo że możliwość popełnienia tego czynu przewidywał albo mógł przewidzieć.",
"Rażącego naruszenia zasad bezpieczeństwa, mimo że miał pełną świadomość i godził się na finalne popełnienie tego czynu.",
"Braku należytej staranności, w sytuacji gdy możliwość popełnienia czynu przewidywał, akceptował i godził się na jego skutki.",
"Zbiegu nieszczęśliwych okoliczności losowych, których w żaden sposób nie mógł przewidzieć, mimo zachowania wymaganej ostrożności."
],
"correct": 0
},
{
"question": "644. Lekkomyślność (tzw. świadoma nieumyślność) w prawie karnym występuje wtedy, gdy sprawca:",
"answers": [
"Przewiduje możliwość popełnienia czynu zabronionego, ale bezpodstawnie przypuszcza, że tego uniknie.",
"Przewiduje możliwość popełnienia czynu zabronionego i wewnętrznie, w sposób bierny, na to się godzi.",
"Nie przewiduje możliwości popełnienia czynu zabronionego, chociaż obiektywnie może i powinien ją przewidzieć.",
"Działa z pierwotnym zamiarem popełnienia czynu zabronionego, ale skutek jego działania jest znacznie lżejszy od zamierzonego."
],
"correct": 0
},
{
"question": "645. Niedbalstwo (tzw. nieświadoma nieumyślność) w prawie karnym ma miejsce, gdy sprawca:",
"answers": [
"Nie przewiduje możliwości popełnienia czynu zabronionego, chociaż w danych okolicznościach może i powinien to przewidzieć.",
"Przewiduje możliwość popełnienia czynu zabronionego, ale bezpodstawnie przypuszcza, że dzięki swoim umiejętnościom tego uniknie.",
"Nie przewiduje możliwości popełnienia czynu zabronionego, a ponadto z uwagi na obiektywne warunki nie mógł tego przewidzieć.",
"Przewiduje możliwość popełnienia czynu zabronionego, lecz z powodu nagłego braku ostrożności nie udaje mu się zapobiec skutkowi."
],
"correct": 0
},
{
"question": "646. Zgodnie z art. 5 Kodeksu wykroczeń, na jakiej zasadzie opiera się wina przy popełnieniu wykroczenia?",
"answers": [
"Wykroczenie można popełnić zarówno umyślnie, jak i nieumyślnie, chyba że ustawa przewiduje odpowiedzialność tylko za wykroczenie umyślne.",
"Wykroczenie można popełnić wyłącznie umyślnie, a karalność nieumyślna zachodzi tylko w wyjątkowych wypadkach przewidzianych w ustawach szczególnych.",
"Wykroczenie zawsze i w każdym przypadku ujętym w kodeksie można popełnić wyłącznie z winy umyślnej.",
"Wykroczenie można popełnić umyślnie lub nieumyślnie, jednakże wykroczenia popełnione nieumyślnie zagrożone są wyłącznie najłagodniejszą karą nagany."
],
"correct": 0
},
{
"question": "647. Czy występek w rozumieniu Kodeksu karnego można popełnić nieumyślnie?",
"answers": [
"Tak, występek można popełnić także nieumyślnie, ale tylko wtedy, gdy ustawa tak wyraźnie stanowi.",
"Nie, ze względu na stopień społecznej szkodliwości, wszystkie występki można popełnić wyłącznie umyślnie.",
"Tak, zasada ogólna mówi, że każdy występek można popełnić zarówno umyślnie, jak i nieumyślnie, chyba że ustawa stanowi inaczej.",
"Tak, jednak wyłącznie w postaci niedbalstwa, gdyż postać lekkomyślności jest zarezerwowana wyłącznie dla zbrodni."
],
"correct": 0
},
{
"question": "648. Kluczową, subtelną różnicą między zamiarem ewentualnym (wina umyślna) a lekkomyślnością (wina nieumyślna) w prawie karnym jest:",
"answers": [
"Stosunek woluntatywny (woli) sprawcy do skutku – w zamiarze ewentualnym sprawca godzi się na popełnienie czynu, a w lekkomyślności nie godzi się, lecz bezpodstawnie przypuszcza, że go uniknie.",
"Element intelektualny (przewidywanie) – w zamiarze ewentualnym sprawca trafnie przewiduje skutek, a w lekkomyślności w ogóle go nie przewiduje.",
"Cel działania – w zamiarze ewentualnym sprawca wprost chce popełnić czyn zabroniony, a w lekkomyślności jedynie biernie się na niego godzi.",
"Stopień społecznej szkodliwości czynu – zamiar ewentualny może wystąpić tylko przy zbrodniach przeciwko życiu, a lekkomyślność przy występkach."
],
"correct": 0
},
{
"question": "649. Jak prawo karne traktuje zjawisko usiłowania na gruncie przepisów o przestępstwach oraz przepisów o wykroczeniach?",
"answers": [
"Usiłowanie przestępstwa jest zawsze karalne (z wyjątkami ustaleń dot. usiłowania nieudolnego), natomiast usiłowanie wykroczenia jest karalne tylko wtedy, gdy ustawa tak stanowi.",
"Usiłowanie przestępstwa zagrożone jest ułamkiem kary przewidzianej za dokonanie, a usiłowanie wykroczenia nie jest w polskim prawie karalne w ogóle.",
"Usiłowanie przestępstwa występuje i jest karalne tylko przy zbrodniach, a usiłowanie wykroczenia jest karalne przy wszystkich czynach opisanych w Kodeksie wykroczeń.",
"Nie ma żadnej różnicy strukturalnej – w obu reżimach prawnych usiłowanie czynu zabronionego jest zawsze i bezwzględnie karalne, tak jak jego dokonanie."
],
"correct": 0
},
{
"question": "650. Na czym polega istota przestępstwa skutkowego z zaniechania (tzw. przestępstwo materialne z zaniechania)?",
"answers": [
"Sprawca, na którym ciąży wynikający z prawa szczególny obowiązek zapobiegnięcia skutkowi, nie podejmuje wymaganego działania, co obiektywnie prowadzi do nastąpienia znamiennego skutku.",
"Sprawca w sposób celowy nie podejmuje żadnego działania obywatelskiego, przez co stwarza ogólne zagrożenie dla dóbr chronionych prawem, bez konieczności wystąpienia konkretnego skutku.",
"Sprawca celowo zaniecha prawnego działania w celu ułatwienia innej osobie popełnienia czynu zabronionego, stając się tym samym pomocnikiem do przestępstwa.",
"Każdy naoczny świadek zdarzenia, który nie udziela natychmiastowej pomocy pokrzywdzonemu, odpowiada za przestępstwo skutkowe z zaniechania, niezależnie od ciążącego na nim obowiązku."
],
"correct": 0
},
{
"question": "651. W kontekście analizy strony podmiotowej, w sytuacji gdy sprawca nie ma świadomości, że jego czyn wyczerpuje znamiona czynu zabronionego (np. nie wie, że obcuje płciowo z osobą poniżej 15 roku życia), mamy do czynienia z:",
"answers": [
"Błędem co do faktu (znamienia czynu zabronionego), co powoduje, że sprawca nie popełnia przestępstwa umyślnego.",
"Błędem co do prawa (nieznajomość prawa), co powoduje, że sprawca podlega łagodniejszej karze za przestępstwo umyślne.",
"Błędem co do faktu, który wyłącza całkowicie odpowiedzialność karną również za przestępstwa ścigane z winy nieumyślnej.",
"Błędem co do prawa, który stanowi obligatoryjną przesłankę do nadzwyczajnego złagodzenia kary pozbawienia wolności."
],
"correct": 0
},
{
"question": "652. Zgodnie z podziałem przestępstw, czyn zabroniony polegający na zniszczeniu, uszkodzeniu lub czynieniu niezdatną do użytku cudzej rzeczy (art. 288 KK) można popełnić:",
"answers": [
"Wyłącznie umyślnie, w obu postaciach zamiaru (bezpośrednim oraz ewentualnym).",
"Umyślnie, jak i nieumyślnie, z tym że zniszczenie nieumyślne ścigane jest wyłącznie na wniosek pokrzywdzonego.",
"Wyłącznie umyślnie w postaci zamiaru bezpośredniego, gdyż zniszczenie wymaga woli i celowego ukierunkowania działania sprawcy.",
"Tylko nieumyślnie, ponieważ celowe zniszczenie rzeczy pochłaniane jest przez przepisy o kradzieży z włamaniem lub przywłaszczeniu."
],
"correct": 0
},
{
"question": "653. Czy brak wiedzy o tym, że dany czyn jest zabroniony przez ustawę pod groźbą kary (nieświadomość bezprawności czynu - błąd co do prawa z art. 30 KK), uwalnia sprawcę od odpowiedzialności karnej?",
"answers": [
"Tak, ale tylko w sytuacji, gdy błąd ten był w pełni usprawiedliwiony; w przeciwnym razie sąd może jedynie nadzwyczajnie złagodzić karę.",
"Nie, nieznajomość prawa w żadnych okolicznościach nie uwalnia od odpowiedzialności karnej, gdyż obywatele mają bezwzględny obowiązek znać kodeksy.",
"Tak, w każdej sytuacji braku świadomości bezprawności sąd obligatoryjnie umarza postępowanie, gdyż niemożliwe jest przypisanie winy.",
"Tak, ale pod warunkiem, że czyn został popełniony na skutek lekkomyślności, a nie w zamiarze bezpośrednim."
],
"correct": 0
},
{
"question": "654. Zgodnie z art. 1 § 2 Kodeksu karnego, jak ustawodawca traktuje czyn, którego społeczna szkodliwość jest znikoma?",
"answers": [
"Nie stanowi przestępstwa czyn zabroniony, którego społeczna szkodliwość jest znikoma.",
"Nie podlega karze czyn zabroniony, którego społeczna szkodliwość jest znikoma.",
"Sąd obligatoryjnie nadzwyczajnie łagodzi karę za czyn zabroniony, którego społeczna szkodliwość jest znikoma.",
"Nie stanowi przestępstwa czyn zabroniony, którego społeczna szkodliwość jest nieznaczna."
],
"correct": 0
},
{
"question": "655. Zgodnie z art. 115 § 2 Kodeksu karnego, przy ocenie stopnia społecznej szkodliwości czynu sąd bierze pod uwagę:",
"answers": [
"Rodzaj i charakter naruszonego dobra, rozmiary wyrządzonej lub grożącej szkody, sposób i okoliczności popełnienia czynu, wagę naruszonych obowiązków, postać zamiaru, motywację sprawcy, rodzaj naruszonych reguł ostrożności i stopień ich naruszenia.",
"Rodzaj naruszonego dobra, uprzednią karalność sprawcy, jego zachowanie po popełnieniu przestępstwa, postać zamiaru, motywację sprawcy oraz rodzaj naruszonych reguł ostrożności.",
"Rodzaj i charakter naruszonego dobra, rozmiary szkody, sposób popełnienia czynu, wagę naruszonych obowiązków, postać zamiaru, a także warunki osobiste i majątkowe sprawcy.",
"Rodzaj i charakter naruszonego dobra, rozmiary wyrządzonej szkody, zachowanie sprawcy po popełnieniu czynu, naprawienie szkody, wagę naruszonych obowiązków oraz motywację sprawcy."
],
"correct": 0
},
{
"question": "656. Jak definiowana jest przesłanka społecznej szkodliwości w kontekście odpowiedzialności za wykroczenia (art. 1 § 1 Kodeksu wykroczeń)?",
"answers": [
"Odpowiedzialności za wykroczenie podlega ten tylko, kto popełnia czyn społecznie szkodliwy, zabroniony przez ustawę obowiązującą w czasie jego popełnienia pod groźbą kary.",
"Odpowiedzialności za wykroczenie podlega ten tylko, kto popełnia czyn wysoce społecznie szkodliwy, zabroniony przez ustawę obowiązującą w czasie jego popełnienia pod groźbą kary.",
"Odpowiedzialności za wykroczenie podlega ten tylko, kto popełnia czyn szkodliwy dla jednostki, zabroniony przez ustawę obowiązującą w czasie orzekania pod groźbą kary.",
"Odpowiedzialności za wykroczenie podlega ten, kto popełnia czyn o znikomej szkodliwości społecznej, zabroniony przez ustawę pod groźbą kary."
],
"correct": 0
},
{
"question": "657. W jakim momencie ustala się okoliczności decydujące o stopniu społecznej szkodliwości czynu?",
"answers": [
"Oceny stopnia społecznej szkodliwości czynu dokonuje się zawsze z uwzględnieniem okoliczności istniejących w chwili popełnienia czynu zabronionego.",
"Oceny stopnia społecznej szkodliwości czynu dokonuje się z uwzględnieniem okoliczności istniejących w chwili wydawania wyroku przez sąd pierwszej instancji.",
"Oceny stopnia społecznej szkodliwości czynu dokonuje się, biorąc pod uwagę głównie zachowanie sprawcy bezpośrednio po popełnieniu czynu oraz fakt naprawienia przez niego szkody.",
"Oceny stopnia społecznej szkodliwości czynu dokonuje się w oparciu o aktualny stan prawny i społeczny obowiązujący w momencie wniesienia aktu oskarżenia do sądu."
],
"correct": 0
},
{
"question": "658. Zgodnie z obowiązującym Kodeksem karnym, po jakim czasie ustaje karalność przestępstwa, gdy czyn stanowi zabójstwo?",
"answers": [
"Karalność przestępstwa ustaje, jeżeli od czasu jego popełnienia upłynęło 40 lat, gdy czyn stanowi zabójstwo.",
"Karalność przestępstwa ustaje, jeżeli od czasu jego popełnienia upłynęło 30 lat, gdy czyn stanowi zabójstwo.",
"Karalność przestępstwa ustaje, jeżeli od czasu jego popełnienia upłynęło 25 lat, gdy czyn stanowi zabójstwo.",
"Karalność przestępstwa ustaje, jeżeli od czasu jego popełnienia upłynęło 50 lat, gdy czyn stanowi zabójstwo."
],
"correct": 0
},
{
"question": "659. Po jakim czasie ustaje karalność w przypadku zbrodni innej niż zabójstwo?",
"answers": [
"Karalność przestępstwa ustaje, jeżeli od czasu jego popełnienia upłynęło 20 lat, gdy czyn stanowi inną zbrodnię.",
"Karalność przestępstwa ustaje, jeżeli od czasu jego popełnienia upłynęło 15 lat, gdy czyn stanowi inną zbrodnię.",
"Karalność przestępstwa ustaje, jeżeli od czasu jego popełnienia upłynęło 30 lat, gdy czyn stanowi inną zbrodnię.",
"Karalność przestępstwa ustaje, jeżeli od czasu jego popełnienia upłynęło 25 lat, gdy czyn stanowi inną zbrodnię."
],
"correct": 0
},
{
"question": "660. Jaki jest podstawowy termin przedawnienia karalności dla występku zagrożonego karą pozbawienia wolności przekraczającą 5 lat?",
"answers": [
"Karalność przestępstwa ustaje, jeżeli od czasu jego popełnienia upłynęło 15 lat.",
"Karalność przestępstwa ustaje, jeżeli od czasu jego popełnienia upłynęło 10 lat.",
"Karalność przestępstwa ustaje, jeżeli od czasu jego popełnienia upłynęło 20 lat.",
"Karalność przestępstwa ustaje, jeżeli od czasu jego popełnienia upłynęło 5 lat, z możliwością jednorazowego przedłużenia."
],
"correct": 0
},
{
"question": "661. Zgodnie z art. 102 Kodeksu karnego, jak zmienia się bieg przedawnienia karalności, jeżeli w podstawowym okresie przedawnienia wszczęto postępowanie?",
"answers": [
"Karalność przestępstw zbrodni i cięższych występków ustaje z upływem 10 lat, a w pozostałych wypadkach z upływem 5 lat od zakończenia podstawowego okresu przedawnienia.",
"Karalność wszystkich przestępstw ustaje z upływem 10 lat od zakończenia podstawowego okresu przedawnienia, pod warunkiem przedstawienia zarzutów konkretnej osobie.",
"Karalność zbrodni ustaje z upływem 15 lat, a występków z upływem 10 lat od zakończenia podstawowego okresu przedawnienia.",
"Karalność przestępstw ustaje z upływem 10 lat, a w pozostałych wypadkach z upływem 5 lat od daty prawomocnego wniesienia aktu oskarżenia do właściwego sądu."
],
"correct": 0
},
{
"question": "662. Zgodnie z art. 105 Kodeksu karnego, do jakich przestępstw w polskim prawie karnym w ogóle nie stosuje się przepisów o przedawnieniu (nie ulegają przedawnieniu)?",
"answers": [
"Do zbrodni przeciwko pokojowi, ludzkości i przestępstw wojennych oraz do umyślnego: zabójstwa, ciężkiego uszkodzenia ciała, ciężkiego uszczerbku na zdrowiu lub zgwałcenia, popełnionego przez funkcjonariusza publicznego w związku z pełnieniem obowiązków służbowych.",
"Do zbrodni przeciwko pokojowi, ludzkości i przestępstw wojennych, a także do wszelkich występków o charakterze korupcyjnym popełnionych przez funkcjonariusza publicznego w związku z pełnieniem obowiązków.",
"Wyłącznie do zbrodni przeciwko pokojowi, ludzkości i przestępstw wojennych, niezależnie od tego, kto jest sprawcą i jaki był skutek jego działań.",
"Do zbrodni przeciwko pokojowi, ludzkości, przestępstw wojennych oraz do każdego przestępstwa, którego skutkiem była śmierć człowieka, niezależnie od formy winy sprawcy."
],
"correct": 0
},
{
"question": "663. Od jakiego momentu rozpoczyna się bieg przedawnienia w przypadku tzw. przestępstwa skutkowego (materialnego)?",
"answers": [
"W wypadku przestępstwa skutkowego bieg przedawnienia rozpoczyna się od czasu nastąpienia skutku.",
"W wypadku przestępstwa skutkowego bieg przedawnienia rozpoczyna się od czasu podjęcia przez sprawcę ostatniego działania lub zaniechania.",
"W wypadku przestępstwa skutkowego bieg przedawnienia rozpoczyna się od momentu ujawnienia tego przestępstwa organom ścigania.",
"W wypadku przestępstwa skutkowego bieg przedawnienia rozpoczyna się od prawomocnego postanowienia o wszczęciu postępowania przygotowawczego."
],
"correct": 0
},
{
"question": "664. Jakie są zasady przedawnienia karalności wykroczeń (art. 45 Kodeksu wykroczeń)?",
"answers": [
"Karalność wykroczenia ustaje, jeżeli od czasu jego popełnienia upłynął 1 rok; jeżeli w tym okresie wszczęto postępowanie, karalność wykroczenia ustaje z upływem 2 lat od zakończenia tego okresu (łączny maksymalny czas to 3 lata).",
"Karalność wykroczenia ustaje, jeżeli od czasu jego popełnienia upłynął 1 rok; jeżeli w tym okresie wszczęto postępowanie, karalność wykroczenia ustaje z upływem 1 roku od zakończenia tego okresu (łączny maksymalny czas to 2 lata).",
"Karalność wykroczenia ustaje, jeżeli od czasu jego popełnienia upłynęły 2 lata; jeżeli w tym okresie wszczęto postępowanie, karalność wykroczenia ustaje z upływem kolejnych 2 lat.",
"Karalność wykroczenia ustaje zawsze bezwarunkowo po upływie 3 lat od momentu jego popełnienia, niezależnie od faktu i terminu wszczęcia postępowania."
],
"correct": 0
},
{
"question": "665. Czym w prawie karnym różni się \"przedawnienie karalności\" od \"przedawnienia wykonania kary\"?",
"answers": [
"Przedawnienie karalności powoduje, że sprawcy nie można pociągnąć do odpowiedzialności i skazać, natomiast przedawnienie wykonania kary oznacza, że mimo prawomocnego wyroku skazującego nie można orzeczonej kary już wykonać.",
"Przedawnienie karalności dotyczy wyłącznie występków i wykroczeń, natomiast przedawnienie wykonania kary dotyczy wyłącznie zbrodni ujętych w Kodeksie karnym.",
"Przedawnienie karalności powoduje, że z mocy prawa zaciera się wpis w Krajowym Rejestrze Karnym, a przedawnienie wykonania kary pozwala na warunkowe zawieszenie jej odbywania.",
"Nie ma różnicy funkcjonalnej; oba pojęcia stosowane są zamiennie w orzecznictwie Sądu Najwyższego dla określenia niemożności ścigania sprawcy przestępstwa."
],
"correct": 0
},
{
"question": "666. Jaki jest termin przedawnienia wykonania kary w przypadku skazania na karę grzywny lub karę ograniczenia wolności (art. 103 Kodeksu karnego)?",
"answers": [
"Nie można wykonać kary, jeżeli od uprawomocnienia się wyroku skazującego upłynęło 10 lat.",
"Nie można wykonać kary, jeżeli od uprawomocnienia się wyroku skazującego upłynęło 5 lat.",
"Nie można wykonać kary, jeżeli od uprawomocnienia się wyroku skazującego upłynęło 15 lat.",
"Nie można wykonać kary, jeżeli od daty popełnienia przestępstwa upłynęło 10 lat, niezależnie od momentu uprawomocnienia wyroku."
],
"correct": 0
},
{
"question": "667. Zgodnie z art. 104 Kodeksu karnego, kiedy mamy do czynienia z tzw. spoczywaniem biegu przedawnienia?",
"answers": [
"Przedawnienie nie biegnie, jeżeli przepis ustawy nie pozwala na wszczęcie lub dalsze prowadzenie postępowania karnego; nie dotyczy to jednak braku wniosku albo oskarżenia prywatnego.",
"Przedawnienie nie biegnie, jeżeli podejrzany lub oskarżony przebywa za granicą lub w inny celowy sposób ukrywa się przed organami ścigania.",
"Przedawnienie biegnie nieprzerwanie, niezależnie od jakichkolwiek przeszkód prawnych czy faktycznych uniemożliwiających prowadzenie postępowania karnego.",
"Przedawnienie nie biegnie wyłącznie w przypadku, gdy pokrzywdzony nie złożył wniosku o ściganie sprawcy przestępstwa ściganego na wniosek."
],
"correct": 0
},
{
"question": "668. Po jakim czasie orzeczona kara lub środek karny za wykroczenie nie podlega wykonaniu (przedawnienie wykonania kary za wykroczenie - art. 45 § 3 Kodeksu wykroczeń)?",
"answers": [
"Orzeczona kara lub środek karny nie podlega wykonaniu, jeżeli od daty uprawomocnienia się rozstrzygnięcia upłynęły 3 lata.",
"Orzeczona kara lub środek karny nie podlega wykonaniu, jeżeli od daty uprawomocnienia się rozstrzygnięcia upłynęły 2 lata.",
"Orzeczona kara lub środek karny nie podlega wykonaniu, jeżeli od daty popełnienia wykroczenia upłynęło 5 lat.",
"Orzeczona kara lub środek karny nie podlega wykonaniu, jeżeli od daty wydania orzeczenia w pierwszej instancji upłynęły 3 lata."
],
"correct": 0
},
{
"question": "669. Czy na gruncie polskiego prawa karnego stopień społecznej szkodliwości czynu może wynosić \"zero\"?",
"answers": [
"Czyn o zerowej społecznej szkodliwości w ogóle nie jest czynem zabronionym. Stopień społecznej szkodliwości przestępstwa musi być większy niż znikomy.",
"Tak, stopień społecznej szkodliwości czynu może wynosić zero w przypadku tzw. przestępstw bezskutkowych, co zmusza sąd do obligatoryjnego umorzenia postępowania.",
"Tak, jednak wyłącznie w stanie wyższej konieczności, gdzie dobro ratowane ma identyczną wartość jak dobro poświęcone, a szkodliwość się zeruje.",
"Nie, w każdym przypadku popełnienia czynu ujętego w Kodeksie karnym społeczna szkodliwość zawsze jest traktowana jako co najmniej znaczna."
],
"correct": 0
},
{
"question": "670. Jak prawo karne chroni małoletnich w kontekście biegu terminów przedawnienia (art. 101 § 4 Kodeksu karnego)?",
"answers": [
"W wypadku przestępstw przeciwko życiu i zdrowiu, popełnionych na szkodę małoletniego, przedawnienie karalności nie może nastąpić wcześniej niż przed ukończeniem przez niego 30. roku życia.",
"W wypadku przestępstw popełnionych na szkodę małoletniego, przedawnienie karalności nie może nastąpić wcześniej niż przed ukończeniem przez niego 25. roku życia.",
"W wypadku jakichkolwiek przestępstw na szkodę małoletniego, okres przedawnienia ulega obligatoryjnemu podwojeniu, licząc od momentu popełnienia czynu zabronionego.",
"W wypadku przestępstw przeciwko życiu i zdrowiu, popełnionych na szkodę małoletniego, przedawnienie karalności nie może nastąpić wcześniej niż przed ukończeniem przez niego 21. roku życia."
],
"correct": 0
},
{
"question": "671. Jak liczy się przedawnienie karalności dla przestępstw ściganych z oskarżenia prywatnego?",
"answers": [
"Karalność ustaje z upływem roku od czasu, gdy pokrzywdzony dowiedział się o osobie sprawcy przestępstwa, nie później jednak niż z upływem 3 lat od czasu jego popełnienia.",
"Karalność ustaje z upływem 3 lat od czasu, gdy pokrzywdzony dowiedział się o osobie sprawcy, nie później jednak niż z upływem 5 lat od czasu jego popełnienia.",
"Karalność ustaje bezwzględnie z upływem roku od czasu popełnienia czynu, niezależnie od tego, kiedy pokrzywdzony poznał tożsamość sprawcy.",
"Karalność ustaje z upływem 5 lat od jego popełnienia, chyba że sprawca dobrowolnie naprawił szkodę, co natychmiastowo zamyka termin ścigania prywatnego."
],
"correct": 0
},
{
"question": "672. Kiedy, zgodnie z zasadami kodeksowymi, rozpoczyna się bieg przedawnienia w przypadku tzw. przestępstw trwałych (np. nielegalne posiadanie broni)?",
"answers": [
"W przypadku przestępstw trwałych bieg terminu przedawnienia karalności rozpoczyna się dopiero od momentu ustania stanu bezprawnego wywołanego zachowaniem sprawcy.",
"W przypadku przestępstw trwałych bieg terminu przedawnienia karalności rozpoczyna się z chwilą podjęcia przez sprawcę pierwszego zachowania inicjującego stan bezprawny.",
"W przypadku przestępstw trwałych przedawnienie biegnie niezależnie od trwania stanu bezprawnego, a jego początek liczony jest od dnia wniesienia aktu oskarżenia.",
"W przypadku przestępstw trwałych ustawa w ogóle nie przewiduje możliwości przedawnienia karalności."
],
"correct": 0
},
{
"question": "673. Czy instytucja przedawnienia narusza rzymską zasadę wyrażoną w Konstytucji, że każdego uważa się za niewinnego do czasu skazania prawomocnym wyrokiem?",
"answers": [
"Nie, ponieważ umorzenie postępowania z powodu przedawnienia karalności, choć stwierdza upływ czasu uniemożliwiający ukaranie, nie przełamuje domniemania niewinności, a osoba nie figuruje w rejestrze skazanych.",
"Tak, dlatego w przypadku przedawnienia karalności sąd wydaje wyrok uniewinniający, aby zachować zgodność z ustawą zasadniczą i prawem europejskim.",
"Nie, ponieważ przedawnienie jest równoznaczne ze stwierdzeniem winy oskarżonego przez sąd, z jednoczesnym odstąpieniem od wymierzenia jakiejkolwiek kary.",
"Tak, z tego powodu instytucja przedawnienia karalności może być zastosowana wyłącznie po przyznaniu się podejrzanego do winy na etapie postępowania przygotowawczego."
],
"correct": 0
},
{
"question": "674. Zgodnie z art. 5 Kodeksu karnego (zasada terytorialności), ustawę karną polską stosuje się do sprawcy, który popełnił czyn zabroniony:",
"answers": [
"Na terytorium Rzeczypospolitej Polskiej, jak również na polskim statku wodnym lub powietrznym, chyba że umowa międzynarodowa, której Rzeczpospolita Polska jest stroną, stanowi inaczej.",
"Na terytorium Rzeczypospolitej Polskiej oraz na polskim statku wodnym, zasada ta jednak nie rozciąga się na statki powietrzne przebywające w międzynarodowej przestrzeni.",
"Na terytorium Rzeczypospolitej Polskiej, bez żadnych wyjątków, nawet w sytuacji, gdy wiążąca umowa dwustronna z innym państwem stanowiłaby inaczej.",
"Wyłącznie na terytorium Rzeczypospolitej Polskiej, jak również na polskim statku wodnym lub powietrznym, ale tylko pod warunkiem, że sprawca był obywatelem polskim."
],
"correct": 0
},
{
"question": "675. Na czym polega zasada odpowiedzialności za przestępstwo popełnione za granicą przez obywatela polskiego (art. 109 Kodeksu karnego)?",
"answers": [
"Ustawę karną polską stosuje się do obywatela polskiego, który popełnił przestępstwo za granicą.",
"Ustawę karną polską stosuje się do obywatela polskiego, który popełnił przestępstwo za granicą, jednak wyłącznie w przypadku, gdy czyn ten stanowił zbrodnię.",
"Ustawę karną polską stosuje się do obywatela polskiego, który popełnił przestępstwo za granicą, tylko jeżeli państwo miejsca popełnienia czynu formalnie zrzeknie się jurysdykcji.",
"Ustawę karną polską stosuje się do obywatela polskiego za granicą jedynie w sytuacji, gdy pokrzywdzonym jest również obywatel polski."
],
"correct": 0
},
{
"question": "676. Co stanowi podstawowy warunek (tzw. warunek podwójnej karalności z art. 111 KK), aby obywatel polski mógł odpowiadać przed polskim sądem za czyn popełniony za granicą?",
"answers": [
"Warunkiem odpowiedzialności jest uznanie czynu za przestępstwo również przez ustawę obowiązującą w miejscu jego popełnienia.",
"Warunkiem odpowiedzialności jest uznanie czynu za przestępstwo przez ustawę obowiązującą w miejscu popełnienia, chyba że państwo to nie posiada skodyfikowanego prawa karnego.",
"Warunkiem odpowiedzialności jest udowodnienie, że sprawca wyjechał za granicę w celu uniknięcia odpowiedzialności karnej przed polskimi organami ścigania.",
"Warunkiem odpowiedzialności jest to, aby czyn w polskim prawie karnym był zagrożony karą pozbawienia wolności powyżej lat 3, niezależnie od prawa miejscowego."
],
"correct": 0
},
{
"question": "677. Zgodnie z Kodeksem karnym (art. 112), polską ustawę karną stosuje się niezależnie od przepisów obowiązujących w miejscu popełnienia czynu (wyjątek od podwójnej karalności) do obywatela polskiego oraz cudzoziemca w razie popełnienia za granicą:",
"answers": [
"Przestępstwa przeciwko bezpieczeństwu wewnętrznemu lub zewnętrznemu Rzeczypospolitej Polskiej, polskim urzędom lub funkcjonariuszom publicznym oraz przestępstwa fałszowania pieniędzy polskich.",
"Przestępstwa przeciwko bezpieczeństwu wewnętrznemu Rzeczypospolitej Polskiej, z wyłączeniem jednak przestępstw gospodarczych i fałszowania znaków urzędowych.",
"Jakiegokolwiek przestępstwa ściganego z oskarżenia publicznego, o ile narusza ono istotne interesy Skarbu Państwa lub spółek z udziałem państwa.",
"Przestępstwa o charakterze terrorystycznym, jednak tylko wtedy, gdy sprawca posiadał status funkcjonariusza obcego państwa w chwili czynu."
],
"correct": 0
},
{
"question": "678. Zgodnie z art. 3 § 1 Kodeksu wykroczeń, ustawę o wykroczeniach stosuje się do sprawcy, który popełnił wykroczenie:",
"answers": [
"Na terytorium Rzeczypospolitej Polskiej, jak również na polskim statku wodnym lub powietrznym.",
"Na terytorium Rzeczypospolitej Polskiej, ale nie stosuje się jej na statkach wodnych i powietrznych, chyba że przebywają na wodach terytorialnych RP.",
"Zarówno na terytorium Rzeczypospolitej Polskiej, jak i w placówkach dyplomatycznych obcych państw znajdujących się w Polsce, z wyłączeniem rezydencji ambasadorów.",
"Na terytorium Rzeczypospolitej Polskiej, z zastrzeżeniem, że wobec obywateli obcych państw zawsze stosuje się przepisy ich kraju macierzystego."
],
"correct": 0
},
{
"question": "679. Jak uregulowana jest w art. 3 § 2 Kodeksu wykroczeń kwestia odpowiedzialności za wykroczenie popełnione za granicą?",
"answers": [
"Za wykroczenie popełnione za granicą polskiej ustawy nie stosuje się, chyba że przepis szczególny stanowi inaczej.",
"Za wykroczenie popełnione za granicą polską ustawę stosuje się zawsze, o ile sprawca jest obywatelem polskim zamieszkałym na stałe w kraju.",
"Za wykroczenie popełnione za granicą polską ustawę stosuje się wyłącznie wtedy, gdy pokrzywdzonym jest Skarb Państwa lub obywatel polski.",
"Za wykroczenie popełnione za granicą polskiej ustawy nie stosuje się nigdy, bez jakichkolwiek wyjątków w przepisach szczególnych."
],
"correct": 0
},
{
"question": "680. Zgodnie z art. 10 § 1 Kodeksu karnego, podstawową granicą wieku warunkującą odpowiedzialność karną na zasadach ogólnych jest moment, w którym sprawca popełnia czyn zabroniony po ukończeniu:",
"answers": [
"17 lat.",
"18 lat.",
"15 lat.",
"16 lat."
],
"correct": 0
},
{
"question": "681. Zgodnie z art. 10 § 2 Kodeksu karnego, nieletni może odpowiadać na zasadach określonych w tym kodeksie, jeżeli dopuszcza się ściśle określonych, ciężkich przestępstw (np. zabójstwa, sprowadzenia katastrofy) po ukończeniu:",
"answers": [
"15 lat, a okoliczności sprawy oraz stopień rozwoju sprawcy, jego właściwości i warunki osobiste za tym przemawiają.",
"16 lat, pod warunkiem, że poprzednio stosowane wobec niego środki wychowawcze lub poprawcze okazały się bezskuteczne.",
"14 lat, wyłącznie w przypadku zbrodni zabójstwa ze szczególnym okrucieństwem, za zgodą sądu rodzinnego.",
"15 lat, przy czym w takim przypadku wymierzenie kary pozbawienia wolności jest obligatoryjne i nie podlega miarkowaniu."
],
"correct": 0
},
{
"question": "682. Jaka jest ogólna granica wiekowa odpowiedzialności za popełnienie wykroczenia, zgodnie z art. 8 Kodeksu wykroczeń?",
"answers": [
"Na zasadach określonych w ustawie odpowiada ten, kto popełnia czyn zabroniony po ukończeniu 17 lat.",
"Na zasadach określonych w ustawie odpowiada ten, kto popełnia czyn zabroniony po ukończeniu 18 lat.",
"Na zasadach określonych w ustawie odpowiada ten, kto w momencie orzekania przez sąd ukończył 17 lat, niezależnie od wieku w chwili czynu.",
"Na zasadach określonych w ustawie odpowiada ten, kto popełnia czyn zabroniony po ukończeniu 16 lat, jeśli działał w pełni umyślnie."
],
"correct": 0
},
{
"question": "683. Zgodnie z orzecznictwem i logiką prawa karnego, kim jest \"nieletni\" w odniesieniu do podstawowej granicy odpowiedzialności?",
"answers": [
"Jest to osoba, która w chwili popełnienia czynu zabronionego nie ukończyła 17 lat.",
"Jest to osoba, która w chwili popełnienia czynu zabronionego nie ukończyła 18 lat, ale ma ukończone 15 lat.",
"Jest to osoba, która w chwili wyrokowania nie ukończyła 18 lat, posiadająca ograniczoną zdolność do czynności prawnych.",
"Jest to każda osoba przed ukończeniem 15 roku życia, niezależnie od wagi popełnionego przez nią czynu."
],
"correct": 0
},
{
"question": "684. Zgodnie z art. 10 § 3 Kodeksu karnego, jakie ograniczenie w wymiarze kary stosuje się wobec nieletniego odpowiadającego na podstawie KK po ukończeniu 15 lat?",
"answers": [
"Orzeczona kara nie może przekroczyć dwóch trzecich górnej granicy ustawowego zagrożenia przewidzianego za przypisane mu przestępstwo.",
"Orzeczona kara nie może przekroczyć połowy górnej granicy ustawowego zagrożenia przewidzianego za przypisane mu przestępstwo.",
"Orzeczona kara bezwzględnie nie może przekroczyć 10 lat pozbawienia wolności, niezależnie od ustawowego zagrożenia.",
"Sąd może orzec karę w pełnym wymiarze, jednak nie może wymierzyć kary dożywotniego pozbawienia wolności ani kary 25 lat pozbawienia wolności."
],
"correct": 0
},
{
"question": "685. Zgodnie z definicją legalną zawartą w art. 12 § 1 Kodeksu karnego, czynem ciągłym jest:",
"answers": [
"Dwa lub więcej zachowań, podjętych w krótkich odstępach czasu w wykonaniu z góry powziętego zamiaru, które uważa się za jeden czyn zabroniony.",
"Dwa lub więcej zachowań, podjętych w dowolnych odstępach czasu, ale z wykorzystaniem tej samej sposobności, uważane za jeden czyn zabroniony.",
"Seria popełnionych wykroczeń, które z uwagi na łączną wartość przedmiotu czynu zostają połączone i uznane przez sąd za jedno przestępstwo.",
"Popełnienie dwóch lub więcej przestępstw tego samego rodzaju, zanim zapadł pierwszy wyrok skazujący co do któregokolwiek z nich."
],
"correct": 0
},
{
"question": "686. Jaki dodatkowy, bezwzględny warunek stawia art. 12 § 1 Kodeksu karnego, aby przyjąć czyn ciągły, jeżeli przedmiotem zamachu jest dobro osobiste (np. zdrowie, cześć)?",
"answers": [
"Warunkiem uznania wielości zachowań za jeden czyn ciągły jest w tym przypadku tożsamość pokrzywdzonego.",
"Warunkiem jest, aby sprawca posługiwał się w stosunku do wszystkich pokrzywdzonych tym samym sposobem działania (modus operandi).",
"W przypadku dóbr osobistych prawo karne w ogóle wyklucza możliwość zastosowania konstrukcji czynu ciągłego.",
"Warunkiem jest udowodnienie, że skutki naruszenia dóbr osobistych u różnych pokrzywdzonych zsumowały się, tworząc wspólną szkodę o znacznych rozmiarach."
],
"correct": 0
},
{
"question": "687. Zgodnie z wprowadzonym do Kodeksu karnego art. 12 § 2 (ciąg wykroczeń stający się przestępstwem), odpowiada jak za jeden czyn zabroniony wyczerpujący znamiona przestępstwa ten, kto:",
"answers": [
"W krótkich odstępach czasu, z wykorzystaniem tej samej albo takiej samej sposobności lub w podobny sposób popełnia dwa lub więcej umyślnych wykroczeń przeciwko mieniu, jeżeli łączna wartość mienia uzasadnia odpowiedzialność za przestępstwo.",
"W dowolnym czasie na przestrzeni roku popełnia co najmniej trzy wykroczenia przeciwko mieniu, niezależnie od tego, czy działał umyślnie, czy nieumyślnie.",
"W krótkich odstępach czasu popełnia dwa lub więcej wykroczeń drogowych, które z uwagi na recydywę kwalifikowane są łącznie jako przestępstwo.",
"Z góry powziętym zamiarem popełnia szereg wykroczeń o zróżnicowanym charakterze, jeżeli ich łączna społeczna szkodliwość jest znaczna."
],
"correct": 0
},
{
"question": "688. Kluczową różnicą dogmatyczną pomiędzy czynem ciągłym (art. 12 KK) a ciągiem przestępstw (art. 91 KK) jest to, że:",
"answers": [
"Przy czynie ciągłym wielość zachowań stanowi obiektywnie jeden czyn zabroniony (jedno przestępstwo), natomiast ciąg przestępstw to wielość odrębnych przestępstw, za które wymierza się jedną karę.",
"Czyn ciągły dotyczy wyłącznie przestępstw popełnionych na szkodę jednej osoby, a ciąg przestępstw obejmuje czyny popełnione przeciwko różnym osobom.",
"Czyn ciągły występuje jedynie w przypadku przestępstw materialnych (skutkowych), a ciąg przestępstw stosuje się do przestępstw formalnych (bezskutkowych).",
"Przy czynie ciągłym sąd obligatoryjnie nadzwyczajnie obostrza karę, podczas gdy przy ciągu przestępstw wymierza karę wyłącznie w granicach zwykłego ustawowego zagrożenia."
],
"correct": 0
},
{
"question": "689. Jaką cechę strony podmiotowej musi bezwzględnie spełniać sprawca, aby jego działania mogły zostać uznane za czyn ciągły na podstawie art. 12 § 1 KK?",
"answers": [
"Musi działać w wykonaniu \"z góry powziętego zamiaru\", co oznacza, że już przy pierwszym zachowaniu miał wolę i plan zrealizowania wszystkich zachowań składających się na całość.",
"Musi działać w \"odnawiającym się zamiarze\", gdzie przy każdym kolejnym zachowaniu na nowo podejmuje decyzję o popełnieniu przestępstwa.",
"Musi działać wyłącznie w zamiarze ewentualnym, gdyż zamiar bezpośredni wyklucza rozciągnięcie działań w czasie na kilkanaście etapów.",
"Może działać zarówno umyślnie (w jakimkolwiek zamiarze), jak i nieumyślnie, o ile zachowania te są tożsame rodzajowo i podjęte w krótkim czasie."
],
"correct": 0
},
{
"question": "690. W którym momencie, na gruncie prawa karnego (art. 6 KK), następuje ostateczne \"popełnienie\" czynu ciągłego dla celów obliczania terminów (np. przedawnienia)?",
"answers": [
"Czasem popełnienia czynu ciągłego jest czas, w którym sprawca zakończył ostatnie z zachowań składających się na ten czyn zabroniony.",
"Czasem popełnienia czynu ciągłego jest czas, w którym sprawca podjął pierwsze zachowanie rozpoczynające jego przestępczy proceder.",
"Czasem popełnienia czynu ciągłego jest umowna uśredniona data pomiędzy pierwszym a ostatnim zachowaniem sprawcy.",
"Czas popełnienia rozpatruje się oddzielnie dla każdego z zachowań wchodzących w skład czynu ciągłego, co skutkuje odrębnym biegiem przedawnienia."
],
"correct": 0
},
{
"question": "691. Jak Kodeks karny definiuje miejsce popełnienia czynu zabronionego w kontekście czynu ciągłego?",
"answers": [
"Miejscem popełnienia jest każde miejsce, w którym sprawca działał w ramach któregokolwiek z zachowań składających się na czyn ciągły, albo gdzie skutek nastąpił lub miał nastąpić.",
"Miejscem popełnienia jest wyłącznie to miejsce, w którym sprawca podjął pierwsze zachowanie inicjujące czyn ciągły, determinujące jurysdykcję.",
"Miejscem popełnienia jest wyłącznie to miejsce, w którym sprawca zakończył swój proceder, uwieńczając wykonanie z góry powziętego zamiaru.",
"Miejscem popełnienia jest miejsce, w którym zrealizowano zachowanie powodujące największą wartość szkody materialnej z całego procederu."
],
"correct": 0
},
{
"question": "692. Jaki skutek procesowy w kontekście powagi rzeczy osądzonej (res iudicata) rodzi prawomocne skazanie sprawcy za czyn ciągły?",
"answers": [
"Prawomocne skazanie za czyn ciągły stoi na przeszkodzie późniejszemu pociągnięciu sprawcy do odpowiedzialności za inne, nieujawnione wcześniej zachowania, które stanowiłyby element tego samego czynu ciągłego.",
"Prawomocne skazanie za czyn ciągły nie blokuje możliwości wytoczenia kolejnego procesu, jeśli organy ścigania odkryją inne zachowania z tego samego okresu; wyrok ulega wtedy sumowaniu.",
"Skazanie traci swoją moc ex tunc, jeśli wyjdzie na jaw nowe zachowanie, a sąd musi obligatoryjnie wznowić całe postępowanie od nowa w trybie kasacyjnym.",
"Występuje przeszkoda procesowa ograniczona tylko do 5 lat; po tym czasie organy mogą osądzić sprawcę za te same ukryte elementy czynu ciągłego bez ograniczeń."
],
"correct": 0
},
{
"question": "693. Jak oceniana jest odpowiedzialność karna w specyficznej sytuacji wiekowej, gdy sprawca rozpoczął zachowania składające się na czyn ciągły jako nieletni (mając np. 16 lat), a ostatnie zachowanie w ramach tego czynu zrealizował mając już ukończone 17 lat?",
"answers": [
"Sprawca odpowiada za cały czyn ciągły na zasadach ogólnych określonych w Kodeksie karnym (jako dorosły), ponieważ ostatecznym czasem popełnienia czynu jest moment jego zakończenia.",
"Sprawca odpowiada za cały czyn ciągły wyłącznie w trybie Ustawy o wspieraniu i resocjalizacji nieletnich, gdyż decydujące jest to, że zamiar powziął będąc osobą nieletnią.",
"Sąd dokonuje matematycznego podziału czynu ciągłego: zachowania do 17 roku życia sądzi sąd rodzinny, a zachowania po 17 roku życia sądzi sąd powszechny.",
"Czyn ciągły ulega obligatoryjnemu umorzeniu ze względu na brak możliwości jednoznacznego ustalenia właściwości sądu i granicy odpowiedzialności."
],
"correct": 0
},
{
"question": "694. Jakie środki zabezpieczające przewiduje obecnie Kodeks karny (art. 93a § 1 KK)?",
"answers": [
"Elektroniczna kontrola miejsca pobytu, terapia, terapia uzależnień oraz pobyt w zakładzie psychiatrycznym.",
"Elektroniczna kontrola miejsca pobytu, praca społecznie użyteczna, terapia uzależnień oraz pobyt w zakładzie karnym.",
"Terapia, terapia uzależnień, dozór kuratora oraz dozór policji połączony z zakazem opuszczania kraju.",
"Pobyt w zakładzie psychiatrycznym, zakaz opuszczania kraju, terapia psychiatryczna oraz przepadek mienia."
],
"correct": 0
},
{
"question": "695. Jaka jest kluczowa przesłanka pozwalająca sądowi na orzeczenie wobec sprawcy środka zabezpieczającego w postaci pobytu w zakładzie psychiatrycznym (art. 93b § 1 i 93g KK)?",
"answers": [
"Sąd orzeka pobyt w odpowiednim zakładzie psychiatrycznym tylko wtedy, gdy jest to niezbędne, aby zapobiec ponownemu popełnieniu przez sprawcę czynu zabronionego o znacznej społecznej szkodliwości.",
"Sąd orzeka pobyt w zakładzie psychiatrycznym zawsze, gdy sprawca w chwili czynu był całkowicie niepoczytalny, niezależnie od stopnia społecznej szkodliwości jego czynu.",
"Sąd orzeka pobyt w zakładzie psychiatrycznym tylko na wniosek biegłych psychiatrów, o ile popełniony czyn był zagrożony karą powyżej 3 lat pozbawienia wolności.",
"Sąd orzeka pobyt w zakładzie psychiatrycznym wyłącznie wtedy, gdy sprawca działał w warunkach recydywy, a jego nieskorygowany stan psychiczny zagraża bezpośrednio porządkowi publicznemu."
],
"correct": 0
},
{
"question": "696. W jaki sposób ustawa karna określa czas trwania orzeczonych środków zabezpieczających (art. 93b § 2 KK)?",
"answers": [
"Czasu pobytu w zakładzie psychiatrycznym oraz czasu trwania innych środków zabezpieczających nie określa się z góry.",
"Czas pobytu w zakładzie psychiatrycznym określa się z góry na okres nie dłuższy niż maksymalne ustawowe zagrożenie karą za przypisany czyn.",
"Czas trwania środków zabezpieczających określa się z góry, z możliwością jego przedłużania co 6 miesięcy przez sąd penitencjarny.",
"Czas pobytu w zakładzie psychiatrycznym nie może przekroczyć sztywnej granicy 10 lat, po czym sąd obligatoryjnie zarządza zwolnienie sprawcy."
],
"correct": 0
},
{
"question": "697. Jak Kodeks karny definiuje „korzyść majątkową lub osobistą” na gruncie przepisów ogólnych (art. 115 § 4 KK)?",
"answers": [
"Korzyścią majątkową lub osobistą jest korzyść zarówno dla siebie, jak i dla kogokolwiek innego.",
"Korzyścią majątkową lub osobistą jest wyłącznie korzyść przysparzająca obiektywnego zysku samemu sprawcy czynu zabronionego.",
"Korzyścią majątkową jest przysporzenie majątku wyłącznie dla siebie lub osób wchodzących w skład kręgu osób najbliższych dla sprawcy.",
"Korzyścią majątkową jest każde przysporzenie mienia, którego obiektywna wartość rynkowa przekracza równowartość minimalnego wynagrodzenia za pracę."
],
"correct": 0
},
{
"question": "698. Co zgodnie z definicją z Kodeksu karnego (art. 115 § 9a KK) kwalifikuje się jako kradzież szczególnie zuchwała?",
"answers": [
"Jest to m.in. kradzież, której sprawca swoim zachowaniem wykazuje postawę lekceważącą lub wyzywającą wobec posiadacza rzeczy lub innych osób, lub używa przemocy innego rodzaju niż przemoc wobec osoby.",
"Jest to m.in. kradzież, której sprawca dokonuje w obecności pokrzywdzonego, grożąc mu natychmiastowym użyciem niebezpiecznego narzędzia lub broni palnej w celu wymuszenia bierności.",
"Jest to m.in. kradzież polegająca na wyrwaniu rzeczy z ręki pokrzywdzonego w otwartej przestrzeni, niezależnie od tego, czy sprawca użył przy tym jakiejkolwiek formy nacisku fizycznego lub psychicznego.",
"Jest to m.in. kradzież, której sprawca celowo używa siły fizycznej wobec pokrzywdzonego w celu dokonania zaboru mienia o wartości przekraczającej próg 10 000 złotych."
],
"correct": 0
},
{
"question": "699. Które zdarzenie wyczerpuje znamiona kradzieży szczególnie zuchwałej ze względu na umiejscowienie przedmiotu wykonawczego (art. 115 § 9a pkt 2 KK)?",
"answers": [
"Kradzież mienia ruchomego znajdującego się bezpośrednio na osobie lub w noszonym przez nią ubraniu, z wyjątkiem kradzieży kieszonkowej.",
"Każda kradzież mienia ruchomego znajdującego się bezpośrednio na osobie, w tym również typowa i dokonywana niepostrzeżenie kradzież kieszonkowa.",
"Kradzież mienia ruchomego dokonywana z zamkniętego bagażu podręcznego, który pokrzywdzony ma bezpośrednio przy sobie w środkach komunikacji miejskiej.",
"Kradzież odzieży wierzchniej lub biżuterii bezpośrednio z osoby pokrzywdzonego, jednak popełniona wyłącznie przy użyciu niebezpiecznego narzędzia."
],
"correct": 0
},
{
"question": "700. Jakie zagrożenie ustawowe warunkuje przypisanie czynowi zabronionemu statusu przestępstwa o charakterze terrorystycznym (art. 115 § 20 KK)?",
"answers": [
"Jest to czyn zabroniony zagrożony karą pozbawienia wolności, której górna granica wynosi co najmniej 5 lat.",
"Jest to czyn zabroniony zagrożony karą pozbawienia wolności, której górna granica wynosi co najmniej 3 lata.",
"Jest to czyn zabroniony zagrożony karą pozbawienia wolności, której dolna granica wynosi co najmniej 3 lata.",
"Jest to każdy czyn zabroniony zakwalifikowany wyłącznie jako zbrodnia, niezależnie od wymiaru sankcji karnej."
],
"correct": 0
},
{
"question": "701. Jaki cel musi przyświecać sprawcy, aby czyn został uznany za przestępstwo o charakterze terrorystycznym (art. 115 § 20 KK)?",
"answers": [
"Działanie sprawcy musi być podjęte m.in. w celu zmuszenia organu władzy publicznej Rzeczypospolitej Polskiej lub innego państwa albo organu organizacji międzynarodowej do podjęcia lub zaniechania określonych czynności.",
"Działanie sprawcy musi być podjęte wyłącznie w celu zmuszenia organu władzy wykonawczej Rzeczypospolitej Polskiej do natychmiastowej zmiany obowiązującego porządku prawnego.",
"Działanie sprawcy musi być podjęte w celu wywołania powszechnej paniki wśród ludności cywilnej, mającej na celu destabilizację gospodarki narodowej bez wysuwania konkretnych żądań politycznych.",
"Działanie sprawcy musi być podjęte z premedytacją w celu fizycznej eliminacji przedstawicieli najwyższych organów państwowych Rzeczypospolitej Polskiej."
],
"correct": 0
},
{
"question": "702. Jakie czyny zalicza się w polskim orzecznictwie i dogmatyce do tzw. przestępstw rozbójniczych?",
"answers": [
"Rozbój, kradzież rozbójniczą oraz wymuszenie rozbójnicze.",
"Kradzież z włamaniem, rozbój oraz kradzież szczególnie zuchwałą.",
"Wymuszenie rozbójnicze, oszustwo majątkowe oraz przywłaszczenie powierzonego mienia o znacznej wartości.",
"Rozbój, wymuszenie rozbójnicze oraz uszkodzenie cudzego mienia połączone z groźbą karalną."
],
"correct": 0
},
{
"question": "703. Na czym polega kluczowa różnica w znamionach między rozbojem (art. 280 KK) a kradzieżą rozbójniczą (art. 281 KK) w kontekście stosowania przemocy?",
"answers": [
"W kradzieży rozbójniczej sprawca używa przemocy bezpośrednio po dokonaniu kradzieży w celu utrzymania się w posiadaniu zabranej rzeczy, natomiast w rozboju używa przemocy w celu dokonania kradzieży (przed kradzieżą lub w jej trakcie).",
"W kradzieży rozbójniczej sprawca używa przemocy przed dokonaniem kradzieży, a w rozboju przemoc jest stosowana dopiero podczas zorganizowanej ucieczki z miejsca zdarzenia.",
"Rozbój polega wyłącznie na werbalnej groźbie użycia przemocy, natomiast kradzież rozbójnicza zawsze wymaga faktycznego naruszenia nietykalności cielesnej osoby pokrzywdzonej.",
"W obu przestępstwach moment użycia przemocy jest bez znaczenia, kluczowa jest jedynie całkowita wartość skradzionego mienia decydująca o kwalifikacji prawnej czynu."
],
"correct": 0
},
{
"question": "704. Co charakteryzuje występek o charakterze chuligańskim według legalnej definicji z art. 115 § 21 KK?",
"answers": [
"Jest to występek polegający na umyślnym zamachu m.in. na zdrowie, wolność, cześć lub nietykalność cielesną, popełniony publicznie i bez powodu albo z oczywiście błahego powodu, przez co sprawca okazuje rażące lekceważenie porządku prawnego.",
"Jest to występek polegający na każdym umyślnym przestępstwie przeciwko mieniu, popełnionym w zbiegowisku publicznym, przez co sprawca wprost okazuje lekceważenie dla powszechnie akceptowanych zasad współżycia społecznego.",
"Jest to występek popełniony wyłącznie podczas trwania masowych imprez sportowych lub artystycznych, charakteryzujący się grupowym użyciem niebezpiecznego narzędzia przeciwko funkcjonariuszom służb porządkowych.",
"Jest to czyn popełniony z użyciem bezpośredniej przemocy, publicznie i z oczywiście błahego powodu, przy czym obligatoryjnym warunkiem kwalifikacji chuligańskiej jest uprzednia karalność sprawcy za podobne zachowania."
],
"correct": 0
},
{
"question": "705. Jaki skutek wywołuje zakwalifikowanie czynu jako występku o charakterze chuligańskim dla wymiaru kary (zgodnie z art. 57a § 1 KK)?",
"answers": [
"Sąd wymierza karę przewidzianą za przypisane sprawcy przestępstwo w wysokości nie niższej od dolnej granicy ustawowego zagrożenia zwiększonego o połowę.",
"Sąd wymierza karę przewidzianą za przypisane sprawcy przestępstwo w wysokości nie niższej od górnej granicy ustawowego zagrożenia zmniejszonego o połowę.",
"Sąd obligatoryjnie wymierza karę pozbawienia wolności bez możliwości warunkowego zawieszenia jej wykonania, wymierzając ją w maksymalnym dopuszczalnym ustawowym wymiarze.",
"Sąd może obok kary pobawienia wolności wymierzyć obligatoryjną karę grzywny, pod warunkiem że sprawca dobrowolnie nie naprawił szkody wyrządzonej czynem."
],
"correct": 0
},
{
"question": "706. Czy zbrodnia (np. zabójstwo) może mieć na gruncie przepisów Kodeksu karnego \"charakter chuligański\"?",
"answers": [
"Nie, definicja ustawowa ujęta w art. 115 § 21 KK wyraźnie i jednoznacznie odnosi się wyłącznie do występków (występek o charakterze chuligańskim).",
"Tak, jeżeli zbrodnia została popełniona publicznie i bez racjonalnego powodu albo z oczywiście błahego powodu (np. zabójstwo bez motywu na ulicy).",
"Tak, każda zbrodnia popełniona publicznie i wywołująca powszechne zgorszenie lub panikę nabywa charakter chuligański powodujący nadzwyczajne obostrzenie kary.",
"Nie, ponieważ charakter chuligański jest w prawie polskim zarezerwowany wyłącznie i ściśle dla czynów opisanych w Kodeksie wykroczeń."
],
"correct": 0
},
{
"question": "707. Czym w doktrynie prawa karnego jest \"typ kwalifikowany\" przestępstwa?",
"answers": [
"Jest to odmiana przestępstwa podstawowego, która ze względu na dodatkowe znamiona (np. szczególne okrucieństwo, użycie broni) charakteryzuje się wyższym stopniem społecznej szkodliwości i jest zagrożona surowszą karą.",
"Jest to przestępstwo o mniejszym stopniu społecznej szkodliwości w stosunku do typu podstawowego, za które ustawa, biorąc pod uwagę szczególne okoliczności czynu, przewiduje łagodniejszy wymiar kary.",
"Jest to przestępstwo o wysokim stopniu sformalizowania, popełnione wyłącznie przez sprawcę posiadającego specjalne kwalifikacje zawodowe (np. pracownika banku, funkcjonariusza publicznego).",
"Jest to jedyny typ przestępstwa przewidziany w części szczególnej KK, dla którego sąd ma obowiązek obligatoryjnie orzec środek karny w postaci pozbawienia praw publicznych."
],
"correct": 0
},
{
"question": "708. Czym na gruncie prawa karnego różni się \"typ uprzywilejowany\" przestępstwa od przestępstwa w typie podstawowym?",
"answers": [
"Typ uprzywilejowany to odmiana przestępstwa podstawowego, która ze względu na dodatkowe znamiona łagodzące (np. silne wzburzenie usprawiedliwione okolicznościami, specyficzna motywacja) jest zagrożona przez ustawodawcę łagodniejszą karą.",
"Typ uprzywilejowany to przestępstwo, którego sprawca z uwagi na piastowaną funkcję i posiadany immunitet materialny nie podlega pociągnięciu do odpowiedzialności karnej na zasadach ogólnych.",
"Typ uprzywilejowany to czyn, który pomimo wyczerpania wszystkich ustawowych znamion przypisanych zbrodni, nie stanowi w ostatecznym rozrachunku przestępstwa z uwagi na jego znikomą szkodliwość społeczną.",
"Typ uprzywilejowany dotyczy wyłącznie przestępstw popełnionych przez sprawców młodocianych, u których wymierzenie łagodniejszej kary jest obowiązkiem wynikającym z dyrektyw prewencji szczególnej."
],
"correct": 0
},
{
"question": "709. Które z wymienionych zachowań stanowi w polskim prawie typ uprzywilejowany względem podstawowego typu zabójstwa (art. 148 § 1 KK)?",
"answers": [
"Zabójstwo popełnione pod wpływem silnego wzburzenia usprawiedliwionego okolicznościami (tzw. zabójstwo w afekcie - art. 148 § 4 KK).",
"Zabójstwo dokonane w wyniku motywacji zasługującej na szczególne potępienie, co potęguje ocenę winy sprawcy (art. 148 § 2 pkt 3 KK).",
"Zabójstwo popełnione ze szczególnym okrucieństwem wobec ofiary, wymagające od sprawcy specyficznego nasilenia złej woli (art. 148 § 2 pkt 1 KK).",
"Zabójstwo dokonane z użyciem materiałów wybuchowych lub innych narzędzi stwarzających powszechne niebezpieczeństwo dla życia (art. 148 § 2 pkt 4 KK)."
],
"correct": 0
},
{
"question": "710. Który z poniższych czynów zabronionych dogmatyka i Kodeks karny kwalifikują jako typ kwalifikowany w stosunku do zwykłej kradzieży (art. 278 § 1 KK)?",
"answers": [
"Kradzież z włamaniem, ze względu na konieczność pokonania przez sprawcę fizycznego zabezpieczenia chroniącego mienie (art. 279 § 1 KK).",
"Przywłaszczenie cudzej rzeczy znalezionej lub przypadkowo zatrzymanej przez sprawcę bez intencji pierwotnego zaboru (art. 284 § 3 KK).",
"Wypadek mniejszej wagi przy kradzieży mienia, uzasadniony obiektywnie niską szkodą i postawą samego sprawcy (art. 278 § 3 KK).",
"Zniszczenie lub uszkodzenie cudzej rzeczy w sposób celowy, uniemożliwiające jej dalsze normalne użytkowanie (art. 288 § 1 KK)."
],
"correct": 0
},
{
"question": "711. W jakim przypadku i celu sąd może zastosować środek zabezpieczający w postaci elektronicznej kontroli miejsca pobytu (art. 93a § 1 pkt 1 KK)?",
"answers": [
"Wobec sprawcy przestępstwa, jeżeli jest to niezbędne dla zapobieżenia ponownemu popełnieniu przez niego czynu zabronionego.",
"Wobec sprawcy każdego wykroczenia, o ile stwarza on realne obawy i zagrożenie ucieczki poza granice kraju w toku toczącego się postępowania.",
"Wyłącznie wobec sprawcy zwolnionego warunkowo z odbywania kary dożywotniego pozbawienia wolności, w wyznaczonym mu okresie próby.",
"Wobec skazanego na karę grzywny o wysokim wymiarze finansowym, dla zagwarantowania, że nie ukryje on swojego majątku i podda się egzekucji."
],
"correct": 0
},
{
"question": "712. Które ze wskazanych zachowań wypełnia znamiona zbrodni kwalifikowanej w postaci tzw. rozboju z użyciem niebezpiecznego narzędzia (art. 280 § 2 KK)?",
"answers": [
"Sprawca dokonuje rozboju m.in. posługując się bronią palną, nożem lub innym podobnie niebezpiecznym przedmiotem lub środkiem obezwładniającym albo działa w inny sposób bezpośrednio zagrażający życiu.",
"Sprawca dokonuje rozboju w zorganizowanej grupie przestępczej liczącej co najmniej trzy osoby, a całkowita wartość zrabowanego mienia z włamaniem przekracza próg 200 000 złotych.",
"Sprawca dokonując zaboru mienia znacznej wartości doprowadza pokrzywdzonego do stanu głębokiej nieprzytomności w miejscu o celowo utrudnionym dostępie osób trzecich i służb.",
"Sprawca w trakcie napadu posługuje się wyłącznie wizualną atrapą broni palnej, która w subiektywnej ocenie pokrzywdzonego wywołuje uzasadnioną obawę utraty życia lub zdrowia."
],
"correct": 0
},
{
"question": "713. Czy przestępstwo o charakterze chuligańskim można popełnić na skutek rażącego niedbalstwa i lekkomyślności (z winy nieumyślnej)?",
"answers": [
"Nie, definicja występku o charakterze chuligańskim (art. 115 § 21 KK) wprost wskazuje, że musi to być umyślny zamach na określone dobra prawne.",
"Tak, jeżeli w wyniku nieumyślnego i nierozważnego działania sprawcy doszło do nieodwracalnego i rażącego zakłócenia porządku w przestrzeni publicznej.",
"Nie, ale wynika to wyłącznie z faktu, że ustawa przewiduje za występek chuligański kary wykluczające zastosowanie odpowiedzialności na zasadzie winy nieumyślnej.",
"Tak, występek o charakterze chuligańskim może być popełniony przy zlekceważeniu podstawowych zasad ostrożności, pod warunkiem że sprawca dopuścił się tego w publicznym zbiegowisku."
],
"correct": 0
},
{
"question": "714. Jak Kodeks karny definiuje „stan nietrzeźwości” (art. 115 § 16 KK)?",
"answers": [
"Zachodzi, gdy zawartość alkoholu we krwi przekracza 0,5 promila albo prowadzi do stężenia przekraczającego tę wartość lub zawartość alkoholu w 1 dm3 wydychanego powietrza przekracza 0,25 mg albo prowadzi do stężenia przekraczającego tę wartość.",
"Zachodzi, gdy zawartość alkoholu we krwi wynosi od 0,2 do 0,5 promila albo obecność w wydychanym powietrzu wykazuje od 0,1 mg do 0,25 mg alkoholu w 1 dm3.",
"Zachodzi, gdy zawartość alkoholu we krwi przekracza 0,2 promila lub zawartość alkoholu w 1 dm3 wydychanego powietrza przekracza 0,1 mg, wykazując jednoznaczną tendencję wzrostową.",
"Zachodzi zawsze wtedy, gdy zawartość alkoholu we krwi przekracza 0,5 promila, niezależnie od tego, czy stężenie alkoholu w organizmie znajduje się w fazie wzrostowej, czy spadkowej."
],
"correct": 0
},
{
"question": "715. Jak przepisy definiują „stan po użyciu alkoholu” (Ustawa o wychowaniu w trzeźwości i przeciwdziałaniu alkoholizmowi / Kodeks wykroczeń)?",
"answers": [
"Zachodzi, gdy zawartość alkoholu we organizmie wynosi lub prowadzi do stężenia we krwi od 0,2‰ do 0,5‰ alkoholu albo obecności w wydychanym powietrzu od 0,1 mg do 0,25 mg alkoholu w 1 dm3.",
"Zachodzi, gdy zawartość alkoholu we organizmie przekracza lub prowadzi do stężenia we krwi powyżej 0,5‰ alkoholu albo obecności w wydychanym powietrzu powyżej 0,25 mg alkoholu w 1 dm3.",
"Zachodzi, gdy zawartość alkoholu we krwi wynosi do 0,2‰ albo obecność w wydychanym powietrzu wynosi do 0,1 mg alkoholu w 1 dm3 (tzw. próg bezkarności).",
"Zachodzi, gdy zawartość alkoholu we krwi wynosi od 0,1‰ do 0,5‰ albo obecność w wydychanym powietrzu waha się od 0,2 mg do 0,5 mg alkoholu w 1 dm3."
],
"correct": 0
},
{
"question": "716. Jaka jest kwalifikacja prawna czynu polegającego na prowadzeniu pojazdu mechanicznego w ruchu lądowym w poszczególnych stanach stężenia alkoholu?",
"answers": [
"Prowadzenie pojazdu mechanicznego w stanie nietrzeźwości stanowi przestępstwo z art. 178a KK, natomiast prowadzenie pojazdu w stanie po użyciu alkoholu stanowi wykroczenie z art. 87 KW.",
"Prowadzenie pojazdu mechanicznego w stanie nietrzeźwości jest ciężkim wykroczeniem drogowym, natomiast po użyciu alkoholu stanowi jedynie przewinienie podlegające karze porządkowej lub mandatowi do 500 zł.",
"Obie sytuacje są przestępstwami drogowymi uregulowanymi w Kodeksie karnym, różniącymi się wyłącznie górnym wymiarem zagrożenia karą pozbawienia wolności.",
"Obie sytuacje są zawsze kwalifikowane jako wykroczenia z art. 87 KW, jednakże tylko w przypadku stanu nietrzeźwości sąd obligatoryjnie orzeka środek karny in postaci zakazu prowadzenia pojazdów."
],
"correct": 0
},
{
"question": "717. Co zgodnie z dogmatyką Kodeksu karnego (art. 115 § 12 KK) kryje się pod pojęciem „groźby bezprawnej”?",
"answers": [
"Groźbą bezprawną jest zarówno groźba karalna, jak i groźba spowodowania postępowania karnego lub rozgłoszenia wiadomości uwłaczającej czci. Nie uważa się jednak za nią zapowiedzi spowodowania postępowania karnego, jeżeli ma ona jedynie na celu ochronę prawa naruszonego przestępstwem.",
"Groźbą bezprawną jest wyłącznie zapowiedź popełnienia przestępstwa na szkodę zagrożonego, przekazana mu bezpośrednio ustnie lub w formie wiadomości pisemnej przed podjęciem czynności urzędowej.",
"Groźbą bezprawną jest każda, nawet błaha zapowiedź wyrządzenia dolegliwości majątkowej, niezależnie od tego, czy obawa jej spełnienia jest w danym wypadku obiektywnie uzasadniona, czy też nie.",
"Groźbą bezprawną w ujęciu kodeksowym jest wyłącznie groźba użycia przemocy fizycznej wobec funkcjonariusza publicznego podczas lub w związku z pełnieniem przez niego obowiązków służbowych."
],
"correct": 0
},
{
"question": "718. Jaki warunek musi zaistnieć, aby „groźba karalna” (art. 190 KK) skutkowała odpowiedzialnością karną sprawcy?",
"answers": [
"Sprawca grozi innej osobie popełnieniem przestępstwa na jej szkodę lub szkodę osoby najbliższej, a groźba ta wzbudza w zagrożonym uzasadnioną obawę, że będzie spełniona.",
"Sprawca grozi innej osobie popełnieniem przestępstwa lub wykroczenia o charakterze chuligańskim, używając do jej wyartykułowania niebezpiecznego narzędzia, niezależnie od reakcji osoby zagrożonej.",
"Sprawca w obecności co najmniej dwóch świadków zapowiada wyrządzenie szkody materialnej w mieniu, pod warunkiem że groźba ta została skutecznie utrwalona na dowodowym nośniku audio lub wideo.",
"Sprawca grozi rozgłoszeniem wiadomości uwłaczającej czci osoby publicznej, a groźba ta wywołuje minimalny dyskomfort psychiczny, który uniemożliwia jej wykonywanie pracy zawodowej."
],
"correct": 0
},
{
"question": "719. Kto, na podstawie definicji zawartej w art. 115 § 13 KK, zyskuje status „funkcjonariusza publicznego”?",
"answers": [
"Jest nim m.in. Prezydent RP, poseł, senator, sędzia, prokurator, notariusz, funkcjonariusz organu powołanego do ochrony bezpieczeństwa publicznego oraz pracownik administracji rządowej.",
"Jest nim każda osoba zatrudniona w strukturach administracji państwowej lub samorządowej na podstawie umowy o pracę, w tym również pracownicy obsługi technicznej i personel sprzątający w sądach powszechnych.",
"Jest nim wyłącznie umundurowana osoba posiadająca broń służbową, wykonująca operacyjne zadania związane z bezpośrednią ochroną fizyczną bezpieczeństwa państwa i porządku publicznego.",
"Jest nim m.in. radca prawny, adwokat, biegły rewident wykonujący zawód zaufania publicznego oraz prezes każdej fundacji non-profit zarejestrowanej w Krajowym Rejestrze Sądowym."
],
"correct": 0
},
{
"question": "720. Czym, według art. 115 § 19 KK, pojęcie „osoby pełniącej funkcję publiczną” różni się od funkcjonariusza publicznego?",
"answers": [
"Jest to pojęcie szersze; osobą pełniącą funkcję publiczną jest nie tylko funkcjonariusz publiczny, ale także m.in. członek organu samorządowego, a także inna osoba, której uprawnienia i obowiązki w zakresie działalności publicznej są określone w ustawie.",
"Jest to pojęcie węższe; osobą pełniącą funkcję publiczną jest wyłącznie ta osoba, która uzyskała swój wiążący mandat w drodze powszechnych, bezpośrednich i tajnych wyborów państwowych lub samorządowych.",
"Ustawa nie różnicuje tych pojęć; oba terminy są w prawie karnym i policyjnym traktowane jako dokładne synonimy i mogą być stosowane zamiennie w protokołach z przeprowadzonych interwencji.",
"Osobą pełniącą funkcję publiczną jest z definicji każdy obywatel, który w danej chwili w oparciu o postawę obywatelską bezinteresownie i dobrowolnie udziela pomocy pokrzywdzonemu na miejscu zdarzenia drogowego."
],
"correct": 0
},
{
"question": "721. Na czym polega przestępstwo znieważenia funkcjonariusza publicznego na gruncie art. 226 KK?",
"answers": [
"Przestępstwo to polega na znieważeniu funkcjonariusza publicznego albo osoby do pomocy mu przybranej, dokonanej podczas i w związku z pełnieniem obowiązków służbowych.",
"Przestępstwo to polega na znieważeniu funkcjonariusza publicznego wyłącznie w związku z pełnioną przez niego funkcją, co oznacza, że zniewaga poza godzinami jego pracy służbowej skutkuje taką samą kwalifikacją czynu.",
"Przestępstwo to ma miejsce jedynie wtedy, gdy zniewagi funkcjonariusza publicznego dopuszczono się w środkach masowego przekazu, za co sprawca ponosi surowszą odpowiedzialność karną z urzędu w trybie przyspieszonym.",
"Przestępstwo to następuje, gdy sprawca znieważa funkcjonariusza publicznego w miejscu publicznym podczas wykonywania przez niego obowiązków, pod bezwzględnym warunkiem, że funkcjonariusz ten był w umundurowaniu służbowym."
],
"correct": 0
},
{
"question": "722. Jakie szczególne okoliczności warunkują przypisanie sprawcy czynnej napaści na funkcjonariusza publicznego (art. 223 KK)?",
"answers": [
"Przestępstwa tego dopuszcza się ten, kto działając wspólnie i w porozumieniu z inną osobą lub używając broni palnej, noża lub innego podobnie niebezpiecznego przedmiotu albo środka obezwładniającego, dopuszcza się czynnej napaści na funkcjonariusza.",
"Przestępstwa tego dopuszcza się ten, kto w jakikolwiek sposób, nawet samodzielnie i w użyciu wyłącznie siły fizycznej, uderza funkcjonariusza publicznego z zamiarem bezpośrednim wymuszenia na nim określonego zachowania.",
"Przestępstwa tego dopuszcza się ten, kto w trakcie policyjnego zabezpieczenia imprezy masowej rzuca niebezpiecznym przedmiotem w kierunku kordonu policyjnego, o ile przedmiot ten faktycznie trafi chociaż jednego funkcjonariusza.",
"Przestępstwa tego dopuszcza się każdy sprawca, który z oczywiście błahego powodu publicznie narusza nietykalność cielesną funkcjonariusza przebywającego na urlopie wypoczynkowym, uderzając go w twarz."
],
"correct": 0
},
{
"question": "723. Zgodnie z art. 58 ust. 2 Ustawy o Policji, w jakiej sytuacji policjant ma bezwzględny obowiązek odmowy wykonania rozkazu?",
"answers": [
"Policjant odmawia wykonania rozkazu lub polecenia przełożonego, jeżeli wykonanie rozkazu lub polecenia łączyłoby się z popełnieniem przestępstwa. O odmowie melduje Komendantowi Głównemu Policji z pominięciem drogi służbowej.",
"Policjant może powstrzymać się od wykonania rozkazu, jeżeli na podstawie własnej wiedzy uznaje go za ewidentnie niezasadny taktycznie, jednak decyzję tę musi niezwłocznie zatwierdzić na piśmie oficer dyżurny jednostki.",
"Policjant ma bezwzględny obowiązek wykonania każdego wydanego rozkazu bez względu na jego treść, a pełna odpowiedzialność karna i dyscyplinarna za ewentualne skutki prawne spoczywa wyłącznie na wydającym polecenie.",
"Policjant odmawia wykonania polecenia jedynie wtedy, gdy narusza ono zasady współżycia społecznego lub godność drugiego człowieka, sporządzając z tego faktu notatkę służbową, którą załącza do akt głównych sprawy."
],
"correct": 0
},
{
"question": "724. Na czym polega przestępstwo wywierania wpływu na czynności urzędowe organu, uregulowane w art. 224 KK?",
"answers": [
"Kto przemocą lub groźbą bezprawną wywiera wpływ na czynności urzędowe organu administracji rządowej, innego organu państwowego lub samorządu terytorialnego albo zmusza funkcjonariusza do przedsięwzięcia, lub zaniechania prawnej czynności służbowej.",
"Kto, posługując się obietnicą korzyści majątkowej na kwotę przekraczającą 10 000 zł, skłania wysokiego rangą funkcjonariusza publicznego do zaniechania prawnej czynności urzędowej podjętej w trybie nakazowym.",
"Kto na skutek użycia przeważającej siły fizycznej zmusza zatrzymanego świadka do wycofania zeznań obciążających osobę trzecią z oficjalnego protokołu przesłuchania prowadzonego na komendzie policji.",
"Kto, działając z zamiarem ewentualnym, nieumyślnie i bez uprzedniego planowania potrąca pojazdem funkcjonariusza ruchu drogowego, przerywając tym samym formalnie podjętą przez niego interwencję i uciekając z miejsca zdarzenia."
],
"correct": 0
},
{
"question": "725. W jaki sposób prawo karne chroni obywatela, który zostaje „przybrany do pomocy” policjantowi podczas interwencji (art. 225 KK)?",
"answers": [
"Osoba, która na żądanie funkcjonariusza publicznego albo z własnej inicjatywy udziela mu pomocy przy spełnianiu czynności urzędowych, w zakresie tej pomocy korzysta z ochrony prawnej przewidzianej dla funkcjonariuszy publicznych.",
"Osoba taka korzysta z wąskiej ochrony prawnej, która jest ograniczona do całkowitego zwrotu ewentualnych kosztów leczenia oraz roszczeń z powództwa cywilnego przeciwko sprawcy za szkodę powstałą w mieniu.",
"Osoba ta automatycznie nabywa na czas interwencji pełny immunitet procesowy, który całkowicie wyłącza jej odpowiedzialność karną i cywilną, nawet na wypadek rażącego przekroczenia granic obrony koniecznej.",
"Polskie ustawodawstwo karne nie przewiduje przyznania żadnych uprawnień ochronnych osobom postronnym pomagającym policji, kwalifikując ich działanie wyłącznie jako zryw na własne, prywatne ryzyko."
],
"correct": 0
},
{
"question": "726. Czym jest tzw. przestępstwo urzędnicze (nadużycie uprawnień) regulowane przez art. 231 KK?",
"answers": [
"Przestępstwa tego dopuszcza się funkcjonariusz publiczny, który, przekraczając swoje uprawnienia lub nie dopełniając obowiązków, działa na szkodę interesu publicznego lub prywatnego.",
"Przestępstwa tego dopuszcza się funkcjonariusz publiczny, który w sposób nieumyślny nie dopełnia ciążących na nim pobocznych obowiązków proceduralnych, niezależnie od faktu, czy w ogóle wystąpiła jakakolwiek rzeczywista szkoda.",
"Przestępstwa tego dopuszcza się wyłącznie funkcjonariusz w służbie stałej, który odmawia wylegitymowania się obywatelowi podczas nieoznakowanej interwencji, dopuszczając się tym samym samowoli urzędniczej.",
"Przestępstwa tego dopuszcza się funkcjonariusz publiczny wykonujący sprzeczny z prawem rozkaz przełożonego, za co zawsze ponosi wyłączną, solidarną odpowiedzialność cywilną i odszkodowawczą, z pominięciem odpowiedzialności karnej."
],
"correct": 0
},
{
"question": "727. Jaka sytuacja opisuje łapownictwo bierne (korupcję urzędniczą) w rozumieniu art. 228 KK?",
"answers": [
"Sytuacja, w której osoba w związku z pełnieniem funkcji publicznej przyjmuje korzyść majątkową lub osobistą albo jej obietnicę.",
"Sytuacja, w której sprawca, będąc wyłącznie prawnie ustanowionym funkcjonariuszem publicznym, jednoznacznie uzależnia wykonanie czynności służbowej od otrzymania korzyści materialnej o wartości wyższej niż 500 złotych.",
"Sytuacja, w której osoba pełniąca funkcje publiczne, bez żadnego związku z pełnioną rolą, przyjmuje od dalekiego krewnego kosztowny prezent okolicznościowy po prawomocnym zakończeniu sporu administracyjnego.",
"Sytuacja, w której obywatel wręcza korzyść majątkową osobie sprawującej kierownicze stanowisko państwowe w bezpośrednim celu skłonienia jej do wydania dla niego wysoce pozytywnej i intratnej decyzji urzędowej."
],
"correct": 0
},
{
"question": "728. W jaki sposób prawo karne określa udział w zbiegowisku (art. 254 KK)?",
"answers": [
"Odpowiada karnie ten, kto bierze czynny udział w zbiegowisku, wiedząc, że jego uczestnicy wspólnymi siłami dopuszczają się gwałtownego zamachu na osobę lub mienie.",
"Odpowiada karnie ten, kto bierze nawet w pełni bierny udział (jako naoczny obserwator) zbiegowiska, jednak stanowczo odmawia rozejścia się na wezwanie dowódcy pododdziału zwartego Policji.",
"Odpowiada karnie ten, kto w sposób zorganizowany bierze czynny udział w nielegalnym, lecz całkowicie pokojowym zgromadzeniu opozycyjnym, tamując swobodny ruch na drodze publicznej przez czas dłuższy niż doba.",
"Odpowiada karnie ten, kto jako pomysłodawca organizuje zgromadzenie publiczne i dopuszcza do odpalenia materiałów pirotechnicznych bez uprzedniego uzyskania formalnej i obwarowanej rygorem zgody prezydenta miasta."
],
"correct": 0
},
{
"question": "729. Kto, według ścisłej definicji słownikowej z art. 115 § 11 KK, jest uważany w prawie za osobę najbliższą dla sprawcy?",
"answers": [
"Osobą najbliższą jest małżonek, wstępny, zstępny, rodzeństwo, powinowaty w tej samej linii lub stopniu, osoba pozostająca w stosunku przysposobienia oraz her małżonek, a także osoba pozostająca we wspólnym pożyciu.",
"Osobą najbliższą jest prawowity małżonek, zstępny, wstępny, rodzeństwo, bezpośrednie kuzynostwo pierwszego stopnia oraz każda niespokrewniona osoba zamieszkująca trwale pod jednym adresem od minimum pięciu lat.",
"Prawo karne uważa za osobę najbliższą wyłącznie najbliższą rodzinę w rozumieniu prawa cywilnego, co oznacza, że osoby w związkach nieformalnych (konkubinaty) nie są ujęte w tym katalogu pojęciowym.",
"Osobą najbliższą jest każda osoba spokrewniona ze sprawcą w linii prostej bez limitu pokoleń oraz w bocznej wyłącznie i bezwzględnie do osiągnięcia drugiego stopnia pokrewieństwa włącznie (np. wujek, brat)."
],
"correct": 0
},
{
"question": "730. Czym, w ujęciu definicji z art. 115 § 14 KK, jest z prawnego punktu widzenia „dokument”?",
"answers": [
"Dokumentem jest każdy przedmiot lub inny zapisany nośnik informacji, z którym jest związane określone prawo, albo który ze względu na zawartą w nim treść stanowi dowód prawa, stosunku prawnego lub okoliczności mającej znaczenie prawne.",
"Dokumentem na potrzeby stosowania Kodeksu karnego jest wyłącznie dokument urzędowy, wystawiony w prawidłowej formie przez organ władzy publicznej, posiadający suchą pieczęć państwową oraz czytelny podpis urzędnika.",
"Dokumentem w prawie polskim jest tylko ten papierowy formularz lub bilet, który wyposażono w fizyczne znaki wodne i państwowe hologramy zabezpieczające przez co uwiarygadnia on jednoznacznie tożsamość posiadacza.",
"Dokumentem nazwiemy każdy prawomocny zapis w rejestrze handlowym, jednak w ujęciu karnoprawnym wyklucza się w tej definicji obieg elektronicznych faktur VAT oraz bankowych dowodów księgowych online."
],
"correct": 0
},
{
"question": "731. Czym na gruncie przestępstw przeciwko wiarygodności dokumentów różni się dogmatycznie fałszerstwo materialne (art. 270 KK) od fałszerstwa intelektualnego (art. 271 KK)?",
"answers": [
"Fałszerstwo materialne polega na podrobieniu lub przerobieniu dokumentu w celu użycia go za autentyczny, natomiast fałszerstwo intelektualne polega na poświadczeniu w dokumencie nieprawdy co do okoliczności mającej znaczenie prawne przez osobę uprawnioną do jego wystawienia.",
"Fałszerstwo materialne polega m.in. na fizycznej kradzieży czystych druków ścisłego zarachowania, podczas gdy fałszerstwo intelektualne opiera się na umyślnym wprowadzeniu do policyjnego systemu informatycznego błędnych danych pesel ściganego.",
"Fałszerstwo materialne odnosi się wyłącznie do bezprawnej i precyzyjnej produkcji polskich oraz unijnych środków płatniczych (banknotów), a fałszerstwo intelektualne uderza w rzetelność zapisów umów deweloperskich.",
"Współczesne prawo karne po ostatnich nowelizacjach utożsamia oba te czyny, łącząc je ze sobą jako jedno zbiorcze przestępstwo określane wspólnym mianem kwalifikowanego oszustwa manipulacyjnego ściganego z urzędu."
],
"correct": 0
},
{
"question": "732. Na czym polega przestępstwo poplecznictwa (art. 239 KK), wymierzone w prawidłowe prowadzenie postępowań karnych przez Policję?",
"answers": [
"Poplecznictwa dopuszcza się ten, kto utrudnia lub udaremnia postępowanie karne, pomagając sprawcy przestępstwa (w tym skarbowego) uniknąć odpowiedzialności karnej, w szczególności kto sprawcę ukrywa, zaciera ślady przestępstwa albo odbywa za niego karę.",
"Poplecznictwa dopuszcza się ten, kto w postępowaniu dowodowym składa stanowczo fałszywe zeznania mające służyć za obciążający dowód przeciwko rzekomemu sprawcy zbrodni w celu zyskania aprobaty organów śledczych.",
"Poplecznictwa dopuszcza się świadek naoczny, który pod wpływem strachu wywołanego zjawiskiem zorganizowanej przestępczości zataja swoją wiedzę i bez wiedzy Policji pośpiesznie ucieka za granicę państwa w celu zamieszkania.",
"Poplecznictwa dopuszcza się tylko ten kto dla żartu i skierowania uwagi prokuratora w inne miejsce informuje telefonicznie, z ukrytego numeru, o popełnieniu wyjątkowo ciężkiej zbrodni w momencie, gdy zjawisko to faktycznie nie istniało."
],
"correct": 0
},
{
"question": "733. Na czym opiera się przestępstwo z art. 238 KK uderzające w organa powołane do ścigania (tzw. zawiadomienie o niepopełnionym przestępstwie)?",
"answers": [
"Przestępstwo to popełnia ten, kto zawiadamia o przestępstwie lub o przestępstwie skarbowym organ powołany do ścigania (np. Policję), mając przy tym pełną wiedzę i świadomość, że przestępstwa w rzeczywistości w ogóle nie popełniono.",
"Przestępstwo to następuje zawsze i obligatoryjnie w momencie, w którym prokuratura umarza wszczęte zawiadomieniem obywatela postępowanie wobec faktu prawomocnego braku znamion czynu zabronionego, a oskarżony składa zażalenie.",
"Przestępstwem tym ukarany zostaje każdy, kto przed pracownikiem urzędu stanu cywilnego, po uprzednim pouczeniu, składa kłamliwe i mylące oświadczenie ustne podważające prawdziwą tożsamość nowo narodzonego członka rodziny.",
"Przestępstwo to zachodzi wtedy i tylko wtedy, gdy funkcjonariusz prowadzący śledztwo w sprawie majątkowej na polecenie przełożonego niszczy obciążające dokumenty celem fałszywego polepszenia wizerunku jednostki w mediach lokalnych."
],
"correct": 0
},
{
"question": "734. Jak uregulowana jest ogólna zasada właściwości rzeczowej sądu w sprawach karnych (art. 24 KPK)?",
"answers": [
"Sąd rejonowy orzeka w pierwszej instancji we wszystkich sprawach, z wyjątkiem spraw przekazanych ustawą do właściwości innego sądu.",
"Sąd okręgowy orzeka w pierwszej instancji we wszystkich sprawach karnych, a sąd rejonowy rozpatruje jedynie sprawy o wykroczenia.",
"Sąd rejonowy orzeka wyłącznie w sprawach o występki zagrożone karą do 5 lat pozbawienia wolności, pozostałe przejmuje sąd wyższy.",
"Sąd apelacyjny rozstrzyga o właściwości sądu rejonowego dla każdego wpływającego aktu oskarżenia w celu zachowania obiektywizmu."
],
"correct": 0
},
{
"question": "735. W jakich sprawach w pierwszej instancji, ze względu na właściwość rzeczową, orzeka sąd okręgowy (art. 25 § 1 pkt 1 KPK)?",
"answers": [
"Sąd okręgowy orzeka w pierwszej instancji w sprawach o zbrodnie oraz o ściśle określone w ustawie występki (np. gdy wartość mienia przekracza określoną kwotę ustawową).",
"Sąd okręgowy orzeka w pierwszej instancji we wszystkich sprawach zagrożonych karą bezwzględnego pozbawienia wolności powyżej 8 lat.",
"Sąd okręgowy orzeka w pierwszej instancji wyłącznie w sprawach o zbrodnie przeciwko ludzkości i państwu.",
"Sąd okręgowy jest wyłącznie sądem odwoławczym i w polskim systemie prawnym nigdy nie orzeka w pierwszej instancji."
],
"correct": 0
},
{
"question": "736. Jaka jest ogólna zasada ustalania właściwości miejscowej sądu (art. 31 § 1 KPK)?",
"answers": [
"Miejscowo właściwy do rozpoznania sprawy jest sąd, w którego okręgu popełniono przestępstwo.",
"Miejscowo właściwy do rozpoznania sprawy jest sąd, w którego okręgu fizycznie ujęto i zatrzymano sprawcę.",
"Miejscowo właściwy do rozpoznania sprawy jest sąd, w którego okręgu oskarżony ma miejsce stałego zameldowania na moment wniesienia aktu.",
"Miejscowo właściwy do rozpoznania sprawy jest sąd, w którego okręgu pokrzywdzony złożył zawiadomienie o podejrzeniu popełnienia przestępstwa."
],
"correct": 0
},
{
"question": "737. Jaka jest reguła posiłkowa (subsydiarna), jeżeli nie można obiektywnie ustalić miejsca popełnienia przestępstwa (art. 32 § 1 KPK)?",
"answers": [
"Właściwy jest sąd, w którego okręgu przestępstwo ujawniono, ujęto oskarżonego lub oskarżony przed popełnieniem przestępstwa stale mieszkał (w zależności od tego, co nastąpiło najpierw).",
"Właściwy jest zawsze, jako jednostka centralna, Sąd Rejonowy lub Okręgowy dla Warszawy-Śródmieścia.",
"Właściwość miejscową sądu określa w drodze indywidualnego i wiążącego postanowienia Minister Sprawiedliwości.",
"Właściwy jest sąd, w którego okręgu znajduje się siedziba komendy wojewódzkiej Policji nadzorującej śledztwo."
],
"correct": 0
},
{
"question": "738. Jak rozwiązuje się konflikt właściwości z tzw. łączności spraw, gdy ten sam oskarżony popełnił przestępstwa w okręgach różnych sądów tego samego rzędu (art. 34 § 1 KPK)?",
"answers": [
"Właściwy do rozpoznania wszystkich spraw łącznie jest ten sąd, w którego okręgu najpierw wszczęto postępowanie przygotowawcze.",
"Właściwy do rozpoznania wszystkich spraw łącznie jest ten sąd, w którego okręgu popełniono najcięższe przestępstwo, decydujące o karze.",
"Właściwy jest zawsze ten sąd, w którego okręgu oskarżony został tymczasowo aresztowany lub wobec którego zastosowano dozór.",
"Właściwość ustala obligatoryjnie Sąd Najwyższy, przekazując akta sprawy do okręgu najmniej obciążonego sprawami karnymi."
],
"correct": 0
},
{
"question": "739. Czym w dogmatyce procedury karnej jest właściwość funkcjonalna sądu?",
"answers": [
"Określa podział kompetencji między różnymi organami sądowymi lub osobami w tym samym sądzie (np. orzekanie w I lub II instancji, rozpoznawanie zażaleń przez odpowiedni skład).",
"Określa, który konkretnie sąd rejonowy lub okręgowy, z uwagi na uwarunkowania terytorialne, fizycznie rozpatrzy daną sprawę.",
"Określa zasady powoływania i delegowania sędziów z mniejszych sądów do pracy administracyjnej w Ministerstwie Sprawiedliwości.",
"Wskazuje wyłącznie, który wydział specjalistyczny (karny, cywilny, rodzinny) jest uprawniony do rozpoznania określonego sporu majątkowego."
],
"correct": 0
},
{
"question": "740. W jakich okolicznościach dochodzi do zastosowania właściwości sądu z przekazania (tzw. właściwość delegacyjna z art. 37 KPK)?",
"answers": [
"Sąd Najwyższy może z inicjatywy właściwego sądu przekazać sprawę do rozpoznania innemu sądowi równorzędnemu, jeżeli wymaga tego dobro wymiaru sprawiedliwości.",
"Sąd Apelacyjny może całkowicie samodzielnie przekazać sprawę innemu sądowi równorzędnemu, jeśli oskarżony jest osobą powszechnie i publicznie znaną.",
"Prokurator prowadzący sprawę może swoim zarządzeniem nakazać zmianę sądu orzekającego ze względów na ekonomikę procesową.",
"Sąd Najwyższy przekazuje sprawę innemu sądowi zawsze i bezwarunkowo wtedy, gdy wniosek o to złoży pokrzywdzony uzasadniając to obawą o swoje bezpieczeństwo."
],
"correct": 0
},
{
"question": "741. Czym charakteryzuje się instytucja sędziego podejrzanego (iudex suspectus) uregulowana w art. 41 § 1 KPK?",
"answers": [
"Sędzia ulega wyłączeniu na wniosek, jeżeli istnieje okoliczność tego rodzaju, że mogłaby wywołać uzasadnioną wątpliwość co do jego bezstronności w danej sprawie.",
"Sędzia ulega wyłączeniu z urzędu i bezwzględnie wyłącznie wtedy, gdy organy ścigania udowodnią mu wcześniejsze przyjmowanie korzyści majątkowych.",
"Sędzia ulega wyłączeniu automatycznie z mocy prawa za każdym razem, gdy oskarżony złoży do protokołu pisemne oświadczenie o braku zaufania do jego orzecznictwa.",
"Sędzia ulega wyłączeniu tylko wówczas, gdy sam publicznie przyzna, że nie jest w stanie obiektywnie rozstrzygnąć sporu z uwagi na zaistniałe konflikty osobiste."
],
"correct": 0
},
{
"question": "742. W jakim terminie musi zostać zgłoszony wniosek o wyłączenie sędziego (art. 41 § 2 KPK), aby był w pełni skuteczny prawnie?",
"answers": [
"Wniosek należy zgłosić przed rozpoczęciem przewodu sądowego; po jego rozpoczęciu rozpoznanie wniosku jest dopuszczalne tylko wtedy, gdy przyczyna wyłączenia powstała lub stała się stronie znana dopiero później.",
"Wniosek można zgłosić na absolutnie każdym etapie postępowania pierwszej instancji, w tym tuż przed wysłuchaniem mów końcowych obrony i prokuratora.",
"Wniosek taki może być zgłoszony wyłącznie w fazie postępowania przygotowawczego, zanim prokurator skieruje akt oskarżenia do sądu właściwego.",
"Wniosek o wyłączenie sędziego traci swoją procesową skuteczność, jeśli nie został fizycznie dołączony już do samej pisemnej odpowiedzi na akt oskarżenia."
],
"correct": 0
},
{
"question": "743. Jaki podmiot posiada ustawową kompetencję do rozstrzygnięcia złożonego wniosku o wyłączenie sędziego (art. 42 § 4 KPK)?",
"answers": [
"O wyłączeniu orzeka sąd, przed którym toczy się postępowanie, w składzie jednego sędziego, z wyłączeniem sędziego, którego dotyczy wniosek (ewentualnie sąd wyższego rzędu, jeśli to niemożliwe).",
"O wyłączeniu sędziego orzeka obligatoryjnie i w każdym przypadku sąd wyższego rzędu (np. Sąd Okręgowy dla rozpatrzenia wniosku o wyłączenie sędziego Sądu Rejonowego).",
"O wyłączeniu sędziego orzeka Prezes danego Sądu na posiedzeniu niejawnym odbywanym w trybie przyspieszonym z obowiązkowym udziałem prokuratora.",
"O wyłączeniu sędziego decyduje w formie ostatecznego postanowienia Krajowa Rada Sądownictwa po uprzednim szczegółowym zapoznaniu się z aktami sądowymi."
],
"correct": 0
},
{
"question": "744. Jak Kodeks postępowania karnego definiuje główne cele postępowania przygotowawczego (art. 297 § 1 KPK)?",
"answers": [
"Celem jest m.in. ustalenie, czy został popełniony czyn zabroniony i czy stanowi on przestępstwo, wykrycie i w razie potrzeby ujęcie sprawcy oraz zebranie, zabezpieczenie i w niezbędnym zakresie utrwalenie dowodów dla sądu.",
"Celem jest wyłącznie zebranie materiału dowodowego pozwalającego na wydanie prawomocnego wyroku skazującego przez prokuratora nadzorującego.",
"Celem jest nade wszystko doprowadzenie do natychmiastowej ugody materialnej między podejrzanym a pokrzywdzonym w drodze obowiązkowej mediacji policyjnej.",
"Celem jest ostateczne rozstrzygnięcie o wymiarze kary i stwierdzenie winy podejrzanego przed wniesieniem gotowego aktu oskarżenia do sądu rejonowego."
],
"correct": 0
},
{
"question": "745. Według jakiego klucza polska procedura karna dzieli postępowanie przygotowawcze na formy (śledztwo i dochodzenie) zgodnie z art. 309 KPK?",
"answers": [
"Śledztwo prowadzi się m.in. w sprawach o zbrodnie, o występki należące do właściwości sądu okręgowego oraz występki popełnione m.in. przez funkcjonariuszy Policji; w pozostałych sprawach prowadzi się dochodzenie.",
"Śledztwo prowadzi się wyłącznie w sprawach zagrożonych karą 25 lat lub dożywotniego pozbawienia wolności, a dochodzenie we wszystkich lżejszych przypadkach.",
"Śledztwo jest formą postępowania zarezerwowaną z zasady tylko dla funkcjonariuszy służb specjalnych (np. CBA, ABW), a dochodzenie prowadzi wyłącznie Policja drogowa.",
"O wyborze formy postępowania każdorazowo decyduje wniosek samego pokrzywdzonego, składany podczas pierwszego przesłuchania na komisariacie."
],
"correct": 0
},
{
"question": "746. Jaki jest podstawowy, ustawowy czas określający termin ukończenia śledztwa w polskim prawie (art. 310 § 1 KPK)?",
"answers": [
"Śledztwo powinno być ukończone w terminie 3 miesięcy.",
"Śledztwo powinno być ukończone w terminie 6 miesięcy.",
"Śledztwo powinno być ukończone w terminie 2 miesięcy.",
"Śledztwo powinno być ukończone w terminie 12 miesięcy."
],
"correct": 0
},
{
"question": "747. Jaki jest podstawowy, ustawowy czas określający termin ukończenia dochodzenia (art. 325i § 1 KPK)?",
"answers": [
"Dochodzenie powinno być ukończone w terminie 2 miesięcy.",
"Dochodzenie powinno być ukończone w terminie 1 miesiąca.",
"Dochodzenie powinno być ukończone w terminie 3 miesięcy.",
"Dochodzenie powinno być ukończone w terminie 14 dni."
],
"correct": 0
},
{
"question": "748. Jak uregulowano możliwość prawnego przedłużenia czasu trwania dochodzenia policyjnego?",
"answers": [
"Prokurator może przedłużyć okres dochodzenia do 3 miesięcy, a w wypadkach szczególnie uzasadnionych – na dalszy czas oznaczony.",
"Komendant Powiatowy lub Miejski Policji może własnym zarządzeniem przedłużyć okres dochodzenia do 6 miesięcy, informując o tym pisemnie prokuratora.",
"Dochodzenie z mocy samej ustawy nie może być przedłużane; po 2 miesiącach przekształca się obligatoryjnie we w pełni prokuratorskie śledztwo.",
"Sąd na wniosek referenta przedłuża dochodzenie każdorazowo na okresy 3-miesięczne do czasu prawomocnego zatrzymania poszukiwanego sprawcy."
],
"correct": 0
},
{
"question": "749. Kto bezpośrednio prowadzi śledztwo i jaka jest w nim rola Policji (art. 311 KPK)?",
"answers": [
"Śledztwo prowadzi prokurator. Może on jednak powierzyć Policji przeprowadzenie śledztwa w całości lub w określonym zakresie, z wyjątkiem pewnych czynności ściśle dla niego zarezerwowanych (np. przedstawienie zarzutów).",
"Śledztwo prowadzi z definicji i w pełni samodzielnie Policja, a prokurator włącza się do niego prawnie dopiero na etapie sporządzania i zatwierdzania aktu oskarżenia.",
"Prokurator prowadło śledztwo zawsze osobiście i nigdy nie może powierzyć wykonania czynności Policji ze względu na ustawową klauzulę tajności materiałów śledczych.",
"Śledztwo prowadzi Centralne Biuro Śledcze Policji, a lokalny prokurator rejonowy pełni w nim jedynie poboczną funkcję doradczą i konsultacyjną."
],
"correct": 0
},
{
"question": "750. Co dzieje się w sytuacji, gdy po przeprowadzeniu tzw. policyjnego dochodzenia w niezbędnym zakresie nie uda się ustalić danych sprawcy przestępstwa (tzw. dochodzenie rejestrowe - art. 325f KPK)?",
"answers": [
"Jeżeli dane uzyskane w toku czynności sprawdzających lub dochodzenia nie dają podstaw do wykrycia sprawcy, wydaje się postanowienie o umorzeniu dochodzenia i wpisaniu sprawy do rejestru przestępstw.",
"Jeżeli brakuje danych o sprawcy, organ obligatoryjnie zawiesza dochodzenie na okres 5 lat, zanim trwale i bezpowrotnie zamknie akta sprawy.",
"Sprawa, w której nie wykryto sprawcy, pod żadnym pozorem nie może być umorzona i musi toczyć się pod nadanym kryptonimem operacyjnym aż do okresu przedawnienia.",
"Niewykrycie sprawcy skutkuje natychmiastowym przekazaniem kompletnych akt bezpośrednio do sądu z wnioskiem prokuratora o orzeczenie przepadku wszystkich dowodów."
],
"correct": 0
},
{
"question": "751. Czym, według procedury ujętej w art. 385 KPK, merytorycznie i oficjalnie rozpoczyna się przewód sądowy podczas rozprawy głównej?",
"answers": [
"Przewód sądowy rozpoczyna się od zwięzłego przedstawienia zarzutów oskarżenia przez oskarżyciela (zwykle prokuratora).",
"Przewód sądowy rozpoczyna się od bezpośredniego zapytania oskarżonego przez sędziego, czy przyznaje się do zarzucanego mu czynu.",
"Przewód sądowy rozpoczyna się od swobodnego i nielimitowanego wystąpienia obrońcy, który ma prawo podważyć formalną legalność aktu oskarżenia.",
"Przewód sądowy rozpoczyna się od ceremonialnego odebrania przez sędziego przewodniczącego przyrzeczenia prawdomówności od wszystkich stawających świadków."
],
"correct": 0
},
{
"question": "752. W jakich przypadkach, z mocy art. 360 § 1 KPK, sąd orzekający fakultatywnie wyłącza jawność prowadzonej rozprawy?",
"answers": [
"Sąd wyłącza jawność rozprawy m.in. jeżeli jawność mogłaby wywołać zakłócenie spokoju publicznego, obrażać dobre obyczaje, ujawnić tajemnicę państwową lub w sposób istotny naruszyć ważny interes prywatny stron.",
"Sąd wyłącza jawność rozprawy wyłącznie w głośnych medialnie sprawach zbrodni zabójstwa, za które sprawcy grozi sankcja dożywotniego pozbawienia wolności.",
"Sąd wyłącza jawność rozprawy w absolutnie każdej sytuacji, o którą wniesie sam oskarżony ze względu na swój strach i opór przed negatywnymi reakcjami mediów.",
"Sąd polski traktuje zasadę jawności jako prawo bezwzględne Konstytucji RP i w konsekwencji prawo karne w ogóle nie dopuszcza wyłączenia jawności na tym etapie."
],
"correct": 0
},
{
"question": "753. Jak ustawa uregulowała kolejność tzw. głosów końcowych stron po ostatecznym zamknięciu przewodu sądowego na rozprawie (art. 406 § 1 KPK)?",
"answers": [
"Po zamknięciu przewodu głos zabierają w ustalonej kolejności: oskarżyciel publiczny, oskarżyciel posiłkowy, oskarżyciel prywatny, przedstawiciel społeczny, obrońca oskarżonego i na końcu sam oskarżony.",
"Po zamknięciu przewodu głos zabierają w kolejności odwrotnej: najpierw oskarżony, potem jego obrońca, następnie oskarżyciel publiczny, a na końcu pokrzywdzony i oskarżyciel posiłkowy.",
"Głosy końcowe udzielane są losowo lub całkowicie według swobodnego uznania przewodniczącego składu, jednakże oskarżyciel publiczny ma prawny obowiązek przemawiać jako ostatni.",
"Kolejność jest sztywna: pierwszeństwo otrzymuje obrońca próbujący obalić dowody, potem oskarżony, a na koniec replikę podsumowującą wygłasza prokurator i zamaskowanym wyrokiem zamyka to rozprawę."
],
"correct": 0
},
{
"question": "754. Kto, zgodnie z art. 299 Kodeksu postępowania karnego, posiada status strony w postępowaniu przygotowawczym (śledztwie lub dochodzeniu)?",
"answers": [
"Stronami w postępowaniu przygotowawczym są pokrzywdzony i podejrzany.",
"Stronami w postępowaniu przygotowawczym są prokurator, pokrzywdzony i podejrzany.",
"Stronami w postępowaniu przygotowawczym są wyłącznie oskarżyciel publiczny i obrońca podejrzanego.",
"Stronami w postępowaniu przygotowawczym są organ prowadzący postępowanie (Policja/Prokurator) oraz podejrzany."
],
"correct": 0
},
{
"question": "755. Kto natomiast jest uznawany za stronę w postępowaniu przed sądem (postępowaniu jurysdykcyjnym)?",
"answers": [
"Stronami w postępowaniu sądowym są oskarżyciel (publiczny, posiłkowy lub prywatny) oraz oskarżony.",
"Stronami w postępowaniu sądowym są prokurator, sędzia przewodniczący składu oraz oskarżony wraz z obrońcą.",
"Stronami w postępowaniu sądowym są pokrzywdzony, oskarżony oraz biegli powołani do wydania opinii.",
"Stronami w postępowaniu sądowym są oskarżyciel publiczny oraz pokrzywdzony, który automatycznie występuje w roli oskarżyciela posiłkowego."
],
"correct": 0
},
{
"question": "756. W jakiej sytuacji procesowej pokrzywdzony może występować jako tzw. oskarżyciel posiłkowy (art. 53 KPK)?",
"answers": [
"W sprawach o przestępstwa ścigane z oskarżenia publicznego pokrzywdzony może działać jako strona w charakterze oskarżyciela posiłkowego obok oskarżyciela publicznego lub zamiast niego.",
"Pokrzywdzony może działać jako oskarżyciel posiłkowy wyłącznie w sprawach o występki ścigane z oskarżenia prywatnego, po uprzednim opłaceniu zryczałtowanych kosztów sądowych.",
"W sprawach o zbrodnie pokrzywdzony zawsze i obligatoryjnie z mocy prawa przyjmuje funkcję oskarżyciela posiłkowego, niezależnie od faktu złożenia przez niego stosownego oświadczenia.",
"Oskarżycielem posiłkowym może zostać wyłącznie pokrzywdzony, który reprezentuje interes Skarbu Państwa (np. naczelnik urzędu skarbowego), natomiast osoby fizyczne nie mają takiego prawa."
],
"correct": 0
},
{
"question": "757. Kim na gruncie polskiego procesu karnego jest oskarżyciel subsydiarny (posiłkowy subsydiarny - art. 55 KPK)?",
"answers": [
"Jest to pokrzywdzony, który wnosi własny akt oskarżenia do sądu w sprawie ściganej z oskarżenia publicznego, w sytuacji gdy prokurator dwukrotnie wydał postanowienie o odmowie wszczęcia lub umorzeniu postępowania.",
"Jest to prokurator z jednostki nadrzędnej (np. Prokuratury Okręgowej), który przejmuje w całości akt oskarżenia sporządzony i wniesiony uprzednio przez prokuratora niższego szczebla z powodu błędów formalnych.",
"Jest to prawny reprezentant pokrzywdzonego (np. adwokat lub radca prawny), który na mocy pełnomocnictwa występuje w sądzie w jego imieniu, zastępując całkowicie oskarżyciela publicznego.",
"Jest to oskarżyciel prywatny, który na etapie postępowania odwoławczego (apelacji) dołącza się do toczącego się postępowania, wspierając argumentację prawną prokuratora."
],
"correct": 0
},
{
"question": "758. Jaka jest fundamentalna różnica w prawie karnym procesowym między \"wyjaśnieniami\" a \"zeznaniami\"?",
"answers": [
"Wyjaśnienia składa podejrzany i oskarżony (nie ponosząc odpowiedzialności karnej za mówienie nieprawdy na podstawie art. 233 KK), natomiast zeznania składa świadek, który jest zobowiązany do mówienia prawdy pod rygorem sankcji karnej.",
"Wyjaśnienia składa wyłącznie świadek powołany przez obronę, a zeznania składa świadek powołany przez oskarżyciela, co warunkuje różny sposób oceny tych dowodów przez niezawisły sąd.",
"Prawo procesowe nie wprowadza takiego rozróżnienia; oba terminy oznaczają dokładnie to samo i są powszechnie stosowane zamiennie zarówno przez sądy, jak i organy ścigania w protokołach.",
"Wyjaśnienia składa biegły ustnie na rozprawie w celu doprecyzowania opinii pisemnej, natomiast zeznania składa każda osoba fizyczna wezwana w charakterze bezpośredniego świadka zdarzenia."
],
"correct": 0
},
{
"question": "759. Zgodnie z art. 175 § 1 KPK, jakie fundamentalne prawo przysługuje oskarżonemu (podejrzanemu) w kwestii składania wyjaśnień?",
"answers": [
"Oskarżony ma prawo składać wyjaśnienia; może jednak bez podania powodów odmówić odpowiedzi na poszczególne pytania lub odmówić składania wyjaśnień w ogóle.",
"Oskarżony ma obowiązek złożenia wyczerpujących wyjaśnień na pierwszym etapie śledztwa, jednakże na etapie sądowym może już odmówić odpowiedzi na pytania prokuratora.",
"Oskarżony może odmówić składania wyjaśnień jedynie wtedy, gdy jego obrońca wykaże przed sądem, że stan psychiczny oskarżonego uniemożliwia mu racjonalne formułowanie myśli.",
"Oskarżony ma prawo odmówić odpowiedzi wyłącznie na te pytania, które bezpośrednio mogą narazić osoby mu najbliższe na odpowiedzialność karną, lecz na pytania dotyczące jego czynu musi odpowiedzieć."
],
"correct": 0
},
{
"question": "760. Czy oskarżony ma prawo zataić lub sfałszować swoje dane osobowe, powołując się na prawo do milczenia (art. 74 § 1 i art. 213 § 1 KPK)?",
"answers": [
"Nie, oskarżony ma bezwzględny obowiązek poddania się czynnościom identyfikacyjnym oraz podania prawdziwych danych dotyczących swojej tożsamości (imię, nazwisko, wiek, zatrudnienie, karalność); prawo do milczenia dotyczy wyłącznie okoliczności zarzucanego czynu.",
"Tak, prawo do milczenia ma charakter absolutny, co oznacza, że oskarżony może legalnie odmawiać podania nawet swoich personaliów, zmuszając organ do ustalenia ich wyłącznie drogą operacyjną.",
"Nie, ale zatajenie danych osobowych nie pociąga za sobą żadnych skutków procesowych ani karnych, stanowiąc jedynie formę pasywnego oporu tolerowaną przez ustawodawcę.",
"Oskarżony musi podać wyłącznie swoje imię i nazwisko; wszelkie pytania o jego dotychczasową karalność czy miejsce zatrudnienia naruszają domniemanie niewinności i oskarżony nie musi na nie odpowiadać."
],
"correct": 0
},
{
"question": "761. Zgodnie z art. 182 § 1 KPK, kto w postępowaniu karnym posiada prawo do odmowy złożenia zeznań?",
"answers": [
"Osoba najbliższa dla oskarżonego (np. małżonek, rodzeństwo) może całkowicie odmówić zeznań w sprawie.",
"Każdy naoczny świadek zdarzenia może odmówić zeznań, jeżeli obiektywnie obawia się zemsty ze strony zorganizowanej grupy przestępczej.",
"Prawo do odmowy zeznań przysługuje wyłącznie świadkom będącym funkcjonariuszami publicznymi, jeżeli przedmiot sprawy objęty jest klauzulą tajności.",
"Osoba najbliższa dla pokrzywdzonego może odmówić zeznań, jednakże osoba najbliższa dla oskarżonego ma ustawowy obowiązek zeznawać, o ile sąd zwolni ją z tej powinności."
],
"correct": 0
},
{
"question": "762. Jakie prawo przysługuje świadkowi z mocy art. 183 § 1 KPK w sytuacji, gdy nie ma on prawa do całkowitej odmowy zeznań (nie jest osobą najbliższą)?",
"answers": [
"Świadek może uchylić się od odpowiedzi na konkretne pytanie, jeżeli udzielenie odpowiedzi mogłoby narazić jego lub osobę dla niego najbliższą na odpowiedzialność za przestępstwo lub przestępstwo skarbowe.",
"Świadek może uchylić się od odpowiedzi na zadane pytanie tylko wówczas, gdy pytanie to w rażący sposób narusza jego godność osobistą lub ujawnia tajemnice jego pożycia intymnego.",
"Świadek nie będący osobą najbliższą dla oskarżonego nie może uchylić się od odpowiedzi na żadne pytanie zadane przez sąd, gdyż tamuje to zasady prawdy materialnej.",
"Świadek może odmówić odpowiedzi na każde pytanie prokuratora, jednak ma bezwzględny obowiązek odpowiadać na pytania zadawane bezpośrednio przez sędziego przewodniczącego."
],
"correct": 0
},
{
"question": "763. Czym skutkuje uchybienie przez organ procesowy obowiązkowi pouczenia świadka o odpowiedzialności karnej za składanie fałszywych zeznań (art. 190 KPK) przed przesłuchaniem?",
"answers": [
"Brak uprzedzenia świadka o odpowiedzialności karnej za fałszywe zeznania uniemożliwia późniejsze pociągnięcie go do odpowiedzialności z art. 233 KK, jeżeli złoży on zeznania nieprawdziwe.",
"Brak takiego uprzedzenia nie niesie żadnych skutków prawnych, gdyż na każdym obywatelu ciąży domniemanie powszechnej znajomości prawa karnego (ignorantia iuris nocet).",
"Brak takiego pouczenia powoduje obligatoryjne i natychmiastowe umorzenie całego postępowania karnego z uwagi na rażącą obrazę przepisów postępowania dowodowego.",
"Jeżeli funkcjonariusz Policji zapomniał pouczyć świadka na początku przesłuchania, może to legalnie uzupełnić w formie aneksu pisemnego po zakończeniu postępowania przygotowawczego."
],
"correct": 0
},
{
"question": "764. Zgodnie z art. 193 § 1 KPK, w jakiej sytuacji organ procesowy (Policja, Prokurator, Sąd) ma obowiązek zasięgnięcia opinii biegłego?",
"answers": [
"Jeżeli stwierdzenie okoliczności mających istotne znaczenie dla rozstrzygnięcia sprawy wymaga wiadomości specjalnych (np. z zakresu medycyny, balistyki, mechaniki).",
"Obowiązek powołania biegłego istnieje w każdej sprawie o zbrodnię, niezależnie od tego, czy stan faktyczny jest oczywisty i czy wymaga użycia specjalistycznej aparatury.",
"Organ ma obowiązek powołania biegłego wyłącznie na wyraźny i odpowiednio uzasadniony na piśmie wniosek dowodowy złożony przez obrońcę oskarżonego.",
"Zasięgnięcie opinii biegłego jest zawsze i w każdym przypadku fakultatywne; o jego ewentualnym powołaniu decyduje swobodne, wewnętrzne przekonanie sędziego prowadzącego sprawę."
],
"correct": 0
},
{
"question": "765. Jak definiuje się w procedurze karnej bezwzględny zakaz dowodowy chroniący tajemnicę spowiedzi (art. 178 pkt 2 KPK)?",
"answers": [
"Nie wolno przesłuchiwać jako świadka duchownego co do faktów, o których dowiedział się przy spowiedzi; zakaz ten nie może zostać uchylony przez żaden organ ani zwolniony przez samego penitenta.",
"Nie wolno przesłuchiwać duchownego co do faktów z tajemnicy spowiedzi, chyba że spowiadający się podejrzany na piśmie, w obecności notariusza, zwolni go z tego prawnego obowiązku.",
"Sąd okręgowy na wniosek prokuratora może uchylić tajemnicę spowiedzi wyłącznie w sprawach o zbrodnie przeciwko bezpieczeństwu państwa lub terroryzm.",
"Duchownego można przesłuchać na okoliczności objęte tajemnicą spowiedzi, jednak z jego zeznań sporządza się odrębny protokół podlegający utajnieniu w kancelarii tajnej sądu."
],
"correct": 0
},
{
"question": "766. Co do zasady (art. 170 § 1 KPK), na jakiej podstawie organ procesowy może oddalić wniosek dowodowy złożony przez stronę?",
"answers": [
"M.in. jeżeli przeprowadzenie dowodu jest niedopuszczalne, okoliczność nie ma znaczenia dla rozstrzygnięcia, dowód jest nieprzydatny, nie da się go przeprowadzić lub wniosek w sposób oczywisty zmierza do przedłużenia postępowania.",
"Wniosek dowodowy ulega oddaleniu tylko wtedy, gdy dowód ten został zawnioskowany po terminie 7 dni od formalnego wniesienia aktu oskarżenia do sądu rejonowego.",
"Sąd oddala wniosek dowodowy zawsze, gdy do stwierdzenia konkretnej okoliczności organ musiałby ponieść wysokie koszty procesowe przewyższające wartość sporu.",
"W polskim procesie karnym nie ma prawnej możliwości oddalenia wniosku dowodowego oskarżonego, gdyż stanowiłoby to fundamentalne naruszenie przysługującego mu prawa do obrony materialnej."
],
"correct": 0
},
{
"question": "767. Czy, zgodnie z art. 170 § 2 KPK, organ prowadzący sprawę może oddalić nowy wniosek dowodowy strony, argumentując to tym, że w świetle dotychczasowych dowodów wina jest już oczywista?",
"answers": [
"Nie, nie można oddalić wniosku dowodowego na tej podstawie, że dotychczasowe dowody wykazały już przeciwieństwo tego, co wnioskodawca zamierza udowodnić.",
"Tak, jeżeli sąd po przeprowadzeniu głównych dowodów z aktu oskarżenia nabierze bezwzględnego przekonania o winie oskarżonego, ma prawny obowiązek zablokować dalsze wnioski obrony.",
"Nie, chyba że wniosek złożył sam oskarżony po ogłoszeniu mów końcowych; w takiej sytuacji sąd ocenia dowód bez wywoływania rozprawy w trybie zaocznym.",
"Tak, prokurator w toku śledztwa może to uczynić zawsze, natomiast sędzia na etapie postępowania rozpoznawczego musi w tym celu uzyskać zgodę oskarżyciela publicznego."
],
"correct": 0
},
{
"question": "768. W jakiej przewidzianej prawem formie zapada decyzja sądu (lub prokuratora w śledztwie) o oddaleniu wniosku dowodowego (art. 170 § 3 KPK)?",
"answers": [
"Oddalenie wniosku dowodowego następuje wyłącznie w formie postanowienia, które musi zawierać uzasadnienie faktyczne i prawne.",
"Oddalenie wniosku dowodowego następuje w drodze ustnego i niezaskarżalnego zarządzenia przewodniczącego składu, wpisywanego skrótowo do protokołu rozprawy.",
"Decyzja o oddaleniu wniosku dowodowego ma zawsze formę wyroku częściowego, który może zostać zaskarżony bezpośrednio do Sądu Najwyższego za pomocą kasacji.",
"Sąd nie wydaje żadnej formalnej decyzji odmawiającej; faktyczne nieprzeprowadzenie dowodu do końca przewodu sądowego oznacza jego milczące i legalne oddalenie."
],
"correct": 0
},
{
"question": "769. Co oznacza zasada wprowadzona do art. 168a KPK dotycząca tzw. \"owoców zatrutego drzewa\" (użycie dowodów zdobytych nielegalnie)?",
"answers": [
"Dowodu nie można uznać za niedopuszczalny wyłącznie na tej podstawie, że został uzyskany z naruszeniem przepisów, z wyjątkiem dowodów uzyskanych np. przez funkcjonariusza w wyniku zabójstwa, umyślnego spowodowania uszczerbku na zdrowiu lub pozbawienia wolności.",
"Każdy bez wyjątku dowód pozyskany z naruszeniem jakichkolwiek przepisów administracyjnych lub proceduralnych jest natychmiast wykluczany z materiału i niszczony na mocy zarządzenia sądu.",
"Polska procedura karna pozwala na swobodne używanie nawet dowodów zdobytych przy pomocy bezpośrednich tortur fizycznych, o ile dowody te mają kluczowe znaczenie w sprawie o zbrodnię.",
"Jeżeli policjant zdobył dowód w drodze nielegalnego przeszukania bez prokuratorskiego nakazu, dowód ten jest uznawany przez sąd tylko wtedy, gdy oskarżony nie złoży sprzeciwu w terminie zawitym."
],
"correct": 0
},
{
"question": "770. Czym, zgodnie z procedurą karną (art. 172 KPK), jest konfrontacja na etapie postępowania dowodowego?",
"answers": [
"Jest to czynność polegająca na jednoczesnym przesłuchaniu i postawieniu wobec siebie osób przesłuchiwanych (świadków lub oskarżonych) w celu bezpośredniego wyjaśnienia sprzeczności zachodzących w ich oświadczeniach.",
"Jest to czynność operacyjna prowadzona wyłącznie przez Policję w terenie, polegająca na jednorazowym zaprezentowaniu świadkowi grupy osób w celu fizycznego rozpoznania sprawcy czynu.",
"Konfrontacja to procesowy moment odczytania oskarżonemu aktu oskarżenia w obecności samego pokrzywdzonego, przed którym musi złożyć przyrzeczenie.",
"Jest to etap końcowy przewodu sądowego, w którym oskarżyciel publiczny zadaje krzyżowe pytania obrońcy oskarżonego w celu udowodnienia mu błędów logicznych w przyjętej linii obrony."
],
"correct": 0
},
{
"question": "771. Jaki cel przyświeca przeprowadzeniu przez organ czynności dowodowej zwanej \"eksperymentem procesowym\" (art. 211 KPK)?",
"answers": [
"W celu sprawdzenia okoliczności mających istotne znaczenie dla sprawy przeprowadza się doświadczenie lub odtworzenie przebiegu stanowiących przedmiot rozpoznania zdarzeń lub ich fragmentów (np. sprawdzenie widoczności na drodze).",
"Eksperyment procesowy przeprowadza się wyłącznie na oskarżonym, wymuszając na nim symulację popełnionego czynu w warunkach laboratoryjnych, aby zbadać jego poziom agresji lub odruchy warunkowe.",
"Jest to badanie psychiatryczne na odległość, stosowane przez sąd wobec świadków, u których zachodzi podejrzenie ukrywania kluczowych informacji mogących uratować oskarżonego.",
"Eksperyment procesowy polega na celowym i kontrolowanym sprowokowaniu potencjalnego sprawcy do przyjęcia korzyści majątkowej, w celu udowodnienia mu przestępstwa urzędniczego."
],
"correct": 0
},
{
"question": "772. Komu, z mocy art. 444 § 1 KPK, przysługuje prawo do wniesienia apelacji od nieprawomocnego wyroku sądu pierwszej instancji?",
"answers": [
"Stronom postępowania (np. prokuratorowi, oskarżonemu), podmiotowi zobowiązanemu określonemu w ustawie, a w wyjątkowych przypadkach także pokrzywdzonemu, o ile wyrok dotyczy warunkowego umorzenia postępowania.",
"Wyłącznie oskarżycielowi publicznemu (prokuratorowi) oraz obrońcy oskarżonego; sam oskarżony bez udziału profesjonalnego pełnomocnika nie może skutecznie złożyć apelacji.",
"Każdej osobie fizycznej i prawnej, która brała udział w postępowaniu przygotowawczym w charakterze świadka i czuje się poszkodowana rozstrzygnięciem sądu.",
"Stronom postępowania, jednakże oskarżyciel publiczny traci to uprawnienie, jeżeli w mowie końcowej przed sądem pierwszej instancji domagał się kary o charakterze wolnościowym."
],
"correct": 0
},
{
"question": "773. Jaki jest ustawowy, zawity termin na wniesienie apelacji w polskiej procedurze karnej (art. 445 § 1 KPK)?",
"answers": [
"Apelację wnosi się w terminie 14 dni od daty doręczenia wyroku z uzasadnieniem; termin ten jest zawity i jego niedotrzymanie skutkuje bezskutecznością czynności.",
"Apelację wnosi się w terminie 30 dni od daty ogłoszenia wyroku na sali rozpraw, pod warunkiem jednoczesnego złożenia wniosku o pisemne uzasadnienie.",
"Apelację wnosi się w terminie 7 dni od dnia doręczenia wyroku z uzasadnieniem, a jego upływ obliguje sąd odwoławczy do odrzucenia pisma z urzędu.",
"Termin na wniesienie apelacji jest instrukcyjny i wynosi 14 dni od doręczenia uzasadnienia, jednak strona może go przedłużyć składając zwykłe zawiadomienie pocztowe."
],
"correct": 0
},
{
"question": "774. Co w polskim procesie karnym oznacza tzw. zasada ne peius uregulowana w art. 454 § 1 KPK, chroniąca oskarżonego w postępowaniu apelacyjnym?",
"answers": [
"Sąd odwoławczy nie może skazać oskarżonego, który został uniewinniony w pierwszej instancji lub co do którego w pierwszej instancji umorzono postępowanie (może jedynie uchylić wyrok i przekazać sprawę do ponownego rozpoznania).",
"Sąd odwoławczy nie może podwyższyć kary pozbawienia wolności orzeczonej przez sąd pierwszej instancji, jeżeli apelację na niekorzyść wniósł oskarżyciel posiłkowy.",
"Sąd odwoławczy nie może zmienić kwalifikacji prawnej czynu na surowszą, niezależnie od faktu i granic zaskarżenia określonych we wniesionej apelacji.",
"Sąd odwoławczy nie może nakazać zwrotu sprawy do postępowania przygotowawczego (do prokuratora) pod żadnym pozorem, o ile sprawca przyznał się do winy."
],
"correct": 0
},
{
"question": "775. Jakie granice rozpoznania sprawy przez sąd odwoławczy wyznacza art. 433 § 1 KPK?",
"answers": [
"Sąd odwoławczy rozpoznaje sprawę w granicach zaskarżenia, a jeżeli w środku odwoławczym zostały sformułowane zarzuty – również w granicach podniesionych zarzutów; w szerszym zakresie bierze sprawę pod uwagę tylko w wypadkach wskazanych w ustawie (np. BPO).",
"Sąd odwoławczy rozpoznaje sprawę całkowicie od nowa (de novo), przeprowadzając cały proces dowodowy bez skrępowania jakimikolwiek zarzutami podniesionymi w apelacji.",
"Sąd odwoławczy jest ściśle i bezwzględnie związany wyłącznie wnioskami apelacji i pod żadnym pozorem nie może wyjść poza ich zakres, nawet jeśli stwierdzi bezwzględną przyczynę odwoławczą.",
"Sąd odwoławczy bada z urzędu jedynie poprawność kwalifikacji prawnej czynu i wysokość kary, nie wnikając w zarzuty stron dotyczące błędu w ustaleniach faktycznych."
],
"correct": 0
},
{
"question": "776. Jakie trzy główne nadzwyczajne środki zaskarżenia przewiduje dział XI Kodeksu postępowania karnego?",
"answers": [
"Kasację, wznowienie postępowania oraz skargę na wyrok sądu odwoławczego uchylający wyrok sądu pierwszej instancji i przekazujący sprawę do ponownego rozpoznania.",
"Kasację zwyczajną, apelację nadzwyczajną prokuratora generalnego oraz powództwo o stwierdzenie nieważności prawomocnego wyroku skazującego.",
"Wznowienie postępowania, zażalenie na prawomocne umorzenie do Sądu Najwyższego oraz ułaskawienie stosowane przez Prezydenta RP w trybie procesowym.",
"Kasację nadzwyczajną, wniosek o unieważnienie dowodów poszlakowych w trybie pilnym oraz sprzeciw od wyroku nakazowego."
],
"correct": 0
},
{
"question": "777. Od jakiego konkretnie orzeczenia stronie przysługuje prawo do wniesienia zwyczajnej kasacji (art. 519 KPK)?",
"answers": [
"Kasacja przysługuje od prawomocnego wyroku sądu odwoławczego (sądu drugiej instancji) kończącego postępowanie oraz od prawomocnego postanowienia sądu odwoławczego o umorzeniu postępowania i zastosowaniu środka zabezpieczającego.",
"Kasacja przysługuje od każdego prawomocnego wyroku sądu rejonowego, od którego strona nie wniosła w terminie zwyczajnej apelacji, pod warunkiem udowodnienia nowych faktów.",
"Kasacja przysługuje na ostateczne, zatwierdzone przez sąd wyższej instancji postanowienie prokuratora o umorzeniu śledztwa w sprawie o zbrodnię.",
"Kasacja przysługuje od nieprawomocnego wyroku sądu okręgowego w przypadku, gdy prokurator i obrońca zgodnie uznają, że naruszono przepisy prawa materialnego."
],
"correct": 0
},
{
"question": "778. Co może stanowić podstawę (zarzut) wniesienia kasacji do Sądu Najwyższego (art. 523 § 1 KPK)?",
"answers": [
"Kasacja może być wniesiona tylko z powodu uchybień stanowiących Bezwzględne Przyczyny Odwoławcze (art. 439 KPK) lub z powodu innego rażącego naruszenia prawa, jeżeli mogło ono mieć istotny wpływ na treść orzeczenia.",
"Kasacja może być wniesiona z powodu rażącego błędu w ustaleniach faktycznych przyjętych za podstawę wyroku, jeżeli błąd ten zmienił ostateczny wymiar kary.",
"Kasację wnosi się na podstawie pojawienia się w przestrzeni publicznej nowych, nieznanych dotąd sądowi świadków posiadających kluczową wiedzę o zdarzeniu.",
"Kasacja może być warta uwzględnienia wyłącznie z powodu niewspółmierności kary, polegającej na nałożeniu niesprawiedliwie wysokiej grzywny za przewinienie nieumyślne."
],
"correct": 0
},
{
"question": "779. Czy na gruncie procedury karnej kasacja może być wniesiona z powodu rażącej niewspółmierności kary (art. 523 § 1 KPK)?",
"answers": [
"Nie, ustawa wprost stanowi, że kasacja nie może być wniesiona wyłącznie z powodu niewspółmierności kary.",
"Tak, jeżeli orzeczona kara pozbawienia wolności przekracza 10 lat, Sąd Najwyższy obligatoryjnie bada zarzut niewspółmierności i na jego podstawie przyjmuje kasację.",
"Nie, chyba że zarzut ten poparty jest dodatkowym zażaleniem pokrzywdzonego, który domaga się zaostrzenia kary finansowej z powództwa adhezyjnego.",
"Tak, jednak wyłącznie w kasacji nadzwyczajnej wnoszonej przez Rzecznika Praw Obywatelskich, który działa w interesie społecznym skazanego."
],
"correct": 0
},
{
"question": "780. Jaki szczególny rygor formalny (tzw. przymus) dotyczy sporządzenia i wniesienia kasacji przez stronę w postępowaniu karnym (art. 526 § 2 KPK)?",
"answers": [
"Kasacja musi być sporządzona i podpisana przez obrońcę lub pełnomocnika będącego adwokatem, albo radcą prawnym (tzw. przymus adwokacko-radcowski).",
"Kasacja musi być sporządzona na specjalnym, urzędowym formularzu zatwierdzonym przez Ministra Sprawiedliwości i podpisana osobiście przez oskarżonego i pokrzywdzonego.",
"Przymus formalny polega na obowiązku wniesienia pisma drogą elektroniczną (przez ePUAP) w terminie do godziny 15:00 w ostatnim dniu terminu zawitego.",
"Kasacja wymaga uzyskania przed jej sporządzeniem tzw. przedsądu z Sądu Apelacyjnego, potwierdzającego na piśmie, że zarzuty są merytorycznie zasadne."
],
"correct": 0
},
{
"question": "781. Jaki jest termin i tryb na wniesienie zwyczajnej kasacji przez strony postępowania (art. 524 § 1 KPK)?",
"answers": [
"Termin do wniesienia kasacji wynosi 30 dni od daty doręczenia stronie orzeczenia sądu odwoławczego z uzasadnieniem; kasację wnosi się do Sądu Najwyższego za pośrednictwem sądu odwoławczego.",
"Termin wynosi 14 dni od momentu prawomocności orzeczenia, a kasację wysyła się bezpośrednio listem poleconym na adres Sądu Najwyższego.",
"Termin do wniesienia kasacji jest instrukcyjny i wynosi do 60 dni od ustnego ogłoszenia wyroku na posiedzeniu drugiej instancji bez udziału stron.",
"Termin ten wynosi dokładnie rok kalendarzowy od daty wydania prawomocnego wyroku sądu rejonowego i jest liczony z wyłączeniem dni świątecznych."
],
"correct": 0
},
{
"question": "782. Komu, z mocy art. 521 KPK, przysługuje prawo do wniesienia tzw. kasacji nadzwyczajnej, która może dotyczyć każdego prawomocnego orzeczenia kończącego postępowanie?",
"answers": [
"Prawo to przysługuje Rzecznikowi Praw Obywatelskich, Rzecznikowi Praw Dziecka (w zakresie ich kompetencji) oraz Prokuratorowi Generalnemu.",
"Prawo to przysługuje Prezydentowi Rzeczypospolitej Polskiej, Ministrowi Sprawiedliwości w trybie odrębnym oraz Prezesowi Sądu Najwyższego.",
"Prawo to posiada wyłącznie skład siedmiu sędziów Sądu Apelacyjnego, działających jako organ kolegialny, zawiadamiający Sąd Najwyższy z urzędu.",
"Uprawnienie to zostało zastrzeżone ściśle dla Krajowej Rady Sądownictwa, jeżeli sprawa dotyczy prawomocnego orzeczenia z rażącą obrazą Konstytucji."
],
"correct": 0
},
{
"question": "783. Czy istnieje przedawnienie prawa do wniesienia kasacji nadzwyczajnej (art. 524 § 2 i 3 KPK)?",
"answers": [
"Dla podmiotów kwalifikowanych (np. PG, RPO) termin nie jest ograniczony, z tym że niedopuszczalne jest uwzględnienie kasacji na niekorzyść oskarżonego, jeżeli wniesiono ją po upływie roku od uprawomocnienia się orzeczenia.",
"Kasacja nadzwyczajna może być wniesiona w każdym czasie bez żadnych ograniczeń, niezależnie od tego, czy zarzuty są na korzyść, czy na niekorzyść prawomocnie skazanego.",
"Termin wynosi bezwzględnie 5 lat od momentu wydania ostatecznego orzeczenia, po czym prawa do złożenia kasacji wygasają całkowicie na skutek przedawnienia karalności wykonania.",
"Kasacja na niekorzyść może zostać wniesiona w terminie 10 lat, a na korzyść w terminie 1 roku od daty uprawomocnienia orzeczenia."
],
"correct": 0
},
{
"question": "784. Na czym opiera się instytucja wznowienia postępowania prawomocnie zakończonego z powodu tzw. propter nova (nowe fakty i dowody - art. 540 § 1 pkt 2 KPK)?",
"answers": [
"Wznawia się je, jeżeli po wydaniu orzeczenia wyjdą na jaw nowe fakty lub dowody nieznane przedtem sądowi, wskazujące na to, że skazany nie popełnił czynu, czyn nie stanowił przestępstwa lub skazano go za przestępstwo zagrożone surowszą karą.",
"Wznawia się je każdorazowo na wniosek organów Policji, które w oparciu o badania wariograficzne udowodnią, że sprawca został uprzednio skazany za zbyt łagodny czyn i domagają się zaostrzenia kary.",
"Wznawia się je obligatoryjnie, jeżeli w toku kolejnego, niezwiązanego z pierwszą sprawą śledztwa oskarżony ponownie przyzna się do dawnego, prawomocnie osądzonego występku.",
"Wznawia się je, jeżeli nowa ekspertyza grafologiczna zaprzeczy wnioskom poprzedniego biegłego, jednak warunkiem jest, aby dotyczyło to sprawy o wykroczenie karnoskarbowe."
],
"correct": 0
},
{
"question": "785. Kiedy dochodzi do wznowienia postępowania w oparciu o tzw. przesłankę propter falsa (art. 540 § 1 pkt 1 KPK)?",
"answers": [
"Jeżeli w związku z prawomocnie zakończonym postępowaniem dopuszczono się przestępstwa (np. fałszywe zeznania, łapówkarstwo sędziego), a istnieje uzasadniona podstawa do przyjęcia, że mogło to mieć wpływ na treść orzeczenia.",
"Jeżeli prokurator po uprawomocnieniu się wyroku wykaże, że oskarżony w toku postępowania składał fałszywe wyjaśnienia, realizując tym samym złą strategię obrony materialnej.",
"Jeżeli nowo wyłoniony skład sędziowski na niejawnym zebraniu stwierdzi, że w wyroku popełniono kardynalny błąd matematyczny przy zaliczaniu aresztu na poczet kary.",
"Tylko i wyłącznie wtedy, gdy dowód rzeczowy zabezpieczony na miejscu zdarzenia uległ całkowitemu zniszczeniu na skutek niewłaściwego przechowywania w depozycie sądowym."
],
"correct": 0
},
{
"question": "786. Jaki rygor dowodowy narzuca ustawa (art. 541 § 1 KPK), by skutecznie wznowić postępowanie z powodu faktu, że w jego toku dopuszczono się przestępstwa (propter falsa)?",
"answers": [
"Czyn stanowiący takie przestępstwo (np. fałszywe zeznania świadka) musi być najpierw ustalony prawomocnym wyrokiem skazującym, chyba że orzeczenie takie nie może zapaść z powodu przeszkód prawnych (np. śmierć sprawcy, przedawnienie).",
"Dopuszczenie się takiego przestępstwa musi zostać uprawdopodobnione w notatce urzędowej oficera operacyjnego CBA z dołączonymi jawnymi stenogramami z podsłuchów sędziego.",
"Udowodnienie popełnienia przestępstwa w toku procedury opiera się wyłącznie na swobodnej ocenie materiałów przez sąd apelacyjny w ramach wniesionego subsydiarnego aktu oskarżenia.",
"Nie stawia się żadnych wymogów prawnych – wystarczy samo złożenie stosownego zawiadomienia do Prokuratury Krajowej, które automatycznie zawiesza wykonanie kontrowersyjnego wyroku."
],
"correct": 0
},
{
"question": "787. Czy można wznowić postępowanie sądowe na niekorzyść skazanego (np. z powodu wykrycia nowych dowodów jego winy), po tym jak został on prawomocnie uniewinniony (art. 540 § 2 KPK)?",
"answers": [
"Postępowanie wznawia się na niekorzyść tylko wtedy, gdy umorzenie lub wyrok uniewinniający zapadły na skutek przestępstwa (propter falsa) albo w wyniku unieważnienia wyroku przez Sąd Najwyższy (nowe fakty i dowody mogą stanowić podstawę wznowienia tylko na korzyść).",
"Tak, zawsze i w każdym czasie, gdyż prawo polskie w dążeniu do zasady prawdy materialnej pozwala na uchylenie każdego wyroku, o ile Policja dysponuje dowodami z DNA zbrodniarza.",
"Postępowanie można wznowić na niekorzyść z powołaniem na nowe dowody (propter nova), ale pod warunkiem rygorystycznego wniesienia wniosku przez prokuratora w terminie do 3 miesięcy od wyroku.",
"Nie, w polskim procesie karnym instytucja wznowienia postępowania na niekorzyść oskarżonego została całkowicie wykreślona i zablokowana przez orzecznictwo Europejskiego Trybunału Praw Człowieka."
],
"correct": 0
},
{
"question": "788. Jaki szczególny powód przewiduje ustawa dla wznowienia postępowania wobec prawomocnego rozstrzygnięcia, który związany jest z hierarchią norm (art. 540 § 2 KPK)?",
"answers": [
"Wznawia się postępowanie również wtedy, gdy Trybunał Konstytucyjny orzekł o niezgodności z Konstytucją, ratyfikowaną umową międzynarodową lub z ustawą przepisu prawnego, na podstawie którego zostało wydane orzeczenie.",
"Wznawia się postępowanie obligatoryjnie, jeżeli Rzecznik Praw Obywatelskich w corocznym sprawozdaniu stwierdził rażącą dysproporcję w wymierzaniu sankcji karnych na terenie danego okręgu sądowego.",
"Wznawia się postępowanie w każdej sytuacji, w której zmieniły się na korzyść sprawcy zwykłe przepisy rangi rozporządzenia regulujące wprost kwestie BHP w zakładzie pracy.",
"Wznawia się postępowanie z urzędu w przypadku prawomocnego uchylenia przez Sejm RP danej ustawy podatkowej z mocą wsteczną, ale tylko jeśli przestępstwo polegało na praniu brudnych pieniędzy."
],
"correct": 0
},
{
"question": "789. W jakim niezwykle rzadkim przypadku wznowienie postępowania następuje z urzędu (art. 542 § 3 KPK), a nie na wniosek stron?",
"answers": [
"Wznowienie następuje z urzędu wyłącznie w razie ujawnienia się uchybień stanowiących Bezwzględne Przyczyny Odwoławcze z art. 439 § 1 KPK (np. orzekał sędzia podlegający wyłączeniu z mocy prawa).",
"Sąd wyższej instancji wznawia postępowanie z urzędu w każdej sprawie o przestępstwo popełnione ze szczególnym okrucieństwem, co ma gwarantować ostateczną pewność prawomocnego wyroku.",
"Wznowienie to następuje wyłącznie po osobistej interwencji i pisemnym postanowieniu Ministra Sprawiedliwości w sprawach budzących rażący sprzeciw opinii publicznej.",
"Wznowienie z urzędu występuje jedynie na skutek odnalezienia nowego, wcześniej nieznanego i ukrywającego się świadka kluczowego, którego zeznania w pełni oczyszczają oskarżonego."
],
"correct": 0
},
{
"question": "790. Który organ sądowy jest właściwy do rozstrzygnięcia w kwestii wznowienia postępowania karnego (art. 544 § 1 i 2 KPK)?",
"answers": [
"O wznowieniu postępowania orzeka sąd apelacyjny, a jeżeli wniosek dotyczy prawomocnego orzeczenia sądu apelacyjnego lub Sądu Najwyższego – orzeka Sąd Najwyższy.",
"Wniosek bada z urzędu bezpośrednio sąd, który wydał orzeczenie w pierwszej instancji, działając jednak w odrębnym, rozszerzonym o ławników składzie orzekającym.",
"Wznowienia dokonuje na wniosek pokrzywdzonego Naczelny Sąd Administracyjny, o ile sprawa dotyczyła korupcji urzędniczej lub uszczuplenia wpływów do kasy Skarbu Państwa.",
"Decyzję o wznowieniu wydaje Krajowa Rada Sądownictwa, delegując całe postępowanie przygotowawcze i akta główne bezpośrednio do prokuratury wyższego szczebla celem dokonania weryfikacji."
],
"correct": 0
},
{
"question": "791. Co dzieje się z wykonaniem prawomocnego wyroku po złożeniu do Sądu Najwyższego wniosku o wznowienie postępowania lub kasacji (art. 532 § 1 i art. 545 § 1 KPK)?",
"answers": [
"Złożenie kasacji ani wniosku o wznowienie postępowania nie wstrzymuje wykonania orzeczenia z mocy prawa; jednakże właściwy sąd może postanowić o wstrzymaniu jego wykonania, jeśli uzna to za uzasadnione.",
"Samo złożenie któregokolwiek z tych środków natychmiastowo i obligatoryjnie tamuje prawomocność wyroku i zwalnia skazanego z odbywania kary do czasu ostatecznego rozstrzygnięcia.",
"Złożenie kasacji wymusza na dyrektorze zakładu karnego obowiązek przeniesienia skazanego na oddział półotwarty bez dozoru, by oczekiwał on w lżejszych warunkach na decyzję sądu.",
"Wykonanie wyroku jest bezwzględnie egzekwowane i żaden z organów odwoławczych w żadnym trybie nadzwyczajnym nie może go wstrzymać z uwagi na powagę rzeczy prawomocnie osądzonej."
],
"correct": 0
},
{
"question": "792. Kto, na mocy art. 326 Kodeksu postępowania karnego, sprawuje zwierzchni nadzór nad postępowaniem przygotowawczym?",
"answers": [
"Prokurator sprawuje nadzór nad postępowaniem przygotowawczym w zakresie, w jakim sam go nie prowadzi.",
"Sąd rejonowy sprawuje wyłączny nadzór nad postępowaniem przygotowawczym prowadzonym przez Policję.",
"Komendant Wojewódzki Policji sprawuje nadzór nad dochodzeniami prowadzonymi przez podległe mu jednostki operacyjne.",
"Prokurator Generalny sprawuje bezpośredni nadzór nad każdym postępowaniem przygotowawczym prowadzonym na terenie kraju."
],
"correct": 0
},
{
"question": "793. Jaki jest ustawowy, merytoryczny warunek wydania postanowienia o przedstawieniu zarzutów osobie podejrzanej (art. 313 § 1 KPK)?",
"answers": [
"Jeżeli dane istniejące w chwili wszczęcia śledztwa lub zebrane w jego toku uzasadniają dostatecznie podejrzenie, że czyn popełniła określona osoba.",
"Jeżeli dane zebrane w toku śledztwa dają absolutną pewność i stanowią bezsporny dowód, że czyn popełniła określona osoba.",
"Jeżeli pokrzywdzony złoży wniosek o ściganie wraz z jednoznacznym i popartym dokumentami wskazaniem tożsamości sprawcy przestępstwa.",
"Jeżeli podejrzany w trakcie wstępnego rozpytania policyjnego dobrowolnie przyzna się do popełnienia zarzucanego mu czynu zabronionego."
],
"correct": 0
},
{
"question": "794. W jakich sprawach prowadzonych na etapie przygotowawczym obligatoryjnie prowadzi się śledztwo zamiast dochodzenia (art. 309 pkt 2 KPK)?",
"answers": [
"O występki, gdy osobą podejrzaną jest sędzia, prokurator, funkcjonariusz Policji, ABW, AW, SKW, SWW, CBA lub Straży Granicznej, a także funkcjonariusz Służby Celno-Skarbowej.",
"O występki, gdy osobą podejrzaną jest wyłącznie sędzia, prokurator lub wysoki rangą urzędnik administracji rządowej posiadający immunitet.",
"O występki skierowane przeciwko mieniu, jeżeli zadeklarowana przez pokrzywdzonego wartość wyrządzonej szkody przekracza stukrotność minimalnego wynagrodzenia za pracę.",
"O zbrodnie, a także o wszystkie występki karnoskarbowe popełnione w warunkach recydywy podstawowej określonej w Kodeksie karnym."
],
"correct": 0
},
{
"question": "795. Czy prokurator może legalnie powierzyć Policji przeprowadzenie całego śledztwa (art. 311 § 2 i 3 KPK)?",
"answers": [
"Prokurator może powierzyć Policji przeprowadzenie śledztwa w całości lub w określonym zakresie, jednakże nie dotyczy to m.in. przedstawienia zarzutów, ich zmiany lub uzupełnienia oraz zamknięcia śledztwa.",
"Prokurator może powierzyć Policji prowadzenie całego śledztwa bez jakichkolwiek ograniczeń, przekazując jej pełnię uprawnień do wydawania wszelkich postanowień kończących sprawę.",
"Prokurator nie może powierzyć Policji prowadzenia śledztwa w całości, a jedynie wykonanie pojedynczych czynności dowodowych, takich jak przeszukanie czy dokonanie oględzin miejsca zdarzenia.",
"Prokurator może powierzyć śledztwo Policji w całości tylko w sprawach o występki ścigane na wniosek, podczas gdy śledztwa w sprawach publicznoskargowych musi prowadzić osobiście."
],
"correct": 0
},
{
"question": "796. Kiedy nie prowadzi się dochodzenia, lecz obligatoryjnie śledztwo, mimo że dla danego czynu ustawa generalnie przewiduje dochodzenie (art. 325c KPK)?",
"answers": [
"M.in. gdy podejrzany jest pozbawiony wolności w tej lub innej sprawie, jest niewidomy, głuchy lub niemy, albo zachodzi uzasadniona wątpliwość co do jego poczytalności.",
"Gdy podejrzany jest obcokrajowcem nieznającym biegle języka polskiego, a organ procesowy nie dysponuje tłumaczem przysięgłym obecnym na stałe w danej jednostce.",
"Gdy pokrzywdzonym jest wyłącznie Skarb Państwa lub jednostka samorządu terytorialnego, a wyrządzona szkoda przekracza próg 50 000 złotych.",
"Gdy oskarżony w toku pierwszych czynności sprawdzających stanowczo odmawia składania wyjaśnień, nie przyznaje się do winy i żąda udziału prokuratora."
],
"correct": 0
},
{
"question": "797. Czym różni się formalnie dochodzenie od śledztwa w kwestii wydawania postanowienia o przedstawieniu zarzutów (art. 325g § 2 KPK)?",
"answers": [
"W dochodzeniu nie jest wymagane sporządzenie postanowienia o przedstawieniu zarzutów, jeżeli przesłuchanie osoby podejrzanej zaczyna się od informacji o treści zarzutu (tzw. zarzuty do protokołu przesłuchania).",
"W dochodzeniu postanowienie o przedstawieniu zarzutów wydaje obligatoryjnie komendant jednostki Policji, a w śledztwie zatwierdza je zawsze i bezwzględnie prokurator okręgowy.",
"W dochodzeniu w ogóle nie stawia się zarzutów osobie podejrzanej, poprzestając na wysłuchaniu jej w charakterze świadka do czasu sporządzenia końcowego aktu oskarżenia.",
"W dochodzeniu oświadczenie o przedstawieniu zarzutów doręcza się podejrzanemu listownie, bez konieczności jego bezpośredniego, osobistego przesłuchania przez policjanta."
],
"correct": 0
},
{
"question": "798. W jakim rygorystycznym terminie powinno zostać sporządzone postanowienie o wszczęciu dochodzenia po złożeniu zawiadomienia o przestępstwie przez pokrzywdzonego (art. 305 § 1 i 3 KPK w zw. z art. 325a § 2)?",
"answers": [
"Postanowienie o wszczęciu lub odmowie wszczęcia dochodzenia wydaje się niezwłocznie, nie później jednak niż w terminie 30 dni od otrzymania zawiadomienia o przestępstwie.",
"Postanowienie o wszczęciu lub odmowie wszczęcia dochodzenia wydaje się niezwłocznie, nie później jednak niż w terminie 14 dni od otrzymania zawiadomienia o przestępstwie.",
"Postanowienie o wszczęciu dochodzenia wydaje się obligatoryjnie w ciągu 7 dni od momentu ustalenia, wylegitymowania i zatrzymania potencjalnego sprawcy czynu.",
"Postanowienie o wszczęciu dochodzenia wydaje się bezwzględnie w terminie 60 dni, o ile postępowanie sprawdzające wymagało wezwania specjalistycznych biegłych."
],
"correct": 0
},
{
"question": "799. Co stanowi prawną podstawę do formalnego zawieszenia postępowania karnego (art. 22 § 1 KPK)?",
"answers": [
"Postępowanie zawiesza się, jeżeli zachodzi długotrwała przeszkoda uniemożliwiająca jego prowadzenie, a w szczególności jeżeli nie można ująć oskarżonego albo nie może on brać udziału w postępowaniu z powodu choroby psychicznej lub innej ciężkiej choroby.",
"Postępowanie zawiesza się, jeżeli pokrzywdzony wyjechał na pobyt stały za granicę i nie ustanowił w kraju pełnomocnika do doręczeń, co uniemożliwia jego wezwanie na przesłuchanie przed sądem.",
"Postępowanie zawiesza się, jeżeli w toku śledztwa pojawiła się konieczność sporządzenia skomplikowanej opinii z zakresu księgowości, której czas przygotowania przez biegłego przekracza 6 miesięcy.",
"Postępowanie zawiesza się, jeżeli proces dowodowy nie dostarczyło w ciągu 3 miesięcy podstaw do wniesienia oskarżenia, ale organy ścigania nadal z urzędu prowadzą tajne czynności operacyjne."
],
"correct": 0
},
{
"question": "800. Jakie obowiązki ciążą na organie procesowym (Policji, Prokuratorze) w okresie, gdy postępowanie karne pozostaje zawieszone (art. 22 § 3 KPK)?",
"answers": [
"W czasie zawieszenia postępowania należy dokonywać odpowiednich czynności w celu zabezpieczenia dowodów przed ich utratą lub zniekształceniem.",
"W czasie zawieszenia postępowania ustaje obowiązek dokonywania jakichkolwiek policyjnych czynności procesowych aż do momentu ustania prawnej przyczyny zawieszenia.",
"W czasie zawieszenia postępowania wolno wykonywać wyłącznie czynności poszukiwawcze za oskarżonym, z całkowitym i bezwzględnym zakazem przesłuchiwania nowych świadków.",
"W czasie zawieszenia postępowania akta przekazuje się do archiwum zakładowego, a Policja może jedynie prowadzić obserwację operacyjną bez zabezpieczania materialnych śladów kryminalistycznych."
],
"correct": 0
},
{
"question": "801. Na czyje postanowienie w kwestii zawieszenia postępowania przygotowawczego służy stronie zażalenie (art. 22 § 2 KPK)?",
"answers": [
"Na postanowienie o zawieszeniu postępowania przysługuje zażalenie.",
"Zażalenie przysługuje wyłącznie na postanowienie o odwieszeniu (podjęciu) postępowania, wniesione na piśmie przez obrońcę podejrzanego.",
"Postanowienie o zawieszeniu postępowania w formie dochodzenia jest niezaskarżalne i staje się ostateczne z chwilą zatwierdzenia go przez prokuratora nadzorującego.",
"Zażalenie na zawieszenie przysługuje jedynie oskarżycielowi posiłkowemu w sprawach o przestępstwa gospodarcze ścigane bezwzględnie z urzędu."
],
"correct": 0
},
{
"question": "802. Jaki skutek procesowy następuje w sytuacji, gdy po wykorzystaniu wszystkich środków w toku śledztwa lub dochodzenia nie uda się wykryć sprawcy przestępstwa (art. 322 § 1 KPK)?",
"answers": [
"Jeżeli postępowanie nie dostarczyło podstaw do wniesienia aktu oskarżenia, a nie zachodzą warunki do wystąpienia z wnioskiem o warunkowe umorzenie, umarza się postępowanie.",
"Postępowanie ulega z mocy prawa automatycznemu i bezterminowemu zawieszeniu do momentu odnalezienia nowych dowodów wskazujących tożsamość sprawcy.",
"Prokurator kieruje do sądu akt oskarżenia przeciwko nieznanemu sprawcy w celu zabezpieczenia ewentualnego powództwa adhezyjnego na rzecz pokrzywdzonego.",
"Policja wydaje decyzję o umorzeniu postępowania operacyjnego i bez zawiadamiania stron procesu przekazuje całe akta sprawy do archiwum na okres 10 lat."
],
"correct": 0
},
{
"question": "803. Jakie prawo odwoławcze służy pokrzywdzonemu, wobec którego wydano postanowienie o umorzeniu śledztwa lub dochodzenia (art. 306 § 1 i 1a KPK)?",
"answers": [
"Pokrzywdzonemu przysługuje zażalenie na postanowienie o umorzeniu postępowania, a jeżeli po drodze zażaleniowej zostanie ono utrzymane w mocy przez sąd, może on samodzielnie wnieść subsydiarny akt oskarżenia.",
"Pokrzywdzony nie ma prawa wniesienia zażalenia na umorzenie, jeżeli zgłoszony czyn dotyczył drobnej kradzieży mienia o wartości kwotowej nieprzekraczającej 1000 złotych.",
"Pokrzywdzonemu przysługuje wyłącznie wniosek o wznowienie śledztwa, który musi złożyć osobiście do Prokuratora Regionalnego, całkowicie pomijając w tym trybie drogę sądową.",
"Pokrzywdzonemu przysługuje zażalenie na postanowienie o umorzeniu jedynie wtedy, gdy postępowanie umorzono wybiórczo z powodu znikomej społecznej szkodliwości czynu."
],
"correct": 0
},
{
"question": "804. Kiedy i na jakiej podstawie organ wydaje postanowienie o umorzeniu postępowania, gdy w toku działań śledczych stwierdzi u oskarżonego całkowitą niepoczytalność (art. 324 KPK)?",
"answers": [
"Prokurator umarza postępowanie przygotowawcze i kieruje do właściwego sądu wniosek o umorzenie postępowania oraz jednoczesne zastosowanie wobec sprawcy środków zabezpieczających.",
"Sąd z urzędu umarza śledztwo w trybie posiedzenia niejawnego na podstawie pisemnej opinii biegłych psychiatrów, omijając w tej fazie etap prokuratorski i wysłuchanie obrońcy.",
"Prokurator w takim wypadku sporządza standardowy akt oskarżenia, a o ewentualnym umorzeniu i izolacji sąd orzeka dopiero na podstawie przewodu po wysłuchaniu mów końcowych.",
"Umorzenie śledztwa na etapie przedprocesowym z powodu niepoczytalności jest prawnie niemożliwe; postępowanie takie podlega obligatoryjnemu, dożywotniemu zawieszeniu in rem."
],
"correct": 0
},
{
"question": "805. Do kogo w Rzeczypospolitej Polskiej należy konstytucyjna preogatywa stosowania aktu łaski, regulowana proceduralnie w dziale XII KPK?",
"answers": [
"Prawo łaski stosuje Prezydent Rzeczypospolitej Polskiej.",
"Prawo łaski stosuje Pierwszy Prezes Sądu Najwyższego na formalnie umotywowany wniosek Rzecznika Praw Obywatelskich.",
"Prawo łaski stosuje kolegialnie Trybunał Konstytucyjny po uprzednim zbadaniu i uwzględnieniu stawianych wyrokowi zarzutów konstytucyjnych.",
"Prawo łaski stosuje Minister Sprawiedliwości pełniący równolegle urząd Prokuratora Generalnego w drodze aktu administracyjnego."
],
"correct": 0
},
{
"question": "806. Kto oprócz samego skazanego posiada czynną legitymację procesową do wniesienia prośby o ułaskawienie (art. 560 § 1 KPK)?",
"answers": [
"Prośbę o ułaskawienie może wnieść osoba uprawniona do składania na korzyść skazanego środków odwoławczych, krewni w linii prostej, przysposabiający lub przysposobiony, rodzeństwo, małżonek i osoba pozostająca we wspólnym pożyciu.",
"Prośbę o ułaskawienie obok skazanego może wnieść wyłącznie jego profesjonalny obrońca ustanowiony z wyboru albo w specyficznych sytuacjach wyznaczony z urzędu.",
"Prośbę o ułaskawienie może złożyć każda osoba, jednak wyłącznie pod warunkiem, że skazany odbył już za dany czyn minimum połowę orzeczonej kary pozbawienia wolności.",
"Prośbę o ułaskawienie wnosi tylko i wyłącznie dyrektor zakładu karnego, w którym skazany odbywa karę, po stwierdzeniu jego nienagannego zachowania w izolacji."
],
"correct": 0
},
{
"question": "807. Jakiego rodzaju orzeczeń może dotyczyć wniosek o zastosowanie prawa łaski według powszechnej wykładni procedury karnej?",
"answers": [
"Prawo łaski może być stosowane wyłącznie w stosunku do osób prawomocnie skazanych, znosząc lub łagodząc karnoprawne skutki prawomocnego wyroku sądu.",
"Prawo łaski może być zastosowane wobec osoby podejrzanej na samym początku postępowania przygotowawczego, co skutkuje obligatoryjnym i natychmiastowe umorzenie śledztwa.",
"Prawo łaski można zastosować w odniesieniu do osób nieprawomocnie skazanych z winy umyślnej, jeżeli wzniosły one w terminie zawitym apelację do sądu drugiej instancji.",
"Prawo łaski dotyczy w polskim prawie z definicji wyłącznie wyroków Trybunału Stanu i nie ma żadnego zastosowania w klasycznych sprawach z zakresu prawa karnego powszechnego."
],
"correct": 0
},
{
"question": "808. Jaki organ sądowy jest właściwy do merytorycznego rozpoznania wniesionej prośby o ułaskawienie w pierwszej kolejności (art. 561 § 1 KPK)?",
"answers": [
"Prośbę o ułaskawienie przedstawia się w pierwszej kolejności sądowi, który wydał wyrok skazujący w pierwszej instancji.",
"Prośbę o ułaskawienie składa się w sposób bezpośredni do Kancelarii Prezydenta RP z pominięciem jakiejkolwiek drogi przez sądy orzekające w sprawie.",
"Prośbę o ułaskawienie rozpoznaje Sąd Najwyższy na posiedzeniu niejawnym, wydając w tej sprawie wiążącą prokuraturę opinię o celowości ułaskawienia.",
"Prośbę o ułaskawienie rozpoznaje wydział penitencjarny właściwy dla miejsca odbywania kary przez skazanego, opiniując ją pozytywnie na podstawie wniesionych akt."
],
"correct": 0
},
{
"question": "809. Co dzieje się z wniesioną prośbą o ułaskawienie, jeżeli sąd pierwszej instancji, rozpoznający ją jako jedyny organ, wyda opinię negatywną (art. 564 § 1 KPK)?",
"answers": [
"Jeżeli prośbę rozpoznawał tylko sąd pierwszej instancji i wydał o niej opinię negatywną, prośbę pozostawia się bez dalszego biegu (nie przekazuje się jej dalej).",
"Sąd pierwszej instancji przesyła taką prośbę wraz z negatywną opinią obligatoryjnie do rąk Prokuratora Generalnego celem podjęcia przez niego ostatecznej decyzji.",
"Skazany ma niezbywalne prawo złożyć zażalenie na postanowienie sądu wydającego negatywną opinię bezpośrednio do Sądu Najwyższego w terminie do 7 dni.",
"Prośba o ułaskawienie wraz z załączoną opinią negatywną przekazywana jest w każdym wypadku do wiadomości Prezydenta RP, który samodzielnie może opinię sądu odrzucić."
],
"correct": 0
},
{
"question": "810. Kiedy organ może wstrzymać wykonanie kary pozbawienia wolności lub zarządzić przerwę w jej wykonaniu w związku z trwającym postępowaniem o ułaskawienie (art. 568 KPK)?",
"answers": [
"Sąd wydający opinię w tej sprawie, a także Prokurator Generalny mogą wstrzymać wykonanie kary lub zarządzić przerwę w jej wykonaniu do czasu ukończenia postępowania o ułaskawienie, jeżeli uznają to za celowe ze względu na szczególnie ważne powody.",
"Wstrzymanie wykonania ciążącej na skazanym kary następuje automatycznie z mocy prawa z chwilą formalnego zarejestrowania poprawnie wniesionej prośby o ułaskawienie.",
"Sąd powszechny nie ma prawa wstrzymać wykonania kary w trybie ułaskawieniowym; wyłączną kompetencję w tym wąskim zakresie posiada Prezydent RP w drodze zarządzenia.",
"Przerwa w karze może być zarządzona tylko i wyłącznie w odniesieniu do skazanych kobiet ciężarnych i młodocianych, którzy oczekują na decyzję głowy państwa w areszcie."
],
"correct": 0
},
{
"question": "811. Jakie wymogi stawia polskie prawo proceduralne w przypadku chęci złożenia ponownej prośby o ułaskawienie po uzyskaniu wcześniej decyzji odmownej (art. 566 KPK)?",
"answers": [
"Ponowna prośba o ułaskawienie, wniesiona przed upływem roku od załatwienia poprzedniej prośby odmownie, może być przez sąd pozostawiona bez rozpoznania.",
"Wydana odmowa ułaskawienia jest prawomocna i ostateczna, a skazany nie ma już nigdy prawnej możliwości złożenia ponownej prośby w tej samej sygnaturze sprawy.",
"Ponowną prośbę o łaskę można wnieść bez żadnych ograniczeń czasowych, jednakże wymaga to od strony wniesienia nowej zryczałtowanej opłaty sądowej w podwójnej wysokości.",
"Ponowną prośbę można złożyć z zachowaniem rygoru proceduralnego wyłącznie w przypadku demokratycznego objęcia urzędu przez nowo wybranego Prezydenta Rzeczypospolitej Polskiej."
],
"correct": 0
},
{
"question": "812. Jak Kodeks karny definiuje usiłowanie popełnienia przestępstwa (art. 13 § 1 KK)?",
"answers": [
"Odpowiada za usiłowanie, kto w zamiarze popełnienia czynu zabronionego swoim zachowaniem bezpośrednio zmierza do jego dokonania, które jednak nie następuje.",
"Odpowiada za usiłowanie, kto w zamiarze popełnienia czynu zabronionego planuje jego realizację i podejmuje pierwsze czynności przygotowawcze, lecz do dokonania nie dochodzi.",
"Odpowiada za usiłowanie, kto przewidując możliwość popełnienia czynu zabronionego, swoim zachowaniem tworzy ogólne zagrożenie dla dobra chronionego prawem.",
"Odpowiada za usiłowanie, kto swoim zachowaniem stwarza bezpośrednie niebezpieczeństwo dla dobra prawnego, bez względu na to, czy obejmował to swoim zamiarem."
],
"correct": 0
},
{
"question": "813. Na czym polega tzw. usiłowanie nieudolne w polskim prawie karnym (art. 13 § 2 KK)?",
"answers": [
"Zachodzi wtedy, gdy sprawca nie uświadamia sobie, że dokonanie jest niemożliwe ze względu na brak przedmiotu nadającego się do popełnienia na nim czynu zabronionego lub ze względu na użycie środka nie nadającego się do popełnienia czynu zabronionego.",
"Zachodzi wtedy, gdy sprawca uświadamia sobie, że dokonanie jest niemożliwe ze względu na użycie niewłaściwego środka, ale mimo to w akcie frustracji kontynuuje swoje przestępcze działanie.",
"Zachodzi wtedy, gdy sprawca dobrowolnie odstępuje od dokonania czynu zabronionego, uświadamiając sobie, że użyty przez niego środek okazał się obiektywnie nieskuteczny lub zbyt słaby.",
"Zachodzi wtedy, gdy sprawca nie uświadamia sobie, że dokonanie czynu zabronionego jest niemożliwe ze względu na podjęcie działania wobec osoby, która wcześniej wyraziła na to ważną w świetle prawa zgodę."
],
"correct": 0
},
{
"question": "814. Jaka jest ogólna zasada dotycząca karalności formy stadialnej przygotowania (art. 16 § 2 KK)?",
"answers": [
"Przygotowanie jest karalne tylko wtedy, gdy ustawa tak stanowi.",
"Przygotowanie jest karalne w przypadku każdego czynu sklasyfikowanego jako zbrodnia, a w przypadku występków – tylko gdy ustawa tak stanowi.",
"Przygotowanie jest zawsze w pełni karalne, jednakże sąd wymierza za nie karę w wysokości nie przekraczającej połowy górnej granicy ustawowego zagrożenia.",
"Przygotowanie w polskim prawie karnym nigdy nie podlega karze, ze względu na to, że sprawca nie zmierza jeszcze bezpośrednio do naruszenia dobra prawnego."
],
"correct": 0
},
{
"question": "815. Jak Kodeks karny ujmuje definicję współsprawstwa (art. 18 § 1 KK)?",
"answers": [
"Odpowiada za sprawstwo ten, kto wykonuje czyn zabroniony wspólnie i w porozumieniu z inną osobą, przy czym każda z nich obejmuje swoim zamiarem realizację całości znamion tego czynu.",
"Odpowiada za sprawstwo w formie współsprawstwa ten, kto wspólnie z co najmniej dwiema innymi osobami wykonuje czyn zabroniony, z wyraźnym podziałem ról na sprawcę głównego i pomocników.",
"Odpowiada za współsprawstwo ten, kto wykonuje czyn zabroniony wspólnie z inną osobą, jednakże bez konieczności zawierania uprzedniego porozumienia, decydując się na współdziałanie w sposób dorozumiany w trakcie czynu.",
"Odpowiada za współsprawstwo ten, kto wykonuje polecenia innej osoby kierującej czynem zabronionym, o ile uświadamia sobie bezprawność własnego zachowania i akceptuje jego skutki."
],
"correct": 0
},
{
"question": "816. Czym w polskim prawie karnym charakteryzuje się sprawstwo kierownicze (art. 18 § 1 KK)?",
"answers": [
"Odpowiada za sprawstwo kierownicze ten, kto kieruje wykonaniem czynu zabronionego przez inną osobę.",
"Odpowiada za sprawstwo kierownicze ten, kto wykorzystując uzależnienie innej osoby od siebie, poleca jej wykonanie czynu zabronionego.",
"Odpowiada za sprawstwo kierownicze ten, kto nakłania inną osobę do popełnienia czynu zabronionego w zamiarze, aby go dokonała i dostarcza jej plan działania.",
"Odpowiada za sprawstwo kierownicze wyłącznie ten założyciel zorganizowanej grupy przestępczej, który czerpie z jej działalności bezpośrednie korzyści majątkowe."
],
"correct": 0
},
{
"question": "817. Czym charakteryzuje się sprawstwo polecające (art. 18 § 1 KK)?",
"answers": [
"Odpowiada za sprawstwo polecające ten, kto wykorzystując uzależnienie innej osoby od siebie, poleca jej wykonanie czynu zabronionego.",
"Odpowiada za sprawstwo polecające ten, kto kieruje wykonaniem czynu zabronionego przez inną osobę, wydając jej wiążące instrukcje na bieżąco w trakcie realizacji czynu.",
"Odpowiada za sprawstwo polecające ten, kto nakłania inna osobę do popełnienia czynu zabronionego w drodze obietnicy udzielenia jej korzyści osobistej lub majątkowej po fakcie.",
"Odpowiada za sprawstwo polecające ten pracodawca lub przełożony służbowy, który wymaga od podwładnego zaniechania działań wynikających z jego obowiązków zawodowych."
],
"correct": 0
},
{
"question": "818. Na czym polega zasada indywidualizacji winy przy formach zjawiskowych współdziałania (art. 20 KK)?",
"answers": [
"Każdy ze współdziałających w popełnieniu czynu zabronionego odpowiada w granicach swojej umyślności lub nieumyślności niezależnie od odpowiedzialności pozostałych współdziałających.",
"Każdy ze współdziałających odpowiada w granicach winy sprawcy głównego (wykonawcy), o ile wiedział o jego zamiarach i godził się na finalny skutek tych działań.",
"Każdy ze współdziałających odpowiada solidarnie za całość popełnionego czynu, a kara jest wymierzana jednakowo dla wszystkich uczestników, niezależnie od objętego przez nich zamiaru.",
"Współdziałający w formach takich jak podżeganie czy pomocnictwo odpowiada karnie wyłącznie wtedy, gdy sprawca główny zostanie prawomocnie skazany co najmniej za usiłowanie."
],
"correct": 0
},
{
"question": "819. Czym w doktrynie prawa karnego jest tzw. eksces współsprawcy?",
"answers": [
"Sytuacja, w której jeden ze współsprawców wykracza swoim zachowaniem poza ramy zawartego wcześniej porozumienia; za to przekroczenie odpowiada on sam, a pozostali współsprawcy nie ponoszą za nie odpowiedzialności.",
"Sytuacja, w której jeden ze współsprawców dobrowolnie odstępuje od dokonania czynu i zawiadamia organy ścigania, co automatycznie wyłącza odpowiedzialność karną wszystkich współdziałających.",
"Sytuacja, w której współsprawca udziela sprawcy głównemu fizycznej lub psychicznej pomocy już po popełnieniu przestępstwa, co stanowi odrębny czyn zabroniony zwany poplecznictwem.",
"Sytuacja, w której wszyscy współsprawcy zgodnie decydują o poszerzeniu zakresu swojego działania na inne dobra prawne w trakcie realizacji pierwotnego zamiaru."
],
"correct": 0
},
{
"question": "820. Jakie są dwa podstawowe rodzaje przekroczenia granic obrony koniecznej (tzw. eksces obrony koniecznej z art. 25 § 2 KK)?",
"answers": [
"Eksces intensywny, polegający na zastosowaniu sposobu obrony niewspółmiernego do niebezpieczeństwa zamachu, oraz eksces ekstensywny, polegający na obronie przedwczesnej bądź spóźnionej (kiedy zamach nie jest jeszcze lub już nie jest bezpośredni).",
"Eksces materialny, zachodzący w przypadku użycia broni palnej bez ostrzeżenia, oraz eksces niematerialny, gdy broniący się dopuszcza się znieważenia napastnika już po odparciu ataku.",
"Eksces obiektywny, występujący zawsze wtedy, gdy broniący się spowoduje skutek śmiertelny u napastnika, oraz eksces subiektywny, gdy broniący się celowo sprowokował zamach.",
"W polskim prawie eksces dzieli się wyłącznie ze względu na rodzaj dobra: eksces przeciwko mieniu oraz eksces przeciwko zdrowiu ludzkiemu, regulowane odrębnymi przepisami części szczególnej KK."
],
"correct": 0
},
{
"question": "821. Jak prawo karne traktuje osobę, która przekracza granice obrony koniecznej z powodu strachu lub wzburzenia (art. 25 § 3 KK)?",
"answers": [
"Nie podlega karze, kto przekracza granice obrony koniecznej pod wpływem strachu lub wzburzenia usprawiedliwionych okolicznościami zamachu.",
"Sąd obligatoryjnie nadzwyczajnie łagodzi karę wobec tego, kto przekracza granice obrony koniecznej pod wpływem strachu lub wzburzenia usprawiedliwionych okolicznościami zamachu.",
"Nie popełnia przestępstwa, kto przekracza granice obrony koniecznej z powodu silnego wzburzenia wywołanego rażąco niewłaściwym zachowaniem się pokrzywdzonego w stosunku do osób mu najbliższych.",
"Sąd może warunkowo umorzyć postępowanie karne wobec osoby, która wykaże przed biegłym psychiatrą, że strach ograniczył w znacznym stopniu jej poczytalność w chwili czynu."
],
"correct": 0
},
{
"question": "822. Jaki jest warunek zaistnienia stanu wyższej konieczności wyłączającego bezprawność (tzw. kontratyp z art. 26 § 1 KK)?",
"answers": [
"Zachodzi wtedy, gdy niebezpieczeństwa nie można inaczej uniknąć, a dobro poświęcone w celu uchylenia bezpośredniego niebezpieczeństwa przedstawia wartość niższą od dobra ratowanego.",
"Zachodzi wtedy, gdy niebezpieczeństwa nie można inaczej uniknąć, a dobro poświęcone w celu uchylenia bezpośredniego niebezpieczeństwa przedstawia wartość równą lub niższą od dobra ratowanego.",
"Zachodzi zawsze wtedy, gdy sprawca ratuje ludzkie życie lub zdrowie, niezależnie od wartości i rodzaju dóbr, które w ramach tego działania z premedytacją poświęca.",
"Zachodzi wtedy, gdy sprawca w celu ratowania własnego mienia poświęca mienie Skarbu Państwa lub samorządu terytorialnego, przy zastrzeżeniu natychmiastowego naprawienia szkody."
],
"correct": 0
},
{
"question": "823. Czym charakteryzuje się stan wyższej konieczności wyłączający winę (art. 26 § 2 KK)?",
"answers": [
"Nie popełnia przestępstwa ten, kto ratuje dobro chronione prawem poświęcając dobro innej osoby, jeżeli niebezpieczeństwa nie można inaczej uniknąć, a dobro poświęcone nie przedstawia wartości oczywiście wyższej od dobra ratowanego.",
"Nie popełnia przestępstwa ten, kto ratuje dobro chronione prawem poświęcając dobro innej osoby, jeżeli dobro poświęcone przedstawia wartość znacząco wyższą od dobra ratowanego, ale sprawca działał w uzasadnionej panice.",
"Nie podlega karze ten, kto ratując dobro własne z nienawiści lub złośliwości poświęca dobro innej osoby, o ile wartość zniszczeń nie przekracza połowy wartości dobra ocalonego.",
"Sąd obligatoryjnie umarza postępowanie wobec tego, kto ratuje mienie publiczne poświęcając mienie prywatne o wartości dokładnie takiej samej jak mienie ratowane, bez względu na formę zawinienia."
],
"correct": 0
},
{
"question": "824. Jak zdefiniowana jest w Kodeksie karnym niepoczytalność będąca okolicznością wyłączającą winę (art. 31 § 1 KK)?",
"answers": [
"Nie popełnia przestępstwa, kto, z powodu choroby psychicznej, upośledzenia umysłowego lub innego zakłócenia czynności psychicznych, nie mógł w czasie czynu rozpoznać jego znaczenia lub pokierować swoim postępowaniem.",
"Nie podlega karze ten, kto z powodu postępującej choroby psychicznej zdiagnozowanej po popełnieniu czynu zabronionego utracił zdolność udziału w toczącym się postępowaniu karnym.",
"Nie popełnia przestępstwa umyślnego, lecz odpowiada w ramach czynu nieumyślnego ten, kto w wyniku upośledzenia umysłowego błędnie ocenił granice swojego działania i naruszył cudze dobro prawne.",
"Sąd nadzwyczajnie łagodzi karę wobec każdego sprawcy, który wykaże przed sądem zaświadczeniem lekarskim jakiekolwiek zakłócenie czynności psychicznych w dniu popełnienia przestępstwa."
],
"correct": 0
},
{
"question": "825. Jak polskie prawo karne ocenia tzw. zawinioną niepoczytalność (art. 31 § 3 KK)?",
"answers": [
"Przepisów o wyłączeniu lub ograniczeniu poczytalności nie stosuje się, gdy sprawca wprawił się w stan nietrzeźwości lub odurzenia powodujący wyłączenie lub ograniczenie poczytalności, które przewidywał albo mógł przewidzieć.",
"Przepisy o wyłączeniu poczytalności stosuje się niezależnie od faktu upojenia alkoholowego, gdyż na gruncie prawa karnego ocenia się wyłącznie obiektywny brak kontroli nad zachowaniem w danym momencie.",
"Jeżeli sprawca samowolnie wprawił się w stan nietrzeźwości, wyłączając swoją poczytalność, odpowiada wyłącznie za specjalny czyn zabroniony określany mianem \"nadużycia substancji odurzających\".",
"Przepisów o niepoczytalności nie stosuje się do osoby odurzonej wyłącznie w sytuacji, w której stan ten doprowadził ją do popełnienia przestępstwa skierowanego w sposób umyślny przeciwko życiu innej osoby."
],
"correct": 0
},
  {
    "question": "826. Jaki skutek wywołuje błąd co do okoliczności stanowiącej znamię czynu zabronionego (błąd co do faktu z art. 28 § 1 KK)?",
    "answers": [
      "Nie popełnia przestępstwa umyślnego, kto pozostaje w błędzie co do okoliczności stanowiącej znamię czynu zabronionego.",
      "Nie podlega karze w żadnym wymiarze i w odniesieniu do żadnej formy winy ten, kto pozostaje w błędzie co do okoliczności stanowiącej znamię czynu zabronionego.",
      "Nie popełnia przestępstwa w ogóle, ani umyślnego, ani nieumyślnego, kto nie zdaje sobie sprawy z faktu, że jego działanie jest zakazane przez ustawę pod groźbą kary.",
      "Nie popełnia przestępstwa umyślnego ten, kto błędnie zakłada lub nie jest świadomy, że konkretna kara grożąca za dany czyn przewiduje bezwzględne pozbawienie wolności."
    ],
    "correct": 0
  },
  {
    "question": "827. Czym skutkuje działanie w tzw. błędzie urojonym, czyli błędzie co do okoliczności wyłączającej bezprawność albo winę (np. sprawca myśli, że jest atakowany, a nie jest – art. 29 KK)?",
    "answers": [
      "Nie popełnia przestępstwa, kto dopuszcza się czynu zabronionego w usprawiedliwionym błędzie co do okoliczności wyłączającej bezprawność albo winę; jeżeli błąd jest nieusprawiedliwiony, sąd może zastosować nadzwyczajne złagodzenie kary.",
      "Nie popełnia przestępstwa, kto dopuszcza się czynu w jakimkolwiek, nawet najbardziej absurdalnym błędzie co do okoliczności wyłączającej bezprawność; usprawiedliwienie błędu ma znaczenie jedynie dla wymiaru ewentualnego powództwa cywilnego.",
      "Kto dopuszcza się czynu w usprawiedliwionym błędzie co do obrony koniecznej (urojona obrona konieczna), obligatoryjnie odpowiada jak za przestępstwo popełnione nieumyślnie.",
      "Błąd co do okoliczności wyłączającej bezprawność nigdy nie zwalnia w pełni od odpowiedzialności karnej za dokonane zniszczenia, a stanowi jedynie obligatoryjną przesłankę dla sądu do orzeczenia kary o charakterze wolnościowym."
    ],
    "correct": 0
  },
  {
    "question": "828. Co stanowi o istocie kontratypu z art. 27 KK – czyli działania w ramach dozwolonego ryzyka nowatorskiego (eksperymentu)?",
    "answers": [
      "Nie popełnia przestępstwa, kto działa w celu przeprowadzenia eksperymentu poznawczego, medycznego, technicznego lub ekonomicznego, jeżeli spodziewana korzyść ma istotne znaczenie, a oczekiwanie jej osiągnięcia, celowość oraz sposób przeprowadzenia są uzasadnione w świetle aktualnej wiedzy.",
      "Nie popełnia przestępstwa, kto w ramach wykonywanego zawodu lekarskiego stosuje nowatorskie metody leczenia bez zgody nieprzytomnego pacjenta, jeżeli jedynym motywem działania było chęć naukowego zweryfikowania nowej teorii badawczej.",
      "Kontratyp eksperymentu dotyczy wyłącznie państwowych jednostek badawczych prowadzonych w dziedzinie medycyny ratunkowej i onkologii, a ryzyko gospodarcze podlega zawsze ocenie prawnokarnej jako działanie na szkodę podmiotu.",
      "Nie podlega karze sprawca jakiegokolwiek zniszczenia mienia pod warunkiem, że dokonał go w celu wykonania testów wytrzymałościowych zleconych przez niezależny instytut certyfikujący, z zastrzeżeniem opłacenia szkody."
    ],
    "correct": 0
  },
  {
    "question": "829. Na czym polega instytucja czynnego żalu przy podżeganiu i pomocnictwie, jeżeli bezpośredni sprawca (wykonawca) w ogóle nie usiłował dokonać czynu zabronionego (art. 22 § 1 KK)?",
    "answers": [
      "Jeżeli czynu zabronionego nie usiłowano dokonać, sąd może zastosować nadzwyczajne złagodzenie kary, a nawet odstąpić od jej wymierzenia wobec podżegacza lub pomocnika.",
      "Jeżeli bezpośredni wykonawca nie usiłował dokonać czynu zabronionego, podżegacz i pomocnik z mocy prawa w ogóle nie podlegają jakiejkolwiek karze ze względu na bezwzględną zasadę akcesoryjności odpowiedzialności karnej.",
      "Jeżeli bezpośredni wykonawca samodzielnie zrezygnował z realizacji planu, to podżegacz i pomocnik automatycznie, z mocy samej ustawy, korzystają z klauzuli bezkarności bez konieczności oczekiwania na decyzję sądu.",
      "Podżegacz i pomocnik zawsze ponoszą odpowiedzialność karną w najsurowszym wymiarze, gdyż już samym wpływem na psychikę i proces decyzyjny wykonawcy dopuścili się samodzielnego, w pełni dokonanego przestępstwa."
    ],
    "correct": 0
  },
  {
    "question": "830. Jak regulowana jest bezkarność w przypadku skutecznego czynnego żalu po wejściu w fazę usiłowania (art. 15 § 1 KK)?",
    "answers": [
      "Nie podlega karze za usiłowanie, kto dobrowolnie odstąpił od dokonania lub zapobiegł skutkowi stanowiącemu znamię czynu zabronionego.",
      "Nie podlega karze za usiłowanie, kto w jakikolwiek sposób, nawet przymuszony krzykiem naocznych świadków lub dźwiękiem policyjnych syren, zaniechał dalszych czynności zaraz przed osiągnięciem skutku.",
      "Sąd obligatoryjnie nadzwyczajnie łagodzi karę wobec każdego sprawcy usiłowania, który zaraz po spłoszeniu go z miejsca zdarzenia zgłosi się na komisariat i ujawni wszystkie szczegóły czynu.",
      "Nie podlega karze za usiłowanie uwieńczone szkodą w mieniu wyłącznie ten oskarżony, kto w ramach dobrowolnego porozumienia pokryje przed rozprawą wszelkie straty materialne pokrzywdzonego."
    ],
    "correct": 0
  },
  {
    "question": "831. Jaka jest dogmatyczna różnica pomiędzy kontratypem (np. obroną konieczną) a znikomą społeczną szkodliwością czynu w kontekście ich charakteru prawnego?",
    "answers": [
      "Czyn popełniony w warunkach kontratypu nie jest czynem bezprawnym i uchyla bezprawność u samej podstawy, podczas gdy czyn o znikomej społecznej szkodliwości jest czynem bezprawnym, który po prostu, z mocy art. 1 § 2 KK, nie stanowi przestępstwa.",
      "Czyn popełniony w warunkach kontratypu zawsze cechuje się znikomą szkodliwością dla społeczeństwa, więc są to w doktrynie pojęcia równoznaczne, prowadzące wprost do odmowy wszczęcia postępowania przygotowawczego.",
      "Prawo karne nie różnicuje obu tych instytucji; w obydwu przypadkach dochodzi do obligatoryjnego wydania wyroku skazującego, a sąd poprzestaje jedynie na orzeczeniu środka karnego lub kompensacyjnego wobec pokrzywdzonego.",
      "Czyn popełniony w obronie koniecznej jest pełnoprawnym przestępstwem, za które sąd może nie wymierzyć kary, natomiast czyn o znikomej szkodliwości w ogóle nie istnieje w słowniku polskiego systemu wymiaru sprawiedliwości."
    ],
    "correct": 0
  },
  {
    "question": "832. W nauce prawa karnego znamiona czynu zabronionego dzieli się na cztery główne grupy. Który z poniższych zbiorów prawidłowo wskazuje elementy tzw. strony przedmiotowej przestępstwa?",
    "answers": [
      "Zachowanie się sprawcy (działanie lub zaniechanie), skutek przestępny, związek przyczynowy między zachowaniem a skutkiem oraz czas, miejsce, sytuacja i sposób popełnienia czynu.",
      "Zachowanie się sprawcy, wina (umyślna lub nieumyślna), motywacja, cel działania oraz postać zamiaru.",
      "Dobro chronione prawem, przedmiot wykonawczy, właściwości fizyczne sprawcy oraz narzędzie użyte do popełnienia przestępstwa.",
      "Zachowanie się sprawcy, poczytalność w chwili czynu, warunki osobiste sprawcy oraz stopień społecznej szkodliwości."
    ],
    "correct": 0
  },
  {
    "question": "833. Jaka jest kluczowa różnica dogmatyczna między przestępstwem formalnym (bezskutkowym) a przestępstwem materialnym (skutkowym)?",
    "answers": [
      "Do dokonania przestępstwa materialnego konieczne jest nastąpienie określonego w ustawie skutku wynikającego z zachowania sprawcy, natomiast do dokonania przestępstwa formalnego wystarczy samo podjęcie przez sprawcę zachowania zabronionego.",
      "Przestępstwo materialne charakteryzuje się wyrządzeniem szkody w mieniu o określonej wartości kwotowej, podczas gdy przestępstwo formalne to naruszenie dóbr niematerialnych, takich jak cześć czy dobre imię.",
      "Przestępstwo materialne można popełnić wyłącznie z winy umyślnej w zamiarze bezpośrednim, a przestępstwo formalne zarówno umyślnie, jak i nieumyślnie.",
      "Przestępstwa materialne podlegają ściganiu wyłącznie z urzędu jako czyny o znacznej szkodliwości, podczas gdy przestępstwa formalne zawsze ścigane są z oskarżenia prywatnego."
    ],
    "correct": 0
  },
  {
    "question": "834. Na czym polega w prawie karnym podział na przestępstwa powszechne (ogólnosprawcze) i przestępstwa indywidualne (właściwe)?",
    "answers": [
      "Przestępstwo powszechne może popełnić każdy człowiek zdatny do ponoszenia odpowiedzialności karnej, a przestępstwo indywidualne właściwe może popełnić tylko osoba posiadająca szczególną, wymaganą przez ustawę cechę (np. funkcjonariusz publiczny, matka).",
      "Przestępstwo powszechne jest ścigane z oskarżenia publicznego przez prokuratora, a przestępstwo indywidualne właściwe ścigane jest wyłącznie na indywidualny wniosek konkretnego pokrzywdzonego.",
      "Przestępstwo powszechne skierowane jest przeciwko dobrom ogólnospołecznym (np. bezpieczeństwo państwa), a przestępstwo indywidualne właściwe uderza w dobra konkretnej, imiennie wskazanej osoby fizycznej.",
      "Przestępstwo powszechne dotyczy pełnoletnich sprawców, podczas gdy przestępstwo indywidualne właściwe reguluje czyny zabronione popełnione wyłącznie przez nieletnich oraz sprawców młodocianych."
    ],
    "correct": 0
  },
  {
    "question": "835. Jaki jest ustawowy wymiar kary ograniczenia wolności, określony w art. 34 § 1 Kodeksu karnego (jeżeli ustawa nie stanowi inaczej)?",
    "answers": [
      "Kara ograniczenia wolności trwa najkrócej miesiąc, najdłużej 2 lata; wymierza się ją w miesiącach i latach.",
      "Kara ograniczenia wolności trwa najkrócej 3 miesiące, najdłużej 2 lata; wymierza się ją w miesiącach i latach.",
      "Kara ograniczenia wolności trwa najkrócej miesiąc, najdłużej 12 miesięcy; wymierza się ją wyłącznie w miesiącach pełnych.",
      "Kara ograniczenia wolności trwa najkrócej 6 miesięcy, najdłużej 3 lata; wymierza się ją w miesiącach i latach."
    ],
    "correct": 0
  },
  {
    "question": "836. Zgodnie z art. 34 § 1a Kodeksu karnego, kara ograniczenia wolności może polegać na potrąceniu części wynagrodzenia za pracę. W jakich granicach sąd orzeka to potrącenie?",
    "answers": [
      "Potrącenie wynosi od 10% do 25% wynagrodzenia za pracę w stosunku miesięcznym na cel społeczny wskazany przez sąd.",
      "Potrącenie wynosi od 15% do 30% wynagrodzenia za pracę w stosunku miesięcznym na cel społeczny wskazany przez sąd.",
      "Potrącenie wynosi od 10% do 20% wynagrodzenia za pracę w stosunku miesięcznym na Fundusz Pomocy Pokrzywdzonym oraz Pomocy Postpenitencjarnej.",
      "Potrącenie wynosi maksymalnie do 25% wynagrodzenia, jednak nie mniej niż 5%, orzekane jednorazowo lub w stosunku miesięcznym."
    ],
    "correct": 0
  },
  {
    "question": "837. Jeżeli kara ograniczenia wolności polega na obowiązku wykonywania nieodpłatnej, kontrolowanej pracy na cele społeczne, to w jakim wymiarze godzinowym w stosunku miesięcznym jest ona orzekana?",
    "answers": [
      "W wymiarze od 20 do 40 godzin w stosunku miesięcznym.",
      "W wymiarze od 20 do 50 godzin w stosunku miesięcznym.",
      "W wymiarze od 10 do 40 godzin w stosunku miesięcznym.",
      "W wymiarze od 30 do 60 godzin w stosunku miesięcznym."
    ],
    "correct": 0
  },
  {
    "question": "838. Czym w istocie dogmatycznej różni się warunkowe umorzenie postępowania karnego (art. 66 KK) od warunkowego zawieszenia wykonania kary (art. 69 KK)?",
    "answers": [
      "Przy warunkowym umorzeniu postępowania sąd stwierdza winę, ale odstępuje od skazania i wymierzenia kary, natomiast przy zawieszeniu wykonania kary sąd wydaje wyrok skazujący i wymierza karę, powstrzymując się warunkowo od jej wykonania.",
      "Warunkowe umorzenie postępowania stosuje się wyłącznie wobec przestępstw nieumyślnych, a zawieszenie wykonania kary stosuje się do wszystkich przestępstw popełnionych z winy umyślnej.",
      "Przy warunkowym umorzeniu postępowania sprawca nie ponosi żadnych kosztów sądowych, a przy warunkowym zawieszeniu kary koszty te egzekwowane są zawsze w trybie bezwzględnym.",
      "Warunkowe umorzenie postępowania całkowicie zaciera fakt popełnienia czynu zabronionego od samego początku (ex tunc), czyniąc go niebyłym, natomiast przy zawieszeniu kary przypisanie winy nie ulega zatarciu."
    ],
    "correct": 0
  },
  {
    "question": "839. Jakie jest ustawowe ograniczenie wagi czynu, warunkujące możliwość zastosowania warunkowego umorzenia postępowania karnego (art. 66 § 2 KK)?",
    "answers": [
      "Warunkowego umorzenia nie stosuje się do sprawcy przestępstwa zagrożonego karą przekraczającą 5 lat pozbawienia wolności.",
      "Warunkowego umorzenia nie stosuje się do sprawcy przestępstwa zagrożonego karą przekraczającą 3 lata pozbawienia wolności.",
      "Warunkowego umorzenia nie stosuje się do sprawcy przestępstwa zagrożonego karą przekraczającą 8 lat pozbawienia wolności.",
      "Warunkowe umorzenie stosuje się wyłącznie wobec występków zagrożonych karą grzywny lub ograniczenia wolności, bez możliwości zastosowania wobec kary więzienia."
    ],
    "correct": 0
  },
  {
    "question": "840. W jakich granicach czasowych sąd wyznacza okres próby w przypadku orzeczenia warunkowego umorzenia postępowania karnego (art. 67 § 1 KK)?",
    "answers": [
      "Okres próby wynosi od 1 roku do 3 lat i biegnie od uprawomocnienia się orzeczenia.",
      "Okres próby wynosi od 2 do 5 lat i biegnie od uprawomocnienia się orzeczenia.",
      "Okres próby wynosi od 6 miesięcy do 2 lat i biegnie od dnia ogłoszenia wyroku w pierwszej instancji.",
      "Okres próby jest sztywny i wynosi zawsze 2 lata kalendarzowe od uprawomocnienia się wyroku."
    ],
    "correct": 0
  },
  {
    "question": "841. Zgodnie z art. 69 § 1 Kodeksu karnego, wykonanie jakiej kary pozbawienia wolności sąd może warunkowo zawiesić?",
    "answers": [
      "Kary pozbawienia wolności orzeczonej w wymiarze nieprzekraczającym 1 roku, jeżeli sprawca w czasie popełnienia przestępstwa nie był skazany na karę pozbawienia wolności i jest to wystarczające dla osiągnięcia wobec niego celów kary.",
      "Kary pozbawienia wolności orzeczonej w wymiarze nieprzekraczającym 2 lat, o ile sprawca uregulował wszystkie roszczenia pokrzywdzonego przed zamknięciem przewodu sądowego.",
      "Kary pozbawienia wolności orzeczonej w wymiarze nieprzekraczającym 3 lat, jeżeli dotyczy to przestępstw popełnionych z winy nieumyślnej.",
      "Kary pozbawienia wolności orzeczonej w wymiarze do 1 roku i 6 miesięcy, jeżeli sprawca nie był uprzednio karany za jakiekolwiek przestępstwo umyślne."
    ],
    "correct": 0
  },
  {
    "question": "842. Jaki jest podstawowy okres próby przy orzekaniu warunkowego zawieszenia wykonania kary pozbawienia wolności (art. 70 § 1 KK)?",
    "answers": [
      "Od 1 roku do 3 lat.",
      "Od 2 do 5 lat.",
      "Od 1 roku do 5 lat.",
      "Od 6 miesięcy do 3 lat."
    ],
    "correct": 0
  },
  {
    "question": "843. Jak ustalony jest okres próby dla sprawcy młodocianego lub sprawcy popełniającego przestępstwo z użyciem przemocy na szkodę osoby wspólnie zamieszkującej przy zawieszeniu wykonania kary (art. 70 § 2 KK)?",
    "answers": [
      "Od 2 do 5 lat.",
      "Od 3 do 5 lat.",
      "Od 1 roku do 4 lat.",
      "Wymiar pozostaje bez zmian (1-3 lata), lecz sąd nakłada obligatoryjny zakaz zbliżania się."
    ],
    "correct": 0
  },
  {
    "question": "844. Kiedy oddanie skazanego pod dozór kuratora sądowego w okresie próby warunkowego zawieszenia kary jest dla sądu obligatoryjne (obowiązkowe)?",
    "answers": [
      "Wobec młodocianego sprawcy przestępstwa umyślnego, sprawcy multirecydywy (art. 64 § 2 KK) oraz sprawcy, który popełnił przestępstwo z użyciem przemocy na szkodę osoby wspólnie zamieszkującej.",
      "Wobec każdego sprawcy występku umyślnego skierowanego przeciwko życiu lub zdrowiu, niezależnie od jego wieku.",
      "Wobec każdego sprawcy, który w chwili popełnienia czynu znajdował się pod wpływem alkoholu lub środków odurzających.",
      "Dozór kuratora jest w każdym przypadku fakultatywny, a jego orzeczenie zależy od wyników wywiadu środowiskowego przygotowanego przed rozprawą."
    ],
    "correct": 0
  },
  {
    "question": "845. Jak brzmi ogólna zasada określająca moment nabycia uprawnienia do ubiegania się o warunkowe przedterminowe zwolnienie z odbycia reszty kary pozbawienia wolności (art. 78 § 1 KK)?",
    "answers": [
      "Skazanego można warunkowo zwolnić po odbyciu co najmniej połowy kary.",
      "Skazanego można warunkowo zwolnić po odbyciu co najmniej jednej trzeciej kary.",
      "Skazanego można warunkowo zwolnić po odbyciu co najmniej dwóch trzecich kary.",
      "Skazanego można warunkowo zwolnić po odbyciu co najmniej trzech czwartych kary."
    ],
    "correct": 0
  },
  {
    "question": "846. Po jakim czasie odbywania kary uprawnienie do warunkowego zwolnienia nabywa skazany określony w art. 64 § 1 KK (tzw. recydywa podstawowa)?",
    "answers": [
      "Po odbyciu dwóch trzecich kary.",
      "Po odbyciu połowy kary.",
      "Po odbyciu trzech czwartych kary.",
      "Po odbyciu czterech piątych kary."
    ],
    "correct": 0
  },
  {
    "question": "847. Zgodnie z nowelizacją Kodeksu karnego z 2023 r. (art. 78 § 3 KK), skazanego na karę dożywotniego pozbawienia wolności można warunkowo zwolnić po odbyciu kary w wymiarze:",
    "answers": [
      "30 lat.",
      "25 lat.",
      "35 lat.",
      "40 lat."
    ],
    "correct": 0
  },
  {
    "question": "848. Jaki jest wymiar okresu próby orzekanego w razie warunkowego zwolnienia skazanego z kary 25 lat pozbawienia wolności albo z kary dożywotniego pozbawienia wolności (zgodnie ze znowelizowanym art. 80 § 3 KK)?",
    "answers": [
      "Okres próby w obu tych przypadkach trwa dożywotnio.",
      "Okres próby wynosi 10 lat dla kary 25 lat pozbawienia wolności i trwa dożywotnio dla dożywotniego pozbawienia wolności.",
      "Okres próby w obu przypadkach jest stały i wynosi 10 lat od momentu opuszczenia zakładu karnego.",
      "Okres próby wynosi odpowiednio 5 lat przy karze 25 lat pozbawienia wolności oraz 15 lat przy karze dożywocia."
    ],
    "correct": 0
  },
  {
    "question": "849. Jaki okres próby nakładany jest obligatoryjnie przez sąd przy warunkowym przedterminowym zwolnieniu sprawcy skazanego w warunkach multirecydywy z art. 64 § 2 KK?",
    "answers": [
      "Okres próby to czas pozostały do odbycia kary, jednak nie może być on krótszy niż 3 lata.",
      "Okres próby to czas pozostały do odbycia kary, jednak nie może być on krótszy niż 2 lata i nie dłuższy niż 5 lat.",
      "Okres próby wynosi sztywne 5 lat, z bezwzględnym nakazem wykonywania przez skazanego pracy zarobkowej.",
      "Ustawa dla multirecydywistów nie przewiduje minimalnego progu, stosując zasady ogólne i zostawiając wymiar próby decyzji sądu penitencjarnego."
    ],
    "correct": 0
  },
  {
    "question": "850. Który organ jest doktrynalnie i ustawowo (zgodnie z Kodeksem karnym wykonawczym) uprawniony do orzekania w przedmiocie warunkowego przedterminowego zwolnienia skazanego odbywającego karę?",
    "answers": [
      "Sąd penitencjarny jako sąd pierwszej instancji, na posiedzeniu.",
      "Sąd powszechny, który wydał wyrok skazujący w pierwszej instancji, orzekający na posiedzeniu niejawnym.",
      "Dyrektor zakładu karnego w uzgodnieniu z prokuratorem, zatwierdzany formalnie przez sąd rejonowy.",
      "Sąd apelacyjny, na pisemny i uargumentowany wniosek dyrektora okręgowego służby więziennej."
    ],
    "correct": 0
  },
  {
    "question": "851. Kiedy sąd penitencjarny ma bezwzględny obowiązek (obligatoryjnie) odwołać warunkowe przedterminowe zwolnienie?",
    "answers": [
      "Jeżeli w okresie próby zwolniony popełnił przestępstwo umyślne, za które orzeczono prawomocnie karę pozbawienia wolności bez warunkowego zawieszenia jej wykonania.",
      "Jeżeli w okresie próby zwolniony popełnił jakiekolwiek przestępstwo, niezależnie od orzeczonej wobec niego kary, nawet jeśli jest to grzywna.",
      "Jeżeli zwolniony wielokrotnie i rażąco uchyla się od dozoru nałożonego na niego kuratora sądowego.",
      "Jeżeli w okresie próby wobec zwolnionego wszczęto nowe postępowanie o przestępstwo ścigane z oskarżenia publicznego, poparte aktem oskarżenia."
    ],
    "correct": 0
  },
  {
    "question": "852. Jak prawo karne określa sytuację kumulatywnej kwalifikacji czynu (tzw. zbieg przepisów ustawy – art. 11 § 2 KK)?",
    "answers": [
      "Jeżeli czyn wyczerpuje znamiona określone w dwóch albo więcej przepisach ustawy karnej, sąd skazuje za jedno przestępstwo na podstawie wszystkich zbiegających się przepisów.",
      "Jeżeli czyn wyczerpuje znamiona określone w dwóch albo więcej przepisach, sąd skazuje za zbieg przestępstw i wymierza oskarżonemu karę łączną.",
      "Jeżeli czyn wyczerpuje znamiona określone w wielu przepisach, sąd na wniosek prokuratora wybiera wyłącznie jeden, najsurowszy przepis i na jego podstawie wyrokuje.",
      "Jeżeli czyn wyczerpuje znamiona określone w wielu przepisach, oskarżyciel w akcie oskarżenia decyduje o wyeliminowaniu łagodniejszego przepisu na korzyść sprawcy."
    ],
    "correct": 0
  },
  {
    "question": "853. W jaki sposób sąd wymierza karę przy opisanym wyżej zbiegu przepisów ustawy (art. 11 § 3 KK)?",
    "answers": [
      "Sąd wymierza karę na podstawie przepisu przewidującego karę najsurowszą, co nie stoi na przeszkodzie orzeczeniu innych środków przewidzianych w ustawie na podstawie wszystkich zbiegających się przepisów.",
      "Sąd wymierza karę na podstawie wszystkich zbiegających się przepisów, matematycznie sumując ich ustawowe zagrożenie do maksymalnego pułapu dopuszczalnego przez KK.",
      "Sąd wymierza karę wyłącznie na podstawie przepisu najsurowszego i z tego powodu traci prawo do zastosowania środków karnych wynikających z przepisów łagodniejszych.",
      "Sąd wymierza karę w oparciu o ten przepis, który został bezpośrednio wskazany przez oskarżyciela publicznego w głównej kwalifikacji aktu oskarżenia."
    ],
    "correct": 0
  },
  {
    "question": "854. Jaki jest ustawowy wymiar stawek dziennych przy orzekaniu kary grzywny (zgodnie z art. 33 § 1 KK)?",
    "answers": [
      "Jeżeli ustawa nie stanowi inaczej, najniższa liczba stawek dziennych wynosi 10, a najwyższa 540.",
      "Jeżeli ustawa nie stanowi inaczej, najniższa liczba stawek dziennych wynosi 10, a najwyższa 360.",
      "Jeżeli ustawa nie stanowi inaczej, najniższa liczba stawek dziennych wynosi 20, a najwyższa 540.",
      "Jeżeli ustawa nie stanowi inaczej, najniższa liczba stawek dziennych wynosi 10, a najwyższa 720."
    ],
    "correct": 0
  },
  {
    "question": "855. W jakich granicach kwotowych sąd ustala wysokość jednej stawki dziennej grzywny (art. 33 § 3 KK)?",
    "answers": [
      "Stawka dzienna nie może być niższa od 10 złotych, ani też przekraczać 2000 złotych.",
      "Stawka dzienna nie może być niższa od 20 złotych, ani też przekraczać 2000 złotych.",
      "Stawka dzienna nie może być niższa od 10 złotych, ani też przekraczać 5000 złotych.",
      "Stawka dzienna nie może być niższa od 50 złotych, ani też przekraczać 2000 złotych."
    ],
    "correct": 0
  },
  {
    "question": "856. Zgodnie z gruntowną nowelizacją Kodeksu karnego z 2023 r. (art. 37 KK), w jakich granicach wymierza się obecnie standardową karę pozbawienia wolności?",
    "answers": [
      "Kara pozbawienia wolności trwa najkrócej miesiąc, najdłużej 30 lat.",
      "Kara pozbawienia wolności trwa najkrócej miesiąc, najdłużej 15 lat.",
      "Kara pozbawienia wolności trwa najkrócej 3 miesiące, najdłużej 30 lat.",
      "Kara pozbawienia wolności trwa najkrócej miesiąc, najdłużej 25 lat."
    ],
    "correct": 0
  },
  {
    "question": "857. Co stanowi dogmatyczną podstawę do orzeczenia przez sąd kary łącznej (tzw. zbieg przestępstw z art. 85 KK)?",
    "answers": [
      "Sąd orzeka karę łączną, jeżeli sprawca popełnił dwa lub więcej przestępstw, zanim zapadł pierwszy wyrok, chociażby nieprawomocny, co do któregokolwiek z tych przestępstw i wymierzono za nie kary tego samego rodzaju albo inne podlegające łączeniu.",
      "Sąd orzeka karę łączną, jeżeli sprawca popełnił dwa lub więcej przestępstw, zanim zapadł wobec niego pierwszy prawomocny wyrok skazujący, od którego nie wniesiono apelacji.",
      "Sąd orzeka karę łączną wyłącznie w sytuacji, gdy udowodnione czyny zostały popełnione w odstępie czasowym nie większym niż 5 lat, zanim zapadł pierwszy wyrok.",
      "Sąd orzeka karę łączną tylko i wyłącznie w przypadku przestępstw popełnionych jednorazowo, przeciwko temu samemu dobru chronionemu prawem i z użyciem tej samej sposobności."
    ],
    "correct": 0
  },
  {
    "question": "858. Jak znowelizowane przepisy traktują przekroczenie granic obrony koniecznej w specyficznej sytuacji odpierania zamachu na mieszkanie (art. 25 § 2a KK)?",
    "answers": [
      "Nie podlega karze, kto przekracza granice obrony koniecznej, odpierając zamach polegający na wdarciu się do mieszkania, lokalu, domu albo na przylegający do nich ogrodzony teren, chyba że przekroczenie granic obrony było rażące.",
      "Nie popełnia przestępstwa, kto w jakikolwiek, nawet brutalny sposób przekracza granice obrony koniecznej v swoim mieszkaniu lub na ogrodzonej posesji, niezależnie od stopnia rażącego zachowania.",
      "Sąd może jedynie nadzwyczajnie złagodzić karę temu, kto przekracza granice obrony koniecznej, odpierając zamach w postaci zorganizowanej kradzieży z włamaniem do mieszkania na parterze.",
      "Nie podlega karze, kto odpierając zamach we własnym mieszkaniu użyje niebezpiecznego narzędzia ze skutkiem śmiertelnym, pod bezwzględnym warunkiem natychmiastowego zgłoszenia tego faktu Policji."
    ],
    "correct": 0
  },
  {
    "question": "859. Na czym polega kluczowa różnica dogmatyczna w znamionach między uczestnictwem w bójce a pobiciem (art. 158 KK)?",
    "answers": [
      "W bójce każdy uczestnik jest jednocześnie atakującym i broniącym się, natomiast w pobiciu występuje wyraźny podział ról na stronę wyłącznie atakującą i stronę wyłącznie broniącą się.",
      "W bójce biorą udział co najmniej dwie osoby, a w pobiciu muszą brać udział co najmniej trzy osoby o uprzednio zaplanowanym i jasno określonym podziale ról.",
      "W bójce uczestnicy posługują się niebezpiecznymi narzędziami, podczas gdy pobicie polega wyłącznie na zadawaniu uderzeń częściami ciała (np. pięściami, nogami).",
      "Prawo karne nie rozróżnia definicyjnie tych pojęć; oba oznaczają zbiorowe naruszenie nietykalności cielesnej ścigane jednakowo i wyłącznie na pisemny wniosek pokrzywdzonego."
    ],
    "correct": 0
  },
  {
    "question": "860. Jaka jest granica wieku małoletniego w typie podstawowym, z którym obcowanie płciowe stanowi zawsze przestępstwo z oskarżenia publicznego, niezależnie od zgody tej osoby (art. 200 § 1 KK)?",
    "answers": [
      "Kto obcuje płciowo z małoletnim poniżej lat 15 lub dopuszcza się wobec takiej osoby innej czynności seksualnej, podlega karze pozbawienia wolności.",
      "Kto obcuje płciowo z małoletnim poniżej lat 16 lub dopuszcza się wobec takiej osoby innej czynności seksualnej, podlega karze pozbawienia wolności.",
      "Kto obcuje płciowo z małoletnim poniżej lat 14 lub dopuszcza się wobec takiej osoby innej czynności seksualnej, podlega karze pozbawienia wolności.",
      "Kto obcuje płciowo z osobą poniżej 18 roku życia, działając z pobudek zasługujących na szczególne potępienie, podlega karze pozbawienia wolności."
    ],
    "correct": 0
  },
  {
    "question": "861. Jakie warunki muszą zostać spełnione, aby ucieczka przed kontrolą drogową była traktowana jako przestępstwo z art. 178b KK, a nie wykroczenie?",
    "answers": [
      "Przestępstwa tego dopuszcza się osoba, która pomimo wydania przez osobę uprawnioną do kontroli ruchu drogowego polecenia zatrzymania pojazdu, nie zatrzymuje się i kontynuuje jazdę, przy czym polecenie musi być wydane przy użyciu sygnałów dźwiękowych i świetlnych.",
      "Przestępstwa tego dopuszcza się osoba, która nie zatrzymuje się do kontroli pomimo wydania jasnego polecenia przez umundurowanego policjanta za pomocą samej tarczy do zatrzymywania pojazdów w terenie zabudowanym.",
      "Przestępstwa tego dopuszcza się każdy uczestnik ruchu drogowego (w tym rowerzysta i pieszy), który w celu uniknięcia legitymowania ucieka z miejsca zdarzenia przed oznakowanym radiowozem policyjnym.",
      "Przestępstwo to dotyczy wyłącznie ucieczki kierującego pojazdem mechanicznym, wobec którego w toku późniejszych ustaleń wykazano, że w chwili podjęcia pościgu znajdował się on w stanie nietrzeźwości."
    ],
    "correct": 0
  },
  {
    "question": "862. Co stanowi istotę przestępstwa niezastosowania się do orzeczonego zakazu sądu (art. 244 KK)?",
    "answers": [
      "Przestępstwo to popełnia m.in. ten, kto nie stosuje się do orzeczonego przez sąd zakazu zajmowania stanowiska, wykonywania zawodu, prowadzenia działalności, prowadzenia pojazdów czy wstępu na imprezę masową.",
      "Przestępstwo to popełnia ten, kto nie stosuje się do ostatecznej decyzji administracyjnej starosty powiatowego o cofnięciu uprawnień do kierowania pojazdami ze względu na zły stan zdrowia.",
      "Przestępstwo to popełnia świadek, który w toku toczącego się postępowania opuszcza terytorium kraju pomimo wyraźnego pouczenia prokuratora o obowiązku stawiennictwa na każde wezwanie.",
      "Przestępstwo to stanowi wyłącznie wykroczenie ścigane z oskarżenia prywatnego, jeżeli orzeczony wcześniej przez sąd zakaz dotyczył prowadzenia pojazdów innych niż mechaniczne."
    ],
    "correct": 0
  },
  {
    "question": "863. Jak prawo definiuje przestępstwo fałszywego oskarżenia, potocznie zwanego pieniactwem (art. 234 KK)?",
    "answers": [
      "Kto, przed organem powołanym do ścigania lub orzekania, fałszywie oskarża inną osobę o popełnienie czynów zabronionych lub przewinienia dyscyplinarnego, podlega grzywnie, karze ograniczenia wolności albo pozbawienia wolności.",
      "Kto publicznie za pośrednictwem środków masowego przekazu lub w internecie pomawia osobę publiczną o popełnienie zbrodni, czym naraża ją na utratę zaufania w jej opinii zawodowej.",
      "Kto przed organem powołanym do ścigania składa doniesienie o popełnionym przestępstwie z ukrytego numeru bez podania sprawcy, wiedząc, że zdarzenia w ogóle nie było.",
      "Kto w toku prywatnego sporu cywilnego w oficjalnym piśmie procesowym do sądu niezasadnie i złośliwie podważa uczciwość finansową swojego byłego pracodawcy."
    ],
    "correct": 0
  },
  {
    "question": "864. Jaki jest formalny, bezwzględny warunek pociągnięcia do odpowiedzialności świadka za złożenie fałszywych zeznań (art. 233 § 1 i 2 KK)?",
    "answers": [
      "Warunkiem odpowiedzialności jest to, aby przyjmujący zeznanie, działając w granicach swoich uprawnień, uprzedził zeznającego o odpowiedzialności karnej za fałszywe zeznanie lub odebrał od niego przyrzeczenie.",
      "Warunkiem odpowiedzialności jest obiektywne i niepodważalne udowodnienie przed sądem, że fałszywe zeznanie miało kluczowy wpływ na wydanie niesprawiedliwego wyroku skazującego.",
      "Warunkiem odpowiedzialności jest złożenie fałszywych zeznań na etapie postępowania sądowego przed składem orzekającym, gdyż mijanie się z prawdą w postępowaniu przygotowawczym pozostaje bezkarne.",
      "Warunkiem odpowiedzialności jest uprzednie wyrażenie przez świadka pisemnej i protokołowanej zgody na udział w wielowątkowym śledztwie w charakterze osoby bezpośrednio zaangażowanej w spór."
    ],
    "correct": 0
  },
  {
    "question": "865. Jak uregulowano przestępstwo nieudzielenia pomocy (art. 162 § 1 KK)?",
    "answers": [
      "Kto człowiekowi znajdującemu się v położeniu grożącym bezpośrednim niebezpieczeństwem utraty życia albo ciężkiego uszczerbku na zdrowiu nie udziela pomocy, mogąc jej udzielić bez narażenia siebie lub innej osoby na niebezpieczeństwo utraty życia albo ciężkiego uszczerbku na zdrowiu, podlega karze pozbawienia wolności do lat 3.",
      "Kto człowiekowi znajdującemu się v położeniu grożącym jakimkolwiek, nawet lekkim uszczerbkiem na zdrowiu, nie udziela fachowej pomocy medycznej, pospiesznie odjeżdżając z miejsca zdarzenia.",
      "Kto będąc sprawnym fizycznie świadkiem kradzieży mienia o znacznej wartości, nie podejmuje żadnej fizycznej próby ujęcia sprawcy, przez co w sposób bierny pozwala mu zbiec wraz z mieniem.",
      "Kto człowiekowi znajdującemu się v położeniu grożącym utratą życia nie udziela pomocy, chociaż udzielenie to bezwzględnie wymagało podjęcia ogromnego ryzyka niosącego groźbę utraty zdrowia ratującego."
    ],
    "correct": 0
  },
  {
    "question": "866. Co na gruncie dogmatyki prawa karnego stanowi kluczową istotę przestępstwa \"kradzieży z włamaniem\" (art. 279 KK)?",
    "answers": [
      "Istotą włamania jest pokonanie (usunięcie) przez sprawcę jakiejkolwiek przeszkody fizycznej stanowiącej zabezpieczenie danego pomieszczenia (lub pojemnika) przed dostępem osób nieuprawnionych, zanim nastąpi zabór mienia.",
      "Istotą włamania jest wejście do cudzego, szczelnie zamkniętego lokalu mieszkalnego wbrew woli jego właściciela, niezależnie od faktu i późniejszej chęci dokonania zaboru jakiegokolwiek mienia.",
      "Istotą włamania jest wykorzystanie przez sprawcę oryginalnego, uprzednio skradzionego klucza do bezszelestnego otwarcia zamków, jednak tylko w sytuacji, gdy prawowity właściciel spał wewnątrz mieszkania.",
      "Istotą włamania jest pokonanie wyłącznie mechanicznych zamków atestowanych; rozerwanie folii ochronnej lub zbicie szyby w aucie zawsze kwalifikowane jest jako zbieg uszkodzenia mienia z kradzieżą zwykłą."
    ],
    "correct": 0
  },
  {
    "question": "867. Wobec jakich czynów Kodeks karny wprowadza absolutny zakaz zatarcia skazania, niezależnie od upływu czasu (art. 106a KK)?",
    "answers": [
      "Nie podlega zatarciu skazanie na karę pozbawienia wolności bez warunkowego zawieszenia jej wykonania za przestępstwo przeciwko wolności seksualnej i obyczajności, jeżeli pokrzywdzonym był małoletni poniżej 15 lat.",
      "Nie podlega zatarciu żadne skazanie za przestępstwo umyślne ścigane z urzędu, jeżeli sprawca podczas odbywania kary pozbawienia wolności w zakładzie karnym popełnił kolejne przestępstwo o charakterze podobnym.",
      "Nie podlega zatarciu skazanie na karę dożywotniego pozbawienia wolności; pośmiertne wykreślenie z Krajowego Rejestru Karnego następuje tylko po uiszczeniu przez spadkobierców orzeczonego zadośćuczynienia.",
      "Nie podlega zatarciu skazanie za każde przestępstwo korupcyjne i skarbowe uderzające w bezpieczeństwo państwa, o ile udowodniona szkoda w majątku Skarbu Państwa przekroczyła próg tzw. wielkiej wartości."
    ],
    "correct": 0
  },
  {
    "question": "868. Kto i w jakich okolicznościach popełnia zbrodnię polegającą na wzięciu zakładnika (art. 252 § 1 KK)?",
    "answers": [
      "Kto bierze lub przetrzymuje zakładnika w celu zmuszenia organu państwowego, organizacji, instytucji, osoby fizycznej lub prawnej albo grupy osób do określonego zachowania się.",
      "Kto samowolnie pozbawia wolności dłużnika przez okres dłuższy niż 7 dni, domagając się od jego rodziny zwrotu legalnie zaciągniętego zobowiązania wekslowego wraz z odsetkami.",
      "Kto, używając siły fizycznej i słownego szantażu, zmusza małoletniego w drodze ze szkoły do oddania wartościowego telefonu komórkowego pod groźbą jego pobicia w przyszłości.",
      "Kto celowo przetrzymuje i ukrywa w garażu skradziony sąsiadowi pojazd silnikowy, domagając się bezprawnie \"znaleźnego\" pod groźbą spalenia samochodu."
    ],
    "correct": 0
  },
  {
    "question": "869. Na czym polega i czego wymaga prawnokarne udowodnienie oszustwa (tzw. oszustwo klasyczne - art. 286 § 1 KK)?",
    "answers": [
      "Kto, w celu osiągnięcia korzyści majątkowej, doprowadza inną osobę do niekorzystnego rozporządzenia własnym lub cudzym mieniem za pomocą wprowadzenia jej w błąd albo wyzyskania błędu lub niezdolności do należytego pojmowania przedsiębranego działania.",
      "Kto, wyłącznie w celu osiągnięcia korzyści osobistej (nie majątkowej), podaje się w rozmowie telefonicznej za policjanta operacyjnego i w ten sposób nakłania obywatela do udostępnienia haseł do skrzynki mailowej.",
      "Kto doprowadza kontrahenta do błędu co do opłacalności transakcji, chociażby nie doszło ostatecznie do przelania środków, ponieważ strona zorientowała się w porę o złych intencjach sprawcy.",
      "Kto w sposób wysoce niedbały, rażąco lekkomyślny i nieprofesjonalny prowadzi księgi rachunkowe w swojej firmie, doprowadzając swoich wspólników biznesowych do wymiernych strat na koniec roku obrotowego."
    ],
    "correct": 0
  },
  {
    "question": "870. Jak aktualnie brzmi podstawowy typ zbrodni zgwałcenia po zaostrzeniu kar w Kodeksie karnym (art. 197 § 1 KK)?",
    "answers": [
      "Kto przemocą, groźbą bezprawną lub podstępem doprowadza inną osobę do obcowania płciowego, podlega karze pozbawienia wolności od lat 2 do 15.",
      "Kto, wykorzystując swój nadrzędny stosunek służbowy, doprowadza podległego pracownika do obcowania płciowego w zamian za awans zawodowy, podlega karze pozbawienia wolności do lat 10.",
      "Kto groźbą użycia przedmiotu przypominającego broń palną doprowadza inną osobę wyłącznie do poddania się innej czynności seksualnej, podlega karze pozbawienia wolności od lat 1 do 10.",
      "Kto zmusza osobę najbliższą do obcowania płciowego po uprzednim podaniu jej v miejscu publicznym alkoholu, wyzyskując jej stan nietrzeźwości, podlega karze ograniczenia wolności albo pozbawienia wolności od roku do 5 lat."
    ],
    "correct": 0
  },
  {
    "question": "871. Co jest głównym znamieniem przestępstwa uporczywego nękania (stalkingu) określonego w art. 190a § 1 KK?",
    "answers": [
      "Kto przez uporczywe nękanie innej osoby lub osoby jej najbliższej wzbudza u niej uzasadnione okolicznościami poczucie zagrożenia, poniżenia lub udręczenia lub istotnie narusza jej prywatność.",
      "Kto na przestrzeni jednego miesiąca trzykrotnie nawiązuje niechciany przez pokrzywdzonego kontakt drogą mailową, wysyłając zautomatyzowane wiadomości o charakterze reklamowym z ofertą swojej firmy.",
      "Kto w sposób przemyślany upublicznia v internecie jeden szeroko komentowany artykuł pomawiający życie prywatne urzędnika, narażając go na utratę dobrego imienia w społeczności samorządowej.",
      "Kto przez złośliwe niepokojenie na ulicy wzbudza v innej osobie poczucie zagrożenia, przy czym stalking ścigany jest z urzędu niezależnie od faktu i chęci złożenia wniosku o ściganie przez pokrzywdzonego."
    ],
    "correct": 0
  },
  {
    "question": "872. Jak na gruncie Kodeksu postępowania karnego (art. 2 § 2 KPK) wyrażona jest zasada prawdy materialnej?",
    "answers": [
      "Podstawę wszelkich rozstrzygnięć powinny stanowić prawdziwe ustalenia faktyczne.",
      "Podstawę rozstrzygnięć stanowią ustalenia oparte wyłącznie na dowodach z dokumentów urzędowych i zeznaniach świadków powołanych przez sąd.",
      "Sąd opiera swoje rozstrzygnięcia na prawdzie formalnej, wynikającej bezpośrednio z bezspornych oświadczeń stron procesu.",
      "Ustalenia faktyczne mogą opierać się na domniemaniach organów ścigania, jeżeli oskarżony milczy i nie przedstawi dowodów przeciwnych."
    ],
    "correct": 0
  },
  {
    "question": "873. Na czym polega zasada obiektywizmu, uregulowana w art. 4 KPK?",
    "answers": [
      "Organy prowadzące postępowanie karne są obowiązane badać oraz uwzględniać okoliczności przemawiające zarówno na korzyść, jak i na niekorzyść oskarżonego.",
      "Organy prowadzące postępowanie są obowiązane badać okoliczności przemawiające wyłącznie na korzyść oskarżonego, gdyż oskarżenie bada i udowadnia tylko prokurator.",
      "Organy procesowe skupiają się na dowodach winy (na niekorzyść), pozostawiając poszukiwanie dowodów odciążających wyłącznie oskarżonemu i jego obrońcy.",
      "Zasada ta dotyczy wyłącznie niezawisłego sądu orzekającego, zwalniając z tego ścisłego obowiązku Policję operacyjną na etapie postępowania przygotowawczego."
    ],
    "correct": 0
  },
  {
    "question": "874. W jaki sposób ustawa karna procesowa definiuje zasadę domniemania niewinności (art. 5 § 1 KPK)?",
    "answers": [
      "Oskarżonego uważa się za niewinnego, dopóki wina jego nie zostanie udowodniona i stwierdzona prawomocnym wyrokiem.",
      "Oskarżonego uważa się za niewinnego, dopóki wina jego nie zostanie uprawdopodobniona aktem oskarżenia zatwierdzonym przez prokuratora.",
      "Podejrzanego uważa się za niewinnego do momentu wydania wyroku skazującego przez sąd pierwszej instancji, niezależnie od apelacji.",
      "Oskarżonego uważa się za winnego dopiero po całkowitym wyczerpaniu wszystkich nadzwyczajnych środków zaskarżenia v Sądzie Najwyższym."
    ],
    "correct": 0
  },
  {
    "question": "875. Co oznacza ściśle powiązana z domniemaniem niewinności zasada \"in dubio pro reo\" (art. 5 § 2 KPK)?",
    "answers": [
      "Niedające się usunąć wątpliwości rozstrzyga się na korzyść oskarżonego.",
      "Wszelkie nasuwające się v sprawie wątpliwości dowodowe organ rozstrzyga zawsze automatycznie na korzyść oskarżonego.",
      "Niedające się usunąć wątpliwości sąd może rozstrzygnąć na niekorzyść oskarżonego, jeśli wymaga tego uzasadniony interes społeczny.",
      "Wątpliwości faktyczne i prawne rozstrzyga się na korzyść oskarżonego pod warunkiem, że nie był on wcześniej karany za przestępstwo podobne."
    ],
    "correct": 0
  },
  {
    "question": "876. Jak Kodeks postępowania karnego ujmuje zasadę swobodnej oceny dowodów (art. 7 KPK)?",
    "answers": [
      "Organy postępowania kształtują swe przekonanie na podstawie wszystkich przeprowadzonych dowodów, ocenianych swobodnie z uwzględnieniem zasad prawidłowego rozumowania oraz wskazań wiedzy i doświadczenia życiowego.",
      "Sąd ocenia dowody v sposób całkowicie dowolny, opierając się wyłącznie na własnym przekonaniu wewnętrznym, intuicji oraz tzw. sędziowskim sumieniu.",
      "Organy postępowania oceniają dowody według z góry ustalonej hierarchii legalnej, v której dowód z zeznań funkcjonariusza publicznego ma bezwzględną wartość nadrzędną.",
      "Swobodna ocena dowodów oznacza, że jednoznaczne zeznania oskarżonego przyznającego się do winy nie podlegają dalszej weryfikacji przez sąd."
    ],
    "correct": 0
  },
  {
    "question": "877. Zgodnie z art. 10 § 1 KPK (zasada legalizmu), jaki obowiązek spoczywa na organach ścigania?",
    "answers": [
      "Organ powołany do ścigania przestępstw jest obowiązany do wszczęcia i przeprowadzenia postępowania przygotowawczego, a oskarżyciel publiczny także do wniesienia i popierania oskarżenia – o czyn ścigany z urzędu.",
      "Organ powołany do ścigania może zrezygnować ze ścigania każdego przestępstwa, jeśli po wstępnej analizie uzna to za celowe z uwagi na interes społeczny i koszty procesu.",
      "Prokurator ma bezwzględny obowiązek wniesienia akt oskarżenia v każdej sprawie kryminalnej, v tym również v sprawach ściganych wyłącznie z oskarżenia prywatnego.",
      "Obowiązek ścigania z urzędu dotyczy v polskim prawie wyłącznie zbrodni, natomiast v przypadku występków oskarżyciel publiczny działa na zasadzie pełnego oportunizmu."
    ],
    "correct": 0
  },
  {
    "question": "878. Czym v doktrynie i praktyce procesowej są tzw. negatywne przesłanki procesowe (art. 17 § 1 KPK)?",
    "answers": [
      "Są to ściśle określone v ustawie okoliczności, których wystąpienie powoduje, że postępowania nie wszczyna się, a wszczęte umarza.",
      "Są to określone v ustawie okoliczności fizyczne, które powodują obligatoryjne i natychmiastowe zawieszenie postępowania do czasu ich trwałego ustąpienia.",
      "Są to przeszkody prawne, które pozwalają na bezproblemowe wszczęcie postępowania v sprawie (ad rem), ale bezwzględnie zakazują przejścia v fazę przeciwko osobie (ad personam).",
      "Są to okoliczności wyłączające winę sprawcy czynu (np. obrona konieczna), o których stwierdzeniu decyduje wyłącznie niezawisły sąd v prawomocnym wyroku."
    ],
    "correct": 0
  },
  {
    "question": "879. Jak postępuje organ ścigania, gdy czynu nie popełniono albo brak jest danych dostatecznie uzasadniających podejrzenie jego popełnienia (art. 17 § 1 pkt 1 KPK)?",
    "answers": [
      "Postępowania nie wszczyna się, a wszczęte umarza.",
      "Postępowanie ulega obligatoryjnemu zawieszeniu na czas niezbędny do zgromadzenia dodatkowych danych z pracy operacyjnej Policji.",
      "Umorzenie postępowania z tego powodu może nastąpić tylko i wyłącznie przed fizycznym przedstawieniem zarzutów podejrzanemu.",
      "W przypadku braku takich danych, postępowanie przechodzi v tryb sprawdzający bez ograniczeń czasowych, aż do przedawnienia karalności."
    ],
    "correct": 0
  },
  {
    "question": "880. Jaki jest skutek procesowy stwierdzenia, że czyn sprawcy nie zawiera znamion czynu zabronionego albo ustawa stanowi, że sprawca nie popełnia przestępstwa (art. 17 § 1 pkt 2 KPK)?",
    "answers": [
      "Postępowania nie wszczyna się, a wszczęte umarza.",
      "Postępowania nie wszczyna się, ale organ obligatoryjnie kieruje wniosek o ukaranie do sądu grodzkiego na podstawie przepisów prawa administracyjnego.",
      "Wszczęte postępowanie ulega umorzeniu, jednakże pokrzywdzony może złożyć wniosek o wymuszenie kontynuacji śledztwa v trybie nadzorczym.",
      "Prokurator przekazuje sprawę do sądu wraz z aktem oskarżenia, wnosząc o obligatoryjne wydanie wyroku uniewinniającego na rozprawie."
    ],
    "correct": 0
  },
  {
    "question": "881. Jakie kroki procesowe podejmuje Policja/Prokuratura v sytuacji, gdy okaże się, że badany czyn nie jest przestępstwem, lecz wyczerpuje jedynie znamiona wykroczenia lub przewinienia dyscyplinarnego?",
    "answers": [
      "Postępowanie karne umarza się z uwagi na brak znamion przestępstwa, a sprawę przekazuje się właściwemu organowi do ścigania wykroczeń lub organowi dyscyplinarnemu.",
      "Postępowanie karne toczy się nadal v trybie Kodeksu postępowania karnego, jednak sąd orzeka ostatecznie łagodniejszą karę na podstawie taryfikatora z Kodeksu wykroczeń.",
      "Postępowanie karne ulega zawieszeniu do czasu wydania prawomocnego wyroku v postępowaniu mandatowym lub orzeczeniu komisji dyscyplinarnej.",
      "Przekazanie sprawy organowi właściwemu do ścigania wykroczeń jest niemożliwe; v takim przypadku sprawca unika jakiejkolwiek odpowiedzialności ze względu na zasadę res iudicata."
    ],
    "correct": 0
  },
  {
    "question": "882. Co v świetle procedury karnej powoduje stwierdzenie, że społeczna szkodliwość czynu jest znikoma (art. 17 § 1 pkt 3 KPK)?",
    "answers": [
      "Stanowi to negatywną przesłankę procesową; postępowania nie wszczyna się, a wszczęte umarza.",
      "Stanowi to pozytywną przesłankę procesową do wniesienia aktu oskarżenia wraz z obligatoryjnym wnioskiem prokuratora o warunkowe umorzenie postępowania przez sąd.",
      "Znikoma szkodliwość społeczna czynu jest przesłanką odwoławczą ocenianą wyłącznie po zakończeniu przewodu sądowego v drugiej instancji.",
      "Postępowania nie wszczyna się jedynie v przypadku zbrodni, natomiast dochodzenia v sprawach o występki są zawsze kontynuowane z urzędu."
    ],
    "correct": 0
  },
  {
    "question": "883. Na czym polega przesłanka powagi rzeczy osądzonej lub zawiśnięcia sporu, znana jako \"res iudicata / lis pendens\" (art. 17 § 1 pkt 7 KPK)?",
    "answers": [
      "Postępowanie jest niedopuszczalne, gdy postępowanie karne co do tego samego czynu tej samej osoby zostało prawomocnie zakończone albo wcześniej wszczęte toczy się.",
      "Postępowanie jest niedopuszczalne, gdy wobec sprawcy toczy się już równoległe postępowanie administracyjno-skarbowe dotyczące dokładnie tego samego stanu faktycznego.",
      "Zasada ta zakazuje ponownego sądzenia tej samej osoby za jakiekolwiek inne przestępstwo o podobnym charakterze (recydywa) v okresie zatarcia skazania.",
      "Jeżeli wcześniej wszczęte postępowanie (lis pendens) toczy się v innej jednostce, prokurator nadzorujący zawsze łączy obie sprawy v jedną, bez możliwości umorzenia tej nowszej."
    ],
    "correct": 0
  },
  {
    "question": "884. Jaki skutek procesowy rodzi brak skargi uprawnionego oskarżyciela, brak żądania ścigania lub brak zezwolenia na ściganie (art. 17 § 1 pkt 9 i 10 KPK)?",
    "answers": [
      "Postępowania nie wszczyna się, a wszczęte umarza (stanowi to bezwzględną negatywną przesłankę procesową).",
      "W przypadku braku wniosku o ściganie, postępowanie karne może toczyć się dalej z urzędu, jeżeli prokurator uzna, że wymaga tego ważny i nadrzędny interes społeczny.",
      "Brak zezwolenia na ściganie (np. nieuchylenie immunitetu sędziowskiego) powoduje wyłącznie formalne zawieszenie śledztwa na maksymalny okres 10 lat.",
      "Żądanie ścigania pochodzące od osoby uprawnionej ma charakter wyłącznie informacyjny i jego wycofanie v trakcie trwania procesu nie obliguje sądu do umorzenia sprawy."
    ],
    "correct": 0
  },
  {
    "question": "885. W jaki sposób KPK nakazuje traktować fakt przedawnienia karalności przestępstwa (art. 17 § 1 pkt 6 KPK)?",
    "answers": [
      "Przedawnienie karalności jest negatywną przesłanką procesową, która powoduje, że postępowania nie wszczyna się, a wszczęte umarza.",
      "Przedawnienie karalności stanowi przesłankę warunkową, na którą oskarżony musi powołać się osobiście na pierwszej rozprawie sądowej przed otwarciem przewodu.",
      "Jeżeli nastąpiło przedawnienie, postępowanie karne toczy się dalej aż do udowodnienia winy, jednak sąd v wyroku końcowym odstępuje od wymierzenia jakiejkolwiek kary.",
      "Przedawnienie karalności skutkuje obligatoryjnym skierowaniem sprawy do sądu z wnioskiem prokuratora o wydanie wyroku uniewinniającego z powodu upływu czasu."
    ],
    "correct": 0
  },
  {
    "question": "886. Jak prawo procesowe podchodzi do śmierci oskarżonego / podejrzanego v toku postępowania (art. 17 § 1 pkt 5 KPK)?",
    "answers": [
      "Śmierć oskarżonego stanowi absolutną negatywną przesłankę procesową, powodującą natychmiastowe umorzenie postępowania karnego.",
      "Śmierć oskarżonego powoduje przymusowe zawieszenie postępowania karnego do czasu ustalenia tożsamości i zgłoszenia się jego prawowitych spadkobierców.",
      "W razie śmierci oskarżonego przed prawomocnym wyrokiem, sąd obligatoryjnie bada wszystkie dowody i wydaje wyrok uniewinniający v celu zrehabilitowania i ochrony jego dobrego imienia.",
      "Śmierć oskarżonego umarza wyłącznie orzeczone kary, lecz zmusza organy ścigania do doprowadzenia procesu do końca v celu ustalenia powództwa adhezyjnego wobec masy spadkowej."
    ],
    "correct": 0
  },
  {
    "question": "887. W jaki sposób ustawa chroni oskarżonego za pomocą zasady prawa do obrony (art. 6 KPK)?",
    "answers": [
      "Oskarżonemu przysługuje prawo do obrony, v tym prawo do korzystania z pomocy obrońcy, o czym należy go wyczerpująco pouczyć.",
      "Prawo do obrony materialnej przysługuje podejrzanemu dopiero od momentu formalnego wniesienia aktu oskarżenia do właściwego sądu powszechnego.",
      "Prawo to oznacza, że oskarżony ma procesowy obowiązek czynnego dowodzenia swojej niewinności przy pomocy ustanowionego przez siebie adwokata.",
      "Oskarżonemu przysługuje prawo do posiadania obrońcy wyłącznie v przypadku, gdy od początku nie przyznaje się on do popełnienia zarzucanego mu czynu."
    ],
    "correct": 0
  },
  {
    "question": "888. Jak regulowane jest tzw. postępowanie sprawdzające prowadzone przez Policję przed formalnym wszczęciem śledztwa/dochodzenia (art. 307 KPK)?",
    "answers": [
      "Jeżeli zachodzi potrzeba, można zażądać uzupełnienia v określonym terminie danych zawartych v zawiadomieniu o przestępstwie lub dokonać sprawdzenia faktów v tym zakresie; postępowanie to nie może trwać dłużej niż 30 dni.",
      "Postępowanie sprawdzające zarządza się obligatoryjnie po wpłynięciu każdego zawiadomienia, a jego maksymalny czas trwania wynosi zawsze 14 dni roboczych.",
      "W toku postępowania sprawdzającego Policji wolno przeprowadzać wszelkie dowody, v tym powoływać biegłych lekarzy i rewidować mieszkania, byle zmieścić się v terminie 30 dni.",
      "Czas trwania czynności sprawdzających nie jest ustawowo niczym ograniczony i zależy od swobodnego uznania oficera dyżurnego jednostki przyjmującego zgłoszenie."
    ],
    "correct": 0
  },
  {
    "question": "889. W którym precyzyjnym momencie postępowanie przygotowawcze przechodzi z fazy \"in rem\" (v sprawie) v fazę \"in personam\" (przeciwko osobie) według art. 313 KPK?",
    "answers": [
      "Postępowanie przechodzi v fazę przeciwko osobie z chwilą sporządzenia postanowienia o przedstawieniu zarzutów, ogłoszenia go niezwłocznie podejrzanemu i przesłuchania go.",
      "Postępowanie staje się postępowaniem przeciwko osobie dokładnie v momencie wpłynięcia zawiadomienia o przestępstwie ze wskazaniem v nim danych konkretnego sprawcy zdarzenia.",
      "Faza in personam rozpoczyna się z chwilą fizycznego, przymusowego ujęcia sprawcy przestępstwa na gorącym uczynku przez organy ścigania lub obywatela.",
      "Faza in personam zaczyna się definitywnie dopiero v momencie sporządzenia aktu oskarżenia przez policjanta i zatwierdzenia go przez prokuratora nadzorującego."
    ],
    "correct": 0
  },
  {
    "question": "890. Jak procedura karna reguluje ingerencję prokuratora w sprawy stanowiące czyny z oskarżenia prywatnego (art. 60 § 1 KPK)?",
    "answers": [
      "Prokurator może wszcząć postępowanie albo wstąpić do postępowania już wszczętego w sprawach o przestępstwa ścigane z oskarżenia prywatnego, jeżeli wymaga tego interes społeczny.",
      "Prokurator ma ustawowy, bezwzględny zakaz ingerencji w sprawy ścigane z oskarżenia prywatnego, gdyż naruszałoby to autonomię woli osoby pokrzywdzonej.",
      "Jeśli pokrzywdzony rezygnuje z prywatnego ścigania (np. przy zniesławieniu), prokurator ma obligatoryjny obowiązek wejść do sprawy, by ukarać sprawcę dla zasady prewencji ogólnej.",
      "Włączenie się prokuratora do sprawy prywatnoskargowej trwale zmienia ustawową kwalifikację czynu na przestępstwo ciężkie ścigane z urzędu bez możliwości powrotu do oskarżenia prywatnego przez pokrzywdzonego."
    ],
    "correct": 0
  },
  {
    "question": "891. Co jest podstawą wyłączenia sędziego (ale także innych organów) z mocy prawa, potocznie określaną jako zasada \"iudex inhabilis\" (art. 40 § 1 KPK)?",
    "answers": [
      "Wyłączenie z mocy prawa następuje automatycznie m.in. wtedy, gdy sprawa dotyczy go bezpośrednio, sędzia jest małżonkiem strony lub brał udział w tej sprawie wcześniej jako prokurator albo świadek.",
      "Sędzia jest wyłączony z mocy prawa tylko i wyłącznie wtedy, gdy dobrowolnie złoży stosowne oświadczenie na piśmie do prezesa sądu tuż przed otwarciem pierwszej rozprawy.",
      "Uczestnictwo sędziego w postępowaniu przygotowawczym w charakterze naocznego świadka nie wyłącza go od późniejszego orzekania, o ile jego zeznania dotyczyły pobocznych, niematerialnych kwestii.",
      "Wyłączenie sędziego (lub prokuratora) z mocy prawa jest zależne od wniosku strony, a jego złożenie powoduje natychmiastowe umorzenie całego postępowania karnego."
    ],
    "correct": 0
  },
  {
    "question": "892. Co, zgodnie z wymaganiami art. 200 § 2 Kodeksu postępowania karnego, powinna obowiązkowo zawierać pisemna opinia biegłego?",
    "answers": [
      "M.in. imię, nazwisko, stopień i tytuł naukowy biegłego, imiona i nazwiska innych osób uczestniczących w czynnościach, sprawozdanie z przeprowadzonych czynności i spostrzeżeń oraz oparte na nich wnioski.",
      "M.in. imię i nazwisko biegłego, kosztorys wykonanej pracy, wiążącą ocenę prawną zachowania oskarżonego oraz wyczerpujące sprawozdanie ze wszystkich użytych metod laboratoryjnych.",
      "M.in. imię, nazwisko, nazwę uczelni wyższej zatrudniającej biegłego, oświadczenie o odpowiedzialności karnej oraz ostateczną rekomendację dla sądu dotyczącą wymiaru kary.",
      "M.in. stanowisko zawodowe biegłego, szczegółowy odpis protokołu przesłuchania świadków, na których biegły oparł swoje wnioski, oraz załącznik z cyfrową kopią całych akt sprawy."
    ],
    "correct": 0
  },
  {
    "question": "893. Jakie czynności procesowe może podjąć organ (prokurator lub sąd) w sytuacji, gdy dostarczona opinia biegłego jest niepełna, niejasna lub zachodzi sprzeczność w samej opinii (art. 201 KPK)?",
    "answers": [
      "Można wezwać ponownie tych samych biegłych do uzupełnienia opinii lub powołać innych biegłych.",
      "Organ ma bezwzględny obowiązek natychmiastowego powołania wyłącznie innych biegłych, odrzucając pierwszą opinię z urzędu w całości.",
      "Sąd z urzędu samodzielnie dokonuje merytorycznej korekty wniosków biegłego w uzasadnieniu wyroku, opierając się na wiedzy powszechnej i zasadach logiki.",
      "Organ procesowy zwraca opinię biegłemu wraz z wezwaniem do zapłaty kary porządkowej, nakazując mu w terminie zawitym zmianę wniosków końcowych na korzyść strony pokrzywdzonej."
    ],
    "correct": 0
  },
  {
    "question": "894. Jaka jest żelazna zasada KPK (art. 202 § 1) dotycząca powoływania biegłych w celu wydania opinii o stanie zdrowia psychicznego oskarżonego?",
    "answers": [
      "W celu wydania opinii o stanie zdrowia psychicznego oskarżonego sąd, a w postępowaniu przygotowawczym prokurator, powołuje co najmniej dwóch biegłych lekarzy psychiatrów.",
      "W celu wydania takiej opinii sąd lub prokurator powołuje jednego biegłego lekarza psychiatrę oraz obligatoryjnie jednego dyplomowanego psychologa klinicznego.",
      "Stan zdrowia psychicznego oskarżonego opiniuje zawsze zespół składający się z trzech biegłych: dwóch psychiatrów i jednego seksuologa, jeżeli czyn ma podłoże przemocowe.",
      "Oceny stanu poczytalności w chwili czynu dokonuje jeden biegły psychiatra powołany z zamkniętej listy Instytutu Ekspertyz Sądowych."
    ],
    "correct": 0
  },
  {
    "question": "895. Jak procedura karna uregulowała kwestię przymusowej obserwacji oskarżonego w zakładzie leczniczym (psychiatrycznym), jeśli samo badanie u biegłych okazało się niewystarczające (art. 203 KPK)?",
    "answers": [
      "O potrzebie obserwacji orzeka sąd na wniosek biegłych; obserwacja ta nie powinna trwać dłużej niż 4 tygodnie, z możliwością jej przedłużenia na określony czas, nieprzekraczający łącznie 8 tygodni.",
      "O potrzebie obserwacji decyduje w śledztwie samodzielnie prokurator; obserwacja nie może jednak przekroczyć sztywnych 6 tygodni.",
      "Sąd orzeka obserwację psychiatryczną wyłącznie na wniosek obrońcy oskarżonego, a jej czas trwania jest nielimitowany i zależy od wytycznych ordynatora oddziału.",
      "O potrzebie obserwacji w zakładzie leczniczym orzeka sąd, jednak maksymalny czas takiego odosobnienia nie może nigdy przekroczyć 14 dni roboczych."
    ],
    "correct": 0
  },
  {
    "question": "896. W jaki sposób prawo karne traktuje wydanie opinii przez instytucję naukową lub specjalistyczną, a nie przez imiennie powołanego biegłego (art. 193 § 2 KPK)?",
    "answers": [
      "O wydanie opinii można zwrócić się do instytucji naukowej lub specjalistycznej; w takim wypadku to instytucja wskazuje osoby, które przeprowadziły badanie i wydały opinię.",
      "O wydanie opinii można poprosić instytucję naukową tylko w sprawach o zbrodnie, przy czym odpowiedzialność karną za treść opinii ponosi osobiście i wyłącznie rektor uczelni.",
      "Instytucja naukowa po sporządzeniu opinii nie ma obowiązku ujawniania nazwisk laborantów ani badaczy, oznaczając dokument jedynie pieczęcią nagłówkową i podpisem dyrektora.",
      "Zwrócenie się o opinię do instytucji jest niedopuszczalne w fazie postępowania przygotowawczego, z uwagi na przedłużające się procedury administracyjne i koszty Skarbu Państwa."
    ],
    "correct": 0
  },
  {
    "question": "897. Jaką szczególną regułę ochronną przewiduje KPK (art. 208) przy przeprowadzaniu oględzin lub badań ciała oskarżonego albo pokrzywdzonego?",
    "answers": [
      "Oględzin lub badań ciała, które mogą wywołać uczucie wstydu, powinna dokonać osoba tej samej płci, chyba że łączą się z tym szczególne trudności; inne osoby innej płci mogą być obecne tylko w razie konieczności.",
      "Oględzin lub badań ciała mogących wywołać uczucie wstydu dokonuje zawsze bezwzględnie osoba tej samej płci; obecność osób płci przeciwnej jest zakazana pod rygorem nieważności dowodu.",
      "Przepisy KPK nakazują, aby oględzin ciała oskarżonego dokonywali funkcjonariusze Policji, podczas gdy badanie pokrzywdzonego jest zastrzeżone wyłącznie dla uprawnionego personelu medycznego.",
      "Oględziny intymne mogą być przeprowadzone przez osobę innej płci pod warunkiem uzyskania pisemnej zgody badanego, sporządzonej w obecności obrońcy lub pełnomocnika."
    ],
    "correct": 0
  },
  {
    "question": "898. Jaka jest zasada przeprowadzania oględzin i otwarcia zwłok (autopsji) w sprawach z podejrzeniem przestępnego spowodowania śmierci (art. 209 KPK)?",
    "answers": [
      "Oględzin i otwarcia zwłok dokonuje biegły lekarz, w miarę możności z zakresu medycyny sądowej, w obecności prokuratora albo sądu.",
      "Oględzin i otwarcia zwłok dokonuje samodzielnie biegły lekarz anatomopatolog, sporządzając z tej czynności protokół, który w terminie 7 dni doręcza prokuratorowi prowadzącemu śledztwo.",
      "Oględzin zewnętrznych zwłok na miejscu ujawnienia dokonuje zawsze policyjny technik kryminalistyki, a fizycznego otwarcia zwłok w prosektorium dokonuje prokurator asystowany przez lekarza.",
      "Oględzin i otwarcia zwłok dokonuje zespół co najmniej trzech lekarzy, w tym obligatoryjnie jednego toksykologa, w obecności naczelnika wydziału dochodzeniowo-śledczego komendy wojewódzkiej Policji."
    ],
    "correct": 0
  },
  {
    "question": "899. Jakie kroki KPK (art. 209 § 4) nakazuje podjąć w przypadku, gdy podczas oględzin i otwarcia zwłok zachodzi uzasadnione podejrzenie otrucia (przestępnego strucia)?",
    "answers": [
      "Zabezpiecza się krew i narządy wewnętrzne do badań toksykologicznych, a same badania przeprowadza instytut badawczy lub inna specjalistyczna instytucja.",
      "Zabezpiecza się próbki żołądka, a badanie musi zostać wykonane niezwłocznie i wyłącznie przez państwową stację sanitarno-epidemiologiczną (Sanepid).",
      "Wstrzymuje się dalsze otwarcie zwłok do czasu przybycia na miejsce powołanego biegłego z zakresu chemii organicznej, by pobrał próbki pod nadzorem sędziego.",
      "Lekarz dokonujący otwarcia samodzielnie przeprowadza wszystkie niezbędne próby chemiczne w prosektorium, wpisując ich jednoznaczny wynik do końcowego protokołu sekcji."
    ],
    "correct": 0
  },
  {
    "question": "900. Czy w ramach tzw. dochodzenia w niezbędnym zakresie, jeszcze przed wydaniem postanowienia o wszczęciu postępowania, Policja może przeprowadzić dowód z oględzin i eksperymentu procesowego (art. 308 KPK)?",
    "answers": [
      "Tak, w wypadkach niecierpiących zwłoki Policja może w granicach koniecznych dla zabezpieczenia śladów przeprowadzić m.in. oględziny, w tym także oględziny zwłok i eksperyment procesowy, przed formalnym wydaniem postanowienia o wszczęciu śledztwa.",
      "Nie, przed formalnym i prawomocnym wszczęciem śledztwa Policja może jedynie legitymować osoby oraz dokonywać krótkotrwałego zatrzymania prewencyjnego, ale ma absolutny zakaz wykonywania czynności dowodowych.",
      "Tak, jednak wyłącznie w zakresie oględzin miejsca zdarzenia; eksperyment procesowy jest czynnością zarezerwowaną w prawie polskim dla późniejszego etapu postępowania, po przedstawieniu zarzutów.",
      "Tak, pod warunkiem uzyskania natychmiastowej, chociażby telefonicznej, zgody prokuratora dyżurnego, co musi zostać odnotowane w odpowiednim protokole w rubryce załączników."
    ],
    "correct": 0
  },
  {
    "question": "901. W kontekście eksperymentu procesowego (art. 211 KPK) – czy oskarżony/podejrzany ma bezwzględny obowiązek aktywnego i czynnego brania udziału w rekonstrukcji zdarzenia (odgrywania ról)?",
    "answers": [
      "Nie, oskarżony nie ma prawnego obowiązku aktywnego uczestniczenia w eksperymencie procesowym z uwagi na naczelną zasadę prawa do niedostarczania dowodów przeciwko sobie (nemo se ipsum accusare tenetur).",
      "Tak, oskarżony musi aktywnie odtworzyć przebieg zdarzenia, jeżeli wymaga tego zasada dochodzenia do prawdy materialnej; odmowa udziału traktowana jest jako utrudnianie postępowania z art. 239 KK.",
      "Nie, chyba że prokurator skieruje do sądu wniosek o zastosowanie wobec podejrzanego środków przymusu bezpośredniego celem wymuszenia jego fizycznego udziału w wizji lokalnej.",
      "Tak, jednak obowiązek ten dotyczy wyłącznie eksperymentów prowadzonych na etapie rozprawy sądowej; w trakcie dochodzenia oskarżony może zachować bierność."
    ],
    "correct": 0
  },
  {
    "question": "902. Jakie fundamentalne ograniczenie bezpieczeństwa przewiduje KPK w związku z przeprowadzaniem eksperymentu procesowego?",
    "answers": [
      "Przeprowadzenie eksperymentu nie może zagrażać życiu lub zdrowiu jego uczestników ani grozić nieuzasadnioną szkodą materialną.",
      "Przeprowadzenie eksperymentu nie może obciążać finansowo Skarbu Państwa powyżej limitu przewidzianego rozporządzeniem Ministra Sprawiedliwości w danej kategorii przestępstw.",
      "Przeprowadzenie eksperymentu nie może ingerować w mir domowy osób postronnych bez ich pisemnej zgody, nawet w przypadku posiadania przez organ nakazu przeszukania.",
      "Przeprowadzenie eksperymentu nie może trwać dłużej niż 12 godzin i nie może być realizowane w porze nocnej (między godziną 22:00 a 6:00)."
    ],
    "correct": 0
  },
  {
    "question": "903. W jakich przypadkach organ procesowy ma obowiązek (obligatoryjnie) zarządzić przeprowadzenie wywiadu środowiskowego o oskarżonym (art. 214 § 2 KPK)?",
    "answers": [
      "Wywiad środowiskowy przeprowadza się obowiązkowo w sprawach o zbrodnie, a także wobec oskarżonego, który w chwili popełnienia czynu nie ukończył 21 lat, jeżeli zarzucono mu umyślne przestępstwo przeciwko życiu.",
      "Wywiad środowiskowy przeprowadza się obowiązkowo w każdej sprawie, w której prokurator planuje skierować akt oskarżenia domagający się kary wyższej niż 3 lata pozbawienia wolności.",
      "Wywiad środowiskowy przeprowadza się obowiązkowo za każdym razem, gdy pokrzywdzony lub oskarżony oświadczą przed sądem, że ich obecny konflikt ma głębokie podłoże sąsiedzkie i rodzinne.",
      "Wywiad środowiskowy zarządza się obligatoryjnie tylko wobec sprawców występków o charakterze chuligańskim oraz recydywistów w rozumieniu przepisów Kodeksu karnego."
    ],
    "correct": 0
  },
  {
    "question": "904. Kto z zasady, według procedury ujętej w art. 214 § 1 KPK, jest podmiotem uprawnionym do przeprowadzenia wywiadu środowiskowego?",
    "answers": [
      "Wywiad środowiskowy przeprowadza kurator sądowy lub inny podmiot uprawniony, a w szczególnie uzasadnionych wypadkach Policja na żądanie sądu lub prokuratora.",
      "Wywiad środowiskowy przeprowadza samodzielnie oficer dzielnicowy właściwy dla miejsca stałego zameldowania oskarżonego, dokumentując to wyłącznie w formie notatki urzędowej.",
      "Wywiad środowiskowy przeprowadza wyłącznie i zawsze zawodowy kurator sądowy; Policja nie ma w polskim systemie prawnym żadnych kompetencji do badania środowiska życia sprawcy.",
      "Wywiad środowiskowy przeprowadza specjalnie powołany zespół złożony z psychologa, pracownika opieki społecznej oraz prokuratora referenta z pominięciem funkcjonariuszy Policji."
    ],
    "correct": 0
  },
  {
    "question": "905. Jaki jest status procesowy osób, z którymi przeprowadzający wywiad środowiskowy kurator lub policjant rozmawiał w celu pozyskania informacji o podejrzanym (art. 214 § 6 KPK)?",
    "answers": [
      "Osoby, które dostarczyły informacji w ramach przeprowadzonego wywiadu środowiskowego, mogą być w razie potrzeby przesłuchane w charakterze świadków w toku dalszego postępowania.",
      "Rozmówcy ci są traktowani wyłącznie jako tajni informatorzy (osobowe źródła informacji) i w celu ochrony przed oskarżonym nie wolno ich nigdy powoływać na oficjalnych świadków procesu.",
      "Z mocy prawa osoby te automatycznie zyskują status oskarżyciela posiłkowego, jeżeli przekazane przez nie informacje bezpośrednio przyczynią się do skazania sąsiada.",
      "Udzielenie wywiadu nakłada na te osoby prawny obowiązek zatajenia faktu rozmowy z kuratorem; ich oficjalne przesłuchanie jest zabronione, ponieważ wywiad ma charakter dowodu poszlakowego."
    ],
    "correct": 0
  },
  {
    "question": "906. Czym skutkuje uchybienie tzw. terminowi zawitemu (art. 122 § 1 KPK)?",
    "answers": [
      "Czynność procesowa dokonana po upływie terminu zawitego jest bezskuteczna, chyba że ustawa stanowi inaczej.",
      "Czynność procesowa dokonana po upływie terminu zawitego jest skuteczna, jednakże wnosi obligatoryjną karę porządkową nałożoną na stronę spóźnioną.",
      "Czynność procesowa dokonana po terminie zawitym nie powoduje żadnych negatywnych skutków prawnych dla samego oskarżonego, lecz skutkuje konsekwencjami dyscyplinarnymi dla prokuratora.",
      "Przekroczenie terminu zawitego automatycznie obliguje sąd orzekający do wydania prawomocnego wyroku częściowego na niekorzyść strony uchybiającej, zmuszając do zapłaty nawiązki."
    ],
    "correct": 0
  },
  {
    "question": "907. Które terminy w KPK są ściśle klasyfikowane i uznawane jako terminy zawite (art. 122 § 2 KPK)?",
    "answers": [
      "Terminami zawitymi są wyłącznie terminy do wnoszenia środków zaskarżenia (np. apelacji, zażalenia) oraz inne terminy, które ustawa wprost i wyraźnie określa jako zawite.",
      "Terminami zawitymi są wszystkie terminy przewidziane w procedurze dla oskarżyciela publicznego, a dla obrońcy są one zawsze terminami jedynie instrukcyjnymi (orientacyjnymi).",
      "Terminami zawitymi są terminy określające ramy trwania śledztwa (np. 3 miesiące) i dochodzenia (np. 2 miesiące) prowadzonego przez organy ścigania.",
      "W polskim procesie karnym terminy zawite występują wyłącznie przy oznaczaniu czasu, w jakim świadek musi złożyć wniosek o zwrot kosztów dojazdu do jednostki policji."
    ],
    "correct": 0
  },
  {
    "question": "908. Jaką drogę proceduralną przewiduje KPK na \"ratowanie\" niedotrzymanego terminu zawitego (przywrócenie terminu - art. 126 § 1 KPK)?",
    "answers": [
      "Jeżeli niedotrzymanie terminu zawitego nastąpiło z przyczyn od strony niezależnych, strona w zawitym terminie 7 dni od ustania przeszkody może zgłosić wniosek o przywrócenie terminu.",
      "Jeżeli strona spóźni się z czynnością z uwagi na roztargnienie własnego adwokata, sąd przywraca termin z urzędu na podstawie ogólnej klauzuli sprawiedliwości społecznej.",
      "Jeżeli strona usprawiedliwi swoją nieobecność zwolnieniem lekarskim z datą wsteczną, termin zawity zostaje automatycznie anulowany i jego bieg rozpoczyna się od nowa, od zera.",
      "Niedotrzymany wniosek lub apelację po terminie zawitym składa się bezpośrednio do Ministra Sprawiedliwości z tzw. skargą na przewlekłość własną, w nieprzekraczalnym czasie 14 dni."
    ],
    "correct": 0
  },
  {
    "question": "909. Jak, zgodnie z art. 123 § 1 KPK, oblicza się bieg terminu określonego w dniach?",
    "answers": [
      "Do biegu terminu nie wlicza się dnia, w którym nastąpiło zdarzenie rodzące termin (np. dnia doręczenia wyroku); termin zaczyna fizycznie biec od dnia następnego.",
      "Do biegu terminu wlicza się dzień, w którym nastąpiło zdarzenie, pod warunkiem, że potwierdzenie odbioru dokumentu zostało podpisane przed godziną 12:00.",
      "Bieg terminu liczy się dokładnie co do minuty, obejmując moment faktycznego zapoznania się oskarżonego z treścią pisma lub wniesienia przesyłki przez listonosza.",
      "Do biegu terminu dolicza się dodatkowy, ustawowy 1 dzień \"kompensacyjny\", jeżeli zdarzenie rodzące termin miało miejsce w urzędzie pocztowym w innej miejscowości."
    ],
    "correct": 0
  },
  {
    "question": "910. Co dzieje się, gdy koniec ustawowego terminu przypada na dzień uznany za wolny od pracy albo na sobotę (art. 123 § 3 KPK)?",
    "answers": [
      "Jeżeli koniec terminu przypada na dzień uznany w ustawie za wolny od pracy lub na sobotę, czynność można skutecznie wykonać następnego dnia, który nie jest dniem wolnym od pracy ani sobotą.",
      "Jeżeli koniec terminu przypada na weekend, termin ten ulega zawsze bezpowrotnemu i automatycznemu przedłużeniu o kolejne 7 dni kalendarzowych na rzecz strony obarczonej obowiązkiem.",
      "Przypadanie końca terminu na sobotę lub święto obliguje organ prowadzący postępowanie do zorganizowania dyżuru w celu formalnego przyjęcia ewentualnej dokumentacji od stron.",
      "Koniec terminu oznaczony na święto sprawia, że strona musi nadać pismo bezwzględnie w przeddzień święta, gdyż ustawa nie pozwala na przedłużanie ostatecznego upływu terminu."
    ],
    "correct": 0
  },
  {
    "question": "911. Jaka jest charakterystyka i dogmatyczna rola tzw. terminów instrukcyjnych w prawie karnym procesowym?",
    "answers": [
      "Są to terminy wyznaczające czas na dokonanie czynności przez organy procesowe (np. ukończenie śledztwa); ich niedotrzymanie nie pozbawia czynności skuteczności prawnej, ale może rodzić odpowiedzialność służbową.",
      "Są to terminy stosowane wyłącznie dla zabezpieczenia roszczeń finansowych Skarbu Państwa w ramach powództw cywilnych wytaczanych równolegle ze sprawami karnymi.",
      "Są to terminy kierowane wyłącznie do oskarżonych, pełniące funkcję pouczenia, których jednak przekroczenie skutkuje obligatoryjnym zastosowaniem tymczasowego aresztowania.",
      "Są to terminy, do których zastosowanie mają przepisy ścisłej prekluzji, powodujące, że decyzja prokuratora wydana dzień po terminie instrukcyjnym staje się od razu wyrokiem uniewinniającym."
    ],
    "correct": 0
  },
  {
    "question": "912. Co, zgodnie z art. 413 § 1 KPK, powinien obligatoryjnie zawierać w swojej treści każdy wyrok sądu karnego?",
    "answers": [
      "M.in. oznaczenie sądu, sędziów, prokuratora, datę i miejsce rozpoznania sprawy, imię, nazwisko oraz inne dane oskarżonego, opis i kwalifikację prawną zarzucanego czynu oraz ostateczne rozstrzygnięcie sądu.",
      "M.in. oznaczenie sądu, dokładny kosztorys obrony z wyboru, imię i nazwisko pokrzywdzonego, opis dowodów odrzuconych podczas procesu oraz osobiste adnotacje ławników o stanie sprawy.",
      "M.in. pieczęć okrągłą sądu apelacyjnego, pełną i jawną listę wszystkich świadków przesłuchanych na rozprawie głównej oraz pouczenie o prawach i obowiązkach na czas odbywania kary.",
      "M.in. dane personalne sędziów, zgodę prokuratora nadzorującego na ogłoszenie wyroku, opis linii obrony oskarżonego oraz wyrok skazujący na co najmniej karę ograniczenia wolności."
    ],
    "correct": 0
  },
  {
    "question": "913. Jakie specyficzne elementy musi dodatkowo zawierać wyrok skazujący (zgodnie z art. 413 § 2 KPK)?",
    "answers": [
      "Dokładne określenie przypisanego oskarżonemu czynu oraz jego kwalifikację prawną, a także rozstrzygnięcie co do kary i środków karnych, środków kompensacyjnych i przepadku.",
      "Kwalifikację prawną przypisanego czynu oraz precyzyjnie opisane motywy psychologiczne, jakimi kierował się sprawca w momencie jego popełniania.",
      "Decyzję o nałożeniu kary dyscyplinarnej na ewentualnych opornych świadków oraz szczegółowy harmonogram płatności kosztów procesowych.",
      "Pisemną aprobatę obrońcy oskarżonego potwierdzającą odbiór wyroku, jak również rozstrzygnięcie dotyczące trybu zatarcia skazania w Krajowym Rejestrze Karnym."
    ],
    "correct": 0
  },
  {
    "question": "914. Co robi organ procesowy w sytuacji, gdy w wyroku popełniono oczywistą omyłkę pisarską lub rachunkową (art. 105 KPK)?",
    "answers": [
      "Oczywiste omyłki pisarskie i rachunkowe oraz w obliczeniu terminów w orzeczeniu można sprostować w każdym czasie z urzędu lub na wniosek stron.",
      "Wyrok zawierający omyłkę pisarską staje się z mocy prawa nieważny i sąd musi niezwłocznie wyznaczyć nowy termin rozprawy od nowa, by wydać orzeczenie wolne od wad.",
      "Omyłkę pisarską można sprostować wyłącznie na pisemny wniosek prokuratora w terminie zawitym 3 dni od fizycznego ogłoszenia wyroku na sali rozpraw.",
      "Sprostowania dokonuje obligatoryjnie sąd wyższej instancji w drodze decyzji administracyjnej, pobierając od sądu błądzącego opłatę manipulacyjną."
    ],
    "correct": 0
  },
  {
    "question": "915. W jakim terminie i w jakiej formie strona może skutecznie złożyć wniosek o sporządzenie na piśmie i doręczenie uzasadnienia wyroku (art. 422 § 1 KPK)?",
    "answers": [
      "Wniosek składa się na piśmie w terminie zawitym 7 dni od daty ogłoszenia wyroku.",
      "Wniosek składa się ustnie do protokołu rozprawy zaraz po ogłoszeniu wyroku, nie później jednak niż w terminie zawitym 14 dni.",
      "Wniosek składa się wyłącznie w formie aktu notarialnego w terminie instrukcyjnym 7 dni od dnia uprawomocnienia się rozstrzygnięcia.",
      "Wniosek składa się na piśmie w terminie zawitym 14 dni od momentu doręczenia oskarżonemu wyciągu ze skróconym wyrokiem."
    ],
    "correct": 0
  },
  {
    "question": "916. Jaki jest ustawowy, instrukcyjny termin dla sądu na sporządzenie pisemnego uzasadnienia wyroku (art. 423 § 1 KPK)?",
    "answers": [
      "Uzasadnienie powinno być sporządzone w ciągu 14 dni od daty wpływu wniosku, a w sprawie zawiłej lub z innych ważnych przyczyn prezes sądu może przedłużyć ten termin.",
      "Uzasadnienie powinno być sporządzone w ciągu 30 dni od daty zakończenia przewodu sądowego, niezależnie od daty wpływu stosownego wniosku od stron.",
      "Sąd ma bezwzględny i sztywny termin 7 dni na sporządzenie uzasadnienia, pod rygorem odpowiedzialności dyscyplinarnej przed Krajową Radą Sądownictwa.",
      "Uzasadnienie sporządza się do 14 dni, jednak tylko w sprawach o zbrodnie; w sprawach o występki sąd może odmówić jego sporządzenia ze względów ekonomicznych."
    ],
    "correct": 0
  },
  {
    "question": "917. Co, z punktu widzenia dogmatyki prawa procesowego (art. 424 § 1 KPK), musi precyzyjnie zawierać pisemne uzasadnienie wyroku?",
    "answers": [
      "Wskazanie, jakie fakty sąd uznał za udowodnione lub nieudowodnione, na jakich oparł się dowodach i dlaczego nie uznał dowodów przeciwnych, oraz wyjaśnienie podstawy prawnej wyroku.",
      "Opis pełnego procesu myślowego sędziów wraz z ich prywatnymi opiniami na temat poziomu moralnego oskarżonego, podpartymi literaturą socjologiczną.",
      "Wskazanie wyłącznie tych dowodów, na podstawie których sąd skazał oskarżonego, całkowicie pomijając dowody wniesione przez obrońcę, które uznano za niewiarygodne.",
      "Zbiór ogólnikowych i powszechnie akceptowanych fraz prawniczych bez odnoszenia się do szczegółowych zeznań konkretnych świadków występujących w danej sprawie."
    ],
    "correct": 0
  },
  {
    "question": "918. Czy sąd może ograniczyć zakres sporządzanego uzasadnienia wyroku?",
    "answers": [
      "Tak, wniosek o uzasadnienie wyroku może dotyczyć całości orzeczenia albo jedynie niektórych czynów, albo rozstrzygnięcia o karze czy innych skutkach prawnych, a sąd sporządza uzasadnienie w żądanym zakresie.",
      "Nie, uzasadnienie wyroku w polskim procesie karnym musi zawsze stanowić spójną i niepodzielną całość, odnoszącą się bezwzględnie do każdego punktu aktu oskarżenia.",
      "Tak, jednak sąd może to uczynić wyłącznie za pisemną zgodą Prokuratora Krajowego w sprawach o szczególnej wadze dla bezpieczeństwa wewnętrznego państwa.",
      "Tak, ograniczenie to następuje obligatoryjnie w każdej sprawie, w której sprawca przyznał się do winy – uzasadnia się wówczas jedynie wybór instytucji probacyjnej (np. zawieszenia)."
    ],
    "correct": 0
  },
  {
    "question": "919. Jaka jest ogólna zasada dotycząca tzw. gravamen, czyli interesu prawnego w zaskarżeniu orzeczenia (art. 425 § 3 KPK)?",
    "answers": [
      "Środek odwoławczy można wnieść jedynie na korzyść strony, na której niekorzyść wydano orzeczenie; wyjątkowo oskarżyciel publiczny może wnieść środek także na korzyść oskarżonego.",
      "Środek odwoławczy przysługuje bezwzględnie każdej stronie niezależnie od tego, czy zaskarżane orzeczenie w jakikolwiek sposób wpłynęło na jej bezpośrednie prawa lub obowiązki.",
      "Oskarżyciel posiłkowy (pokrzywdzony) może wnieść środek odwoławczy na korzyść oskarżonego, jeśli uzna po rozprawie, że wyrok sądu był jednak rażąco zbyt surowy i niesprawiedliwy.",
      "Oskarżony może wnieść apelację na własną niekorzyść, domagając się dobrowolnie podwyższenia kary w celu przyspieszenia zatarcia skazania."
    ],
    "correct": 0
  },
  {
    "question": "920. Jaki środek odwoławczy i w jakim terminie przysługuje od wydanego przez sąd pierwszej instancji wyroku (art. 444 i 445 KPK)?",
    "answers": [
      "Przysługuje apelacja, którą wnosi się na piśmie do sądu, który wydał zaskarżony wyrok, w terminie zawitym 14 dni od daty doręczenia wyroku z uzasadnieniem.",
      "Przysługuje zażalenie, które wnosi się drogą elektroniczną w terminie 7 dni bezpośrednio do sądu odwoławczego (Sądu Apelacyjnego lub Okręgowego).",
      "Przysługuje sprzeciw od wyroku, wnoszony ustnie do protokołu w terminie 14 dni, po uprzednim wpłaceniu ustawowej kaucji na konto depozytowe sądu.",
      "Przysługuje apelacja, którą wnosi się bezpośrednio do sądu drugiej instancji w terminie instrukcyjnym 30 dni od fizycznego ogłoszenia wyroku na sali rozpraw."
    ],
    "correct": 0
  },
  {
    "question": "921. Od jakich specyficznych orzeczeń procesowych w procedurze karnej przysługuje \"zażalenie\" (art. 459 § 1 i 2 KPK)?",
    "answers": [
      "Zażalenie przysługuje na postanowienia sądu zamykające drogę do wydania wyroku, chyba że ustawa stanowi inaczej, oraz m.in. na postanowienia co do środka zabezpieczającego.",
      "Zażalenie przysługuje od każdego prawomocnego wyroku sądu pierwszej instancji, jeśli wymierzona nim kara nie przekracza 1 roku pozbawienia wolności.",
      "Zażalenie przysługuje wyłącznie na ostateczną decyzję prokuratora o powołaniu instytucji państwowej do wydania opinii w charakterze biegłego.",
      "Zażalenie służy jako nadzwyczajny środek zaskarżenia wyłącznie na prawomocne wyroki uniewinniające wydane przez Sąd Najwyższy."
    ],
    "correct": 0
  },
  {
    "question": "922. W jakim terminie i do jakiego organu wnosi się co do zasady zażalenie na postanowienie w postępowaniu karnym (art. 460 KPK)?",
    "answers": [
      "Zażalenie wnosi się na piśmie do organu, który wydał zaskarżone postanowienie, w terminie zawitym 7 dni od daty ogłoszenia postanowienia (lub doręczenia, jeśli ustawa tak nakazuje).",
      "Zażalenie wnosi się bezpośrednio do sądu apelacyjnego w terminie zawitym 14 dni od momentu wydania spornej decyzji podczas rozprawy.",
      "Zażalenie składa się zawsze w formie ustnej do protokołu na posiedzeniu niejawnym w nieprzekraczalnym terminie 3 dni od zaistnienia uchybienia.",
      "Zażalenie wnosi się do prezesa sądu rejonowego w luźnym terminie instrukcyjnym do 30 dni od otrzymania ostatecznego aktu oskarżenia."
    ],
    "correct": 0
  },
  {
    "question": "923. Kto jest uprawniony do wniesienia apelacji od wyroku sądu rejonowego?",
    "answers": [
      "Strony postępowania (w tym oskarżyciel publiczny i oskarżony), a także pokrzywdzony – ale tylko w specyficznym przypadku wyroku warunkowo umarzającego postępowanie wydanego na posiedzeniu.",
      "Wyłącznie i bezwzględnie tylko oskarżyciel publiczny; oskarżonemu w sądzie rejonowym przysługuje jedynie prawo do wniesienia zażalenia na wymiar kary pozbawienia wolności.",
      "Każdy obywatel będący obserwatorem na sali rozpraw, o ile wykaże naruszenie dobra ogólnospołecznego i wpłaci wpis stosunkowy na rzecz sądu.",
      "Obrońca oskarżonego we własnym imieniu i wbrew wyłącznej woli swojego klienta, pod warunkiem że uznaje wydany wyrok za rażąco krzywdzący."
    ],
    "correct": 0
  },
  {
    "question": "924. Na czym polega w postępowaniu odwoławczym zakaz reformationis in peius (zakaz pogarszania sytuacji oskarżonego) wynikający z art. 434 § 1 KPK?",
    "answers": [
      "Sąd odwoławczy może orzec na niekorzyść oskarżonego tylko wtedy, gdy wniesiono na jego niekorzyść środek odwoławczy (np. zrobił to prokurator), i to tylko w granicach zaskarżenia.",
      "Jeżeli apelację wniósł wyłącznie sam oskarżony, sąd odwoławczy zachowuje pełne prawo do dowolnego podwyższenia kary z urzędu, jeśli dopatrzy się nowych okoliczności obciążających.",
      "Zakaz ten uniemożliwia prokuratorowi składanie jakichkolwiek środków odwoławczych na niekorzyść oskarżonego, by chronić zasadę domniemania niewinności nawet po wyroku skazującym.",
      "Sąd odwoławczy nie może zmienić kwalifikacji prawnej czynu przypisanego oskarżonemu, niezależnie od tego, czy wpływa to na jego korzyść, czy niekorzyść."
    ],
    "correct": 0
  },
  {
    "question": "925. Jakie mogą być prawne, merytoryczne podstawy odwoławcze przy wnoszeniu apelacji (zwane potocznie względnymi przyczynami odwoławczymi z art. 438 KPK)?",
    "answers": [
      "Obraza przepisów prawa materialnego, obraza przepisów postępowania o istotnym wpływie na orzeczenie, błąd w ustaleniach faktycznych przyjętych za podstawę orzeczenia lub rażąca niewspółmierność kary.",
      "Niezadowolenie oskarżonego z treści wyroku, ujawnienie po rozprawie nowych dowodów przez media oraz zły i pogarszający się stan zdrowia członków rodziny oskarżonego.",
      "Brak zgody pokrzywdzonego na wymiar kary, opieszałość sądu pierwszej instancji, a także błędne podsumowanie akt sprawy w prokuratorskiej mowie końcowej.",
      "Przekroczenie terminu instrukcyjnego sporządzenia uzasadnienia, brak odczytania protokołów z dochodzenia policyjnego oraz wyłącznie obraza przepisów postępowania bez wpływu na wyrok."
    ],
    "correct": 0
  },
  {
    "question": "926. Czym na gruncie procedury karnej (art. 439 § 1 KPK) są tzw. Bezwzględne Przyczyny Odwoławcze (BPO)?",
    "answers": [
      "Są to tak rażące i fundamentalne uchybienia procesowe, które sąd odwoławczy uwzględnia z urzędu niezależnie od granic zaskarżenia w apelacji, a ich wystąpienie powoduje obligatoryjne uchylenie zaskarżonego orzeczenia.",
      "Są to błędy popełnione przez prokuratora w fazie śledztwa, które oskarżony musi bezwzględnie udowodnić i podnieść we własnej apelacji, inaczej ulegają one przedawnieniu.",
      "Są to wyłączne podstawy do wniesienia kasacji do Sądu Najwyższego; sąd apelacyjny nie ma uprawnień do badania BPO na etapie standardowego zaskarżenia v trybie drugiej instancji.",
      "Sąd to uchybienia rachunkowe polegające na niepoprawnym wyliczeniu stawek grzywny, które sąd koryguje na posiedzeniu i tym samym utrzymuje prawomocny wyrok w mocy."
    ],
    "correct": 0
  },
  {
    "question": "927. Która z poniższych i bardzo konkretnych sytuacji stanowi ustawową Bezwzględną Przyczynę Odwoławczą (BPO)?",
    "answers": [
      "W wydaniu orzeczenia brała udział osoba nieuprawniona, niezdolna do orzekania lub podlegająca wyłączeniu z mocy prawa (tzw. zasada iudex inhabilis).",
      "Sąd pierwszej instancji bezzasadnie oddalił wniosek dowodowy oskarżonego dotyczący przesłuchania świadka ze słyszenia, naruszając prawo do obrony.",
      "Sędzia przewodniczący spóźnił się o ponad dwie godziny na ogłoszenie wyroku bez podania ważnej i usprawiedliwionej przyczyny administracyjnej.",
      "Akt oskarżenia nie posiadał prawidłowego numeru ewidencyjnego nadanego z policyjnego systemu informatycznego KSIP w odpowiednim formacie."
    ],
    "correct": 0
  },
  {
    "question": "928. Czy uchybienie właściwości sądu (rzeczowej lub miejscowej) może stanowić Bezwzględną Przyczynę Odwoławczą?",
    "answers": [
      "Tak, występuje ona obligatoryjnie, jeżeli sąd powszechny orzekł w sprawie należącej do właściwości sądu szczególnego (np. wojskowego) albo sąd niższego rzędu orzekł w sprawie należącej do właściwości sądu wyższego rzędu (np. Sąd Rejonowy zamiast Okręgowego).",
      "Nie, kwestie właściwości rzędowej i miejscowej mają charakter wyłącznie organizacyjny i techniczny, a ich naruszenie nigdy nie obala powagi wydanego przez sąd państwowy orzeczenia.",
      "Tak, jednak wyłącznie wtedy, gdy Sąd Okręgowy orzekł omyłkowo w drobnej sprawie o występek, która to sprawa bezsprzecznie należała do właściwości Sądu Rejonowego.",
      "Tak, ale dotyczy to tylko naruszenia reguł właściwości miejscowej (np. orzekał sąd w Krakowie zamiast w Warszawie), co jest uchybieniem najpoważniejszym dla BPO."
    ],
    "correct": 0
  },
  {
    "question": "929. Jakie uchybienie związane stricte z ochroną prawa do obrony oskarżonego stanowi na mocy art. 439 KPK bezwzględną przyczynę odwoławczą?",
    "answers": [
      "Oskarżony w postępowaniu sądowym nie miał obrońcy w wypadkach określonych w ustawie (tzw. obrona obligatoryjna) lub obrońca fizycznie nie brał udziału w czynnościach, w których jego udział był ustawowo obowiązkowy.",
      "Oskarżony po ogłoszeniu wyroku skazującego nie zdążył skonsultować się w pokoju narad ze swoim obrońcą z urzędu w celu ustalenia terminu zapłaty kosztów apelacyjnych.",
      "Sąd oddalił wniosek oskarżonego o wezwanie na salę rozpraw drugiego, rezerwowego obrońcy, mimo iż oskarżony opłacił go z góry ze środków prywatnych.",
      "Obrońca oskarżonego odmówił wygłoszenia mowy końcowej ze względu na wyraźny konflikt interesów odkryty w ostatniej minucie rozprawy głównej."
    ],
    "correct": 0
  },
  {
    "question": "930. Jak reaguje i postępuje sąd odwoławczy w sytuacji prawomocnego stwierdzenia w aktach uchybienia w postaci Bezwzględnej Przyczyny Odwoławczej (BPO)?",
    "answers": [
      "Sąd odwoławczy, najczęściej na posiedzeniu i niezależnie od argumentów samej apelacji, bezwzględnie uchyla zaskarżone orzeczenie i w zależności od rodzaju BPO umarza postępowanie albo przekazuje sprawę do ponownego rozpoznania.",
      "Sąd odwoławczy naprawia wykryte uchybienie samodzielnie w trakcie swojej rozprawy apelacyjnej (tzw. orzekanie reformatoryjne), nie uchylając pierwotnego wyroku z powodu wady proceduralnej.",
      "Sąd odwoławczy nakłada na sąd pierwszej instancji karę porządkową, po czym oddala apelację i natychmiastowo nakazuje doprowadzenie skazanego do zakładu karnego w celu odbycia kary.",
      "Sąd odwoławczy obligatoryjnie zawiesza postępowanie i zwraca się z jawnym i sformalizowanym pytaniem prawnym do Trybunału Konstytucyjnego o zbadanie legalności popełnionego uchybienia procesowego."
    ],
    "correct": 0
  },
  {
    "question": "931. Czy wystąpienie BPO w postaci rażącego faktu braku skargi uprawnionego oskarżyciela (np. prokurator w ogóle nie skierował aktu oskarżenia, a sąd wydał wyrok) również skutkuje ponownym rozpoznaniem sprawy?",
    "answers": [
      "Nie, w przypadku wystąpienia negatywnych przesłanek procesowych (w tym braku skargi uprawnionego oskarżyciela, zbiegu z przedawnieniem lub powagą rzeczy osądzonej), sąd odwoławczy uchyla orzeczenie i obligatoryjnie umarza postępowanie.",
      "Tak, każda bezwzględna przyczyna odwoławcza bez jakiegokolwiek wyjątku zawsze cofa proces sądowy do punktu wyjścia, zmuszając organ przygotowawczy do niezwłocznego dołączenia brakującego aktu.",
      "Nie, w takim skrajnym przypadku sąd apelacyjny nie ma prawa uchylić wyroku, lecz zmuszony jest skargę o brak aktu oskarżenia odrzucić ze względów czysto formalnych.",
      "Sąd odwoławczy na wniosek sędziego nakazuje prokuratorowi uzupełnienie rzekomych braków w przeciągu 7 dni, a po ich wpłynięciu wydaje prawomocny wyrok zatwierdzający rozstrzygnięcie niższej instancji."
    ],
    "correct": 0
  }
];
