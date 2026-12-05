window.FORENSIC_DATASETS = window.FORENSIC_DATASETS || {};
window.FORENSIC_DATASETS.en = {
  "meta": {
    "title": "Gaza Border Fortifications & Oct 7, 2023 Forensic Observatory",
    "subtitle": "Forensic-engineering and comparative analysis platform examining the 'Iron Wall' Smart Barrier, 2018–2019 Great March of Return, pre-attack intelligence warnings, military asymmetry, and fortification contractors & funding",
    "last_updated": "2026-12-05",
    "epistemic_legend": [
      {
        "id": "official",
        "label": "Officially Documented",
        "color": "#10b981",
        "desc": "Confirmed in IDF and Shin Bet operational probes (2024–2025), Israel Ministry of Defense releases, State Comptroller reports, U.S. Congressional/CRS records, court rulings, or audited official filings."
      },
      {
        "id": "investigative",
        "label": "Investigative / OSINT",
        "color": "#38bdf8",
        "desc": "Grounded in corroborated investigative reporting and defense research institutes (NYT, Washington Post, Haaretz, Times of Israel, KAN, AP, Guardian, INSS, CSIS, West Point MWI, SIPRI)."
      },
      {
        "id": "disputed",
        "label": "Disputed / Contested",
        "color": "#f59e0b",
        "desc": "Conflicting accounts, testimonies, or estimates across official bodies, press reports, or eyewitnesses; official positions and counter-claims are presented side by side without adjudicating beyond available evidence."
      },
      {
        "id": "undisclosed",
        "label": "Undisclosed / Unconfirmed",
        "color": "#94a3b8",
        "desc": "Contractual or technical details not publicly disclosed by the Israel Ministry of Defense (such as the full subcontractor ledger or foreign equipment supplier contracts), flagged explicitly to prevent rumor conflation."
      },
      {
        "id": "counterfactual",
        "label": "Structural Counterfactual",
        "color": "#a78bfa",
        "desc": "Structural sensitivity modeling derived from documented fault-tree chains and force ratios to compare operational variables—not historical prophecy or revision."
      }
    ]
  },
  "defense_models": {
    "iron_wall": {
      "title": "Isometric Cross-Section of the 'Iron Wall' Smart Barrier (HaMikhshol)",
      "subtitle": "Multi-layered 65 km border fortification built at an official cost of NIS 3.5B (~$1.1B) — declared complete on December 7, 2021",
      "summary": "Constructed under the Israel Ministry of Defense Borders and Seam Zone Administration (Brig. Gen. Eran Ofir) as an engineering response to 2014 cross-border tunnels and the 2017 State Comptroller audit. On October 7, 2023, the subterranean concrete slurry wall achieved 100% performance against cross-border tunnel infiltration, whereas the surface smart fence, electro-optical towers, and remote weapon stations collapsed within minutes under synchronized commercial-drone blinding, sniper fire, explosives, and the absence of tower-mounted C-UAS protection.",
      "hotspots": [
        {
          "id": "iw-ara",
          "layer": "buffer",
          "x": 130,
          "y": 270,
          "label": "Access Restricted Area (ARA: 300m / 100m Buffer)",
          "oem": "IDF Southern Command",
          "specs": "Restricted access buffer on the Gaza side extending historically up to 300m (with limited agricultural access permitted up to ~100m depending on security assessment), directly abutting the main fence line.",
          "oct7_status": "Warning thresholds eroded throughout August–September 2023 as daily approaches and fence detonations (e.g., Sept 13) were normalized, enabling close-range reconnaissance of dead zones and immediate mass assault at 06:29.",
          "march2018_status": "Enforced strictly via live fire and over 100 deployed snipers within the 100–300m zone against demonstrators and designated 'key inciters', preventing any large-scale breach despite tens of thousands gathered.",
          "source": "Gisha; UN Commission of Inquiry (A/HRC/40/74); IDF Operational Probes (Feb–Mar 2025)",
          "epistemic": "official",
          "title": "Access Restricted Area (ARA: 300m / 100m Buffer)",
          "spec": "Restricted access buffer on the Gaza side extending historically up to 300m (with limited agricultural access permitted up to ~100m depending on security assessment), directly abutting the main fence line."
        },
        {
          "id": "iw-slurry",
          "layer": "subterranean",
          "x": 360,
          "y": 390,
          "label": "Subterranean Reinforced Concrete Slurry / Diaphragm Wall",
          "oem": "Solel Boneh / Shikun & Binui (incl. subsidiary Cementcal) + Danya Cebus / Geo Danya + Hod Metal + Nesher/Readymix",
          "specs": "Deep reinforced-concrete diaphragm wall excavated with hydromill rigs and bentonite slurry to 'dozens of meters' below the groundwater table (exact uniform depth classified). Consumed ~140,000 tons of steel/iron, ~220,000 concrete truckloads from 6 batching plants, and ~330,000 truckloads of excavated fill with ~1,200 workers.",
          "oct7_status": "Complete engineering success within its design envelope: zero cross-border tunnel infiltrations on October 7, 2023; however, it was never designed to stop a simultaneous surface and aerial swarm.",
          "march2018_status": "Under active construction (2017–2021) parallel to the legacy fence; 2018–2019 border friction accelerated its December 2021 completion.",
          "source": "Israel Ministry of Defense (Dec 7, 2021); Times of Israel; Globes; ENR; IDF Probe (Feb 2025)",
          "epistemic": "official",
          "title": "Subterranean Reinforced Concrete Slurry / Diaphragm Wall",
          "spec": "Deep reinforced-concrete diaphragm wall excavated with hydromill rigs and bentonite slurry to 'dozens of meters' below the groundwater table (exact uniform depth classified). Consumed ~140,000 tons of steel/iron, ~220,000 concrete truckloads from 6 batching plants, and ~330,000 truckloads of excavated fill with ~1,200 workers."
        },
        {
          "id": "iw-seismic",
          "layer": "subterranean",
          "x": 360,
          "y": 462,
          "label": "Embedded Seismic & Acoustic Tunnel-Detection Grid",
          "oem": "Israel MoD (MAFAT) + Elbit Systems + US–Israel Joint R&D (NDAA)",
          "specs": "Network of seismic, acoustic, and electronic sensors embedded inside the steel reinforcement cages along the entire 65 km subterranean wall, backed by $320M in pre-Oct 7 US–Israel NDAA Anti-Tunnel funding ($415M cumulative through FY2025).",
          "oct7_status": "Intact and fully effective in its underground domain (0 tunnel breaches), but structurally blind to surface breaches, quadcopters, and powered paragliders.",
          "march2018_status": "Under staged installation and calibration alongside the detection and destruction of multiple offensive cross-border tunnels during 2018–2019.",
          "source": "Israel MoD; CRS Report RL33222; Times of Israel",
          "epistemic": "official",
          "title": "Embedded Seismic & Acoustic Tunnel-Detection Grid",
          "spec": "Network of seismic, acoustic, and electronic sensors embedded inside the steel reinforcement cages along the entire 65 km subterranean wall, backed by $320M in pre-Oct 7 US–Israel NDAA Anti-Tunnel funding ($415M cumulative through FY2025)."
        },
        {
          "id": "iw-fence",
          "layer": "surface",
          "x": 365,
          "y": 215,
          "label": "6-Meter Galvanized Smart Steel Fence + PIDS",
          "oem": "Magal/Senstar (fiber-optic PIDS) + Elbit Systems (SafeFence) + Yehuda Group",
          "specs": "Over 6-meter galvanized steel barrier outfitted with fiber-optic and vibration/cut sensors, engineered as a detection-and-delay obstacle for the reference scenario (Parash Peleshet: maximum 8 breach points and dozens of infiltrators).",
          "oct7_status": "Overwhelmed under simultaneous saturation: 114 breach points (including 37 gates forced open) via explosives, bulldozers, and tractors within the opening minutes once remote fire stations were neutralized.",
          "march2018_status": "Legacy wire fence prior to Smart Barrier completion, yet held intact owing to dense troop deployment, snipers, and advance warning.",
          "source": "IDF Operational Probe (Feb 2025); Times of Israel; Who Profits; +972 Magazine",
          "epistemic": "official",
          "title": "6-Meter Galvanized Smart Steel Fence + PIDS",
          "spec": "Over 6-meter galvanized steel barrier outfitted with fiber-optic and vibration/cut sensors, engineered as a detection-and-delay obstacle for the reference scenario (Parash Peleshet: maximum 8 breach points and dozens of infiltrators)."
        },
        {
          "id": "iw-hoover",
          "layer": "buffer",
          "x": 485,
          "y": 275,
          "label": "Hoover Armored Patrol Road & Unmanned Ground Vehicles (UGVs)",
          "oem": "IDF + IAI/Elbit (Guardium) + IAI (Jaguar UGV)",
          "specs": "Patrol corridor paralleling the barrier on the Israeli side for armored patrols, Namer APCs, and armed unmanned ground vehicles (6x6 Jaguar with 7.62mm machine gun).",
          "oct7_status": "Severe manpower deficit (only 767 combat troops across 65 km amid ~50% holiday leave); units took shelter under opening rocket barrages with no ready battalion reserves (e.g., 77th Armored Battalion).",
          "march2018_status": "Reinforced with earthen berms, >100 sniper positions, and surge deployments reaching up to 3 additional brigades plus an artillery battalion at the March 2019 peak.",
          "source": "IDF Operational Probes (Feb–Mar 2025); Defense News; Times of Israel",
          "epistemic": "official",
          "title": "Hoover Armored Patrol Road & Unmanned Ground Vehicles (UGVs)",
          "spec": "Patrol corridor paralleling the barrier on the Israeli side for armored patrols, Namer APCs, and armed unmanned ground vehicles (6x6 Jaguar with 7.62mm machine gun)."
        },
        {
          "id": "iw-roeh",
          "layer": "optics",
          "x": 590,
          "y": 205,
          "label": "Roeh-Yoreh (Sentry Tech) Remote-Controlled Weapon Stations",
          "oem": "Rafael Advanced Defense Systems",
          "specs": "Remote weapon turrets (5.56mm and 7.62mm machine guns) paired with day/night optics atop concrete towers, operated remotely by Unit 414 Tatzpitaniyot without exposing soldiers to direct fire.",
          "oct7_status": "Rapidly disabled in the opening minutes by commercial DJI quadcopters dropping munitions onto sensor heads and generators, followed by sniper fire, with zero tower-level C-UAS defenses.",
          "march2018_status": "Operated uncontested without aerial drone targeting or jamming, providing uninterrupted day and night surveillance and fire support.",
          "source": "Rafael; Washington Post; INSS; ICCT; Times of Israel",
          "epistemic": "investigative",
          "title": "Roeh-Yoreh (Sentry Tech) Remote-Controlled Weapon Stations",
          "spec": "Remote weapon turrets (5.56mm and 7.62mm machine guns) paired with day/night optics atop concrete towers, operated remotely by Unit 414 Tatzpitaniyot without exposing soldiers to direct fire."
        },
        {
          "id": "iw-controp",
          "layer": "optics",
          "x": 680,
          "y": 148,
          "label": "Electro-Optical & Thermal Surveillance Masts (Controp EO/IR + SupervisIR)",
          "oem": "Controp Precision Technologies + Elbit Systems (SupervisIR / Long View / Matan)",
          "specs": "Long-range thermal and electro-optical cameras mounted on concrete and steel masts streaming live video to Unit 414 operations rooms over fiber-optic and wireless relays.",
          "oct7_status": "Video feeds went black within minutes following strikes on generators, fiber junctions, and camera masts, compounding pre-existing maintenance complaints logged repeatedly by Unit 414 observers.",
          "march2018_status": "Continuous high-resolution coverage maintained despite tire-smoke obscuration attempts.",
          "source": "Globes; Controp; Washington Post; IDF Nahal Oz Probe (Mar 2025)",
          "epistemic": "investigative",
          "title": "Electro-Optical & Thermal Surveillance Masts (Controp EO/IR + SupervisIR)",
          "spec": "Long-range thermal and electro-optical cameras mounted on concrete and steel masts streaming live video to Unit 414 operations rooms over fiber-optic and wireless relays."
        },
        {
          "id": "iw-radar",
          "layer": "optics",
          "x": 760,
          "y": 212,
          "label": "ELM-2112 Ground Radars & Exposed RF/Cellular Relay Masts",
          "oem": "IAI/ELTA Systems (ELM-2112) + Motorola (Vered Harim) + IDF Hoshen C4I Center",
          "specs": "Continuous ground-surveillance radars detecting personnel and vehicles alongside above-ground cellular and tactical RF relay masts carrying telemetry and encrypted Vered Harim military comms.",
          "oct7_status": "Exposed relay masts (e.g., Kissufim sector) were directly targeted with drones, gunfire, and explosives, severing cellular, tactical radio, and automated barrier alerts across forward posts.",
          "march2018_status": "Fully intact radar and communications backbone providing real-time linkage between field commanders and command posts.",
          "source": "IAI/ELTA; Washington Post; Defense Update; Times of Israel",
          "epistemic": "investigative",
          "title": "ELM-2112 Ground Radars & Exposed RF/Cellular Relay Masts",
          "spec": "Continuous ground-surveillance radars detecting personnel and vehicles alongside above-ground cellular and tactical RF relay masts carrying telemetry and encrypted Vered Harim military comms."
        },
        {
          "id": "iw-aerostat",
          "layer": "air",
          "x": 625,
          "y": 76,
          "label": "Tethered Surveillance Aerostats (RT LTA SkyStar)",
          "oem": "RT LTA Systems + Controp EO/IR Payloads",
          "specs": "Helium-filled tethered aerostats providing persistent optical and thermal oversight at tactical altitude over the Gaza envelope. (Scope note: the Tal Shamayim / Sky Dew aerostat was deployed exclusively in northern Israel's Lower Galilee, not on the Gaza front.)",
          "oct7_status": "The Nahal Oz base aerostat had been grounded and inoperable for days awaiting maintenance technicians (5 balloon-unit soldiers were killed during the assault), alongside recurring outages across multiple border aerostats.",
          "march2018_status": "Uncontested persistent aerial surveillance supplemented by tear-gas-dropping quadcopters and tactical reconnaissance UAVs.",
          "source": "IDF Nahal Oz Probe (Mar 2025); Times of Israel; RT LTA; The Defense Post",
          "epistemic": "official",
          "title": "Tethered Surveillance Aerostats (RT LTA SkyStar)",
          "spec": "Helium-filled tethered aerostats providing persistent optical and thermal oversight at tactical altitude over the Gaza envelope. (Scope note: the Tal Shamayim / Sky Dew aerostat was deployed exclusively in northern Israel's Lower Galilee, not on the Gaza front.)"
        },
        {
          "id": "iw-breach",
          "layer": "breach",
          "x": 248,
          "y": 142,
          "label": "Combined Multi-Vector Breach (06:29 — October 7)",
          "oem": "Izz ad-Din al-Qassam Brigades / Nukhba Units (Low-Cost Hybrid Assault)",
          "specs": "Opening salvo of ~3,000 rockets in the first hours (~3,700–5,000 full-day) + DJI quadcopters and Al-Zouari drones blinding towers + explosives and bulldozers opening 114 breaches + motorized paragliders (Saqr Squadron) + 7 maritime assault boats.",
          "oct7_status": "Approximately 5,000 operatives penetrated the envelope (achieving ~6.5:1 local numerical superiority against 767 soldiers), bypassing the fence horizontally, vertically, and by sea while immediately targeting command hubs (Re'im, Nahal Oz) and Route 232.",
          "march2018_status": "No comparable combined-arms assault occurred; activity was limited to 5 daytime encampments, burning tire smoke, incendiary kites/balloons (~30,000–34,000 dunams burned), and localized wire cutting.",
          "source": "IDF Operational Probe (Feb 2025); CSIS; West Point MWI; Washington Post",
          "epistemic": "official",
          "title": "Combined Multi-Vector Breach (06:29 — October 7)",
          "spec": "Opening salvo of ~3,000 rockets in the first hours (~3,700–5,000 full-day) + DJI quadcopters and Al-Zouari drones blinding towers + explosives and bulldozers opening 114 breaches + motorized paragliders (Saqr Squadron) + 7 maritime assault boats."
        }
      ]
    },
    "defense_dome": {
      "title": "5-Tier Multi-Domain Defense Dome on the Gaza Front",
      "subtitle": "Comprehensive inventory of layered technical systems from subterranean and maritime depth to space and cyber (2014–2023)",
      "summary": "The five-tier model illustrates that Gaza was encircled by one of the world's densest concentrations of defense technology. October 7 demonstrated that dominance in Tier 1 (subterranean) and Tier 5 (strategic air, space, and SIGINT) did not prevent rapid collapse in the middle tiers (surface and tactical air) once human fusion hubs, C2 nodes, and forward readiness broke down.",
      "tiers": [
        {
          "id": "tier-1-subterranean",
          "tier_num": 1,
          "name": "Tier 1: Subterranean Fortification & Detection",
          "altitude_depth": "Dozens of meters underground (below groundwater table)",
          "color": "#06b6d4",
          "systems": [
            {
              "name": "Subterranean Reinforced Concrete Slurry Wall",
              "oem": "Solel Boneh (Shikun & Binui / Cementcal) & Danya Cebus (Geo Danya)",
              "role": "Physical subterranean cut-off blocking cross-border offensive tunnels along 65 km.",
              "specs": "Complete barrier cost NIS 3.5B (~$1.1B); ~140,000 tons of steel and ~220,000 concrete truckloads.",
              "oct7_status": "100% effective — zero infiltrations via cross-border tunnels.",
              "source": "Israel MoD (Dec 2021); IDF Probe (Feb 2025)",
              "epistemic": "official"
            },
            {
              "name": "Embedded Seismic/Acoustic Sensor Grid + US–Israel R&D",
              "oem": "Israel MoD (MAFAT) & Elbit Systems with joint NDAA funding",
              "role": "Early detection of subterranean excavation vibrations and tunnel trajectories.",
              "specs": "US–Israel NDAA Anti-Tunnel funding: $320M pre-Oct 7 ($415M cumulative FY2016–FY2025).",
              "oct7_status": "Performed within its engineering mandate, while reflecting a 3.6:1 pre-Oct 7 funding tilt relative to Counter-UAS.",
              "source": "CRS Report RL33222; Israel MoD",
              "epistemic": "official"
            }
          ]
        },
        {
          "id": "tier-2-maritime",
          "tier_num": 2,
          "name": "Tier 2: Maritime & Coastal Defense (Zikim & Ashdod)",
          "altitude_depth": "Coastal seabed to +6m above sea level",
          "color": "#0284c7",
          "systems": [
            {
              "name": "Zikim Three-Layer Maritime Barrier",
              "oem": "Olenik Civil Engineering under Israel MoD supervision",
              "role": "Closing the shallow-water coastal gap exposed during the 2014 Zikim beach raid.",
              "specs": "Extends ~200m into the sea x ~50m wide x ~6m above waterline; cost NIS 20–25M (2018–2019).",
              "oct7_status": "Flanked seaward by high-speed assault boats (7 boats / 38 operatives); 5 intercepted by the Navy, 2 landed ~16 operatives.",
              "source": "Israel MoD; Globes; IDF Zikim Probe (May 2025)",
              "epistemic": "official"
            },
            {
              "name": "Diver Detection Sonar (DSIT AquaShield) & Coastal Radar (ELM-2226 ACSR)",
              "oem": "DSIT Solutions + IAI/ELTA (Ashdod Naval Base)",
              "role": "24/7 all-weather detection of combat divers, small rubber dinghies, and low-profile coastal targets.",
              "specs": "Automated underwater sonar integrated with coastal surveillance radar at Ashdod.",
              "oct7_status": "Navy detected the approaching boats and intercepted 5, but a 40-hour land-sea communications blackout paralyzed coordination with the Gaza Division.",
              "source": "IAI; Israel Hayom; Times of Israel; IDF Navy Probe (Feb 2025)",
              "epistemic": "investigative"
            },
            {
              "name": "Naval Squadron 916 & Snapir Unit (Super Dvora Mk III / Shaldag)",
              "oem": "Israeli Navy (Ashdod Naval Base)",
              "role": "Rapid maritime interception patrols and harbor/coastal defense.",
              "specs": "Armed fast patrol craft and specialized littoral response teams.",
              "oct7_status": "Successfully intercepted 5 of 7 boats at sea, but remained cut off from ground command during beach fighting for 40 hours.",
              "source": "IDF / Navy Probes (Feb & May 2025); Jerusalem Post",
              "epistemic": "official"
            }
          ]
        },
        {
          "id": "tier-3-surface",
          "tier_num": 3,
          "name": "Tier 3: Surface Barrier, Remote Fire, Armor & Civil Protection",
          "altitude_depth": "0m – 30m above ground",
          "color": "#10b981",
          "systems": [
            {
              "name": "6m Smart Fence, Roeh-Yoreh Turrets, ELM-2112 Radar & Controp Optics",
              "oem": "Elbit, Rafael, IAI/ELTA, Magal/Senstar, Controp",
              "role": "Instant perimeter intrusion detection, thermal tracking, and remote engagement from Unit 414 ops rooms.",
              "specs": "Integrated fiber-optic PIDS, thermal cameras, remote turrets, plus Guardium and Jaguar UGVs.",
              "oct7_status": "Blinded and disabled within the opening minutes via DJI drones, snipers, and relay mast strikes; 114 fence breaches recorded.",
              "source": "Washington Post; INSS; IDF Probes (Feb–Mar 2025)",
              "epistemic": "official"
            },
            {
              "name": "Main Battle Tanks, APCs & Artillery (Merkava Mk 4M + Trophy, Namer, M109)",
              "oem": "Israel MoD (MANTAK), Rafael (Trophy), Oshkosh/United States",
              "role": "Direct armored firepower and active protection against anti-tank guided missiles.",
              "specs": "Over 1,300 Merkava tanks in national inventory, but minimal forward presence on Oct 7 morning (elements of 77th Armored Battalion).",
              "oct7_status": "Isolated tanks and APCs were neutralized or pinned down amid holiday leave and absent reserves (e.g., Namer APC besieged at Erez until 12:15; 3 tank crewmen abducted at Nahal Oz).",
              "source": "IISS Military Balance 2023; IDF Erez & Nahal Oz Probes (2025)",
              "epistemic": "official"
            },
            {
              "name": "Residential Safe Rooms (Mamad) & Local Standby Squads (Kitat Konenut)",
              "oem": "Israeli Building Code (1992) + IDF Home Front Command",
              "role": "Protecting civilians from rocket blasts and securing community perimeters until IDF relief arrives.",
              "specs": "Blast doors intentionally manufactured without internal locks to aid post-strike rescue; local defense squads led by community security coordinators (Ravshatz).",
              "oct7_status": "Severe vulnerability to armed home invasion due to lockless doors; local arming was restricted in places like Sderot (pistols only) and Nahal Oz kibbutz (electronic armory lock failed on power outage).",
              "source": "Times of Israel; BBC; IDF Sderot Probe (Apr 2025)",
              "epistemic": "official"
            }
          ]
        },
        {
          "id": "tier-4-tactical-air",
          "tier_num": 4,
          "name": "Tier 4: Tactical Air Layer & Active Air Defense",
          "altitude_depth": "100m – 9,000m (Aerostats, UAVs, Iron Dome & Attack Helicopters)",
          "color": "#f59e0b",
          "systems": [
            {
              "name": "Iron Dome + ELM-2084 Radar + Tzeva Adom Early Warning",
              "oem": "Rafael + IAI/ELTA + RTX (R2S Joint Venture)",
              "role": "Intercepting short-range rockets and mortars while triggering ~15-second envelope shelter alerts.",
              "specs": "Mobile interceptor batteries linked to multi-mission counter-battery radars.",
              "oct7_status": "Tactically saturated by an opening ~3,000-rocket barrage (~3,700–5,000 full-day), forcing soldiers and civilians into shelters.",
              "source": "CSIS; IDF Feb 2025 Probe; RTX/Rafael",
              "epistemic": "official"
            },
            {
              "name": "Aerostats & Tactical UAVs (SkyStar, Hermes 450/900, Heron TP, Skylark)",
              "oem": "RT LTA, Elbit Systems, Israel Aerospace Industries (IAI)",
              "role": "24/7 persistent reconnaissance, target designation, and precision fire support.",
              "specs": "Scope note: Tal Shamayim (Sky Dew) operated exclusively in northern Israel's Lower Galilee, not on the Gaza border.",
              "oct7_status": "Nahal Oz SkyStar aerostat was grounded for days awaiting repair; 04:45 directives to augment Zik (Hermes 450) UAV coverage went largely unexecuted before 06:29.",
              "source": "IDF Air Force & Nahal Oz Probes (2025); Times of Israel",
              "epistemic": "official"
            },
            {
              "name": "Apache Attack Helicopters (AH-64A Sq. 190 & AH-64D Sq. 113) & Absent C-UAS",
              "oem": "Boeing + absence of Rafael Drone Dome on border towers",
              "role": "Close air support and interdiction of assault convoys and low-flying drones.",
              "specs": "Two squadrons normally based at Ramon AFB in the Negev, yet overnight holiday quick-reaction alert consisted of only two helicopters stationed north at Ramat David AFB.",
              "oct7_status": "An 04:45 directive slated the two northern helicopters to redeploy south by 08:00; first IAF strike occurred at 07:11–07:15, with wider air response arriving at 08:30–10:00+ amid severe ground-picture blindness.",
              "source": "IDF Air Force Probe (Feb 2025); The War Zone; ICCT",
              "epistemic": "official"
            }
          ]
        },
        {
          "id": "tier-5-strategic-space",
          "tier_num": 5,
          "name": "Tier 5: Space, Strategic Intelligence & Long-Range Air",
          "altitude_depth": "10 km – Low Earth Orbit + Cyber & Telecoms",
          "color": "#a78bfa",
          "systems": [
            {
              "name": "Ofek Reconnaissance Satellites (Unit 9900) & Nachshon Sq. 122 (Shavit/Eitam/Oron)",
              "oem": "Israel Aerospace Industries (IAI / ELTA Systems) — Nevatim AFB",
              "role": "Overhead imagery, geospatial change detection, and strategic SIGINT/radar surveillance (MARS² & EL/W-2085).",
              "specs": "Electro-optical and SAR satellites (Ofek-16 onward) + modified Gulfstream G550 mission aircraft tracking thousands of targets.",
              "oct7_status": "Captured overt pre-attack training compounds and mockups, yet indicators were never escalated into a strategic attack warning under HaKonceptzya.",
              "source": "IAI; IAF; Forbes; Times of Israel",
              "epistemic": "official"
            },
            {
              "name": "Unit 8200 (SIGINT), Unit 504 (HUMINT) & Shin Bet 'The Tool' (HaKli)",
              "oem": "IDF Military Intelligence (Aman) & Israel Security Agency (Shin Bet, 2002 Law)",
              "role": "Signals interception, human intelligence collection, and national cellular metadata database.",
              "specs": "Unit 8200 held the 'Jericho Wall' blueprint (2022) and the Sept 19 memo (200–250 hostages); Shin Bet detected dozens of Israeli SIM activations on the night of Oct 6–7.",
              "oct7_status": "Unit 8200 ceased monitoring Hamas handheld radios around 2022, Hamas shielded H-hour via hardwired tunnel landlines, and existing warnings were cognitively filtered out.",
              "source": "IDF Aman & Shin Bet Probes (Feb–Mar 2025); NYT; KAN; Brookings",
              "epistemic": "official"
            },
            {
              "name": "Tactical Strike Fleet (F-35I Adir, F-15I Ra'am, F-16I Sufa)",
              "oem": "Lockheed Martin & Boeing (Nevatim, Hatzerim, Ramon Airbases)",
              "role": "Absolute air supremacy and long-range precision strike.",
              "specs": "Approximately 339 combat aircraft in overall inventory; however, overnight holiday quick-reaction alert stood at just two fighters.",
              "oct7_status": "Fixed-wing effectiveness during the opening hours was constrained by collapsed ground C2 and intermingled attackers inside communities and bases.",
              "source": "IISS Military Balance 2023; IDF Air Force Probe (Feb 2025)",
              "epistemic": "official"
            }
          ]
        }
      ],
      "hotspots": [
        {
          "id": "dd-arrow",
          "x": 190,
          "y": 125,
          "zone": "upper",
          "label": "Arrow 2/3 Exo-Atmospheric Tier",
          "title": "Arrow 2/3 Exo-Atmospheric Tier",
          "oem": "IAI / Boeing",
          "specs": "Intercepts long-range ballistic missiles outside and at the upper atmosphere.",
          "spec": "Intercepts long-range ballistic missiles outside and at the upper atmosphere.",
          "oct7_status": "Operated per ballistic design but irrelevant to ground raids and low quadcopters.",
          "epistemic": "official",
          "source": "IMDO; CRS"
        },
        {
          "id": "dd-david",
          "x": 380,
          "y": 185,
          "zone": "mid",
          "label": "David's Sling Mid-Tier",
          "title": "David's Sling Mid-Tier",
          "oem": "Rafael / RTX",
          "specs": "Intercepts tactical rockets, cruise missiles, and medium-range aerial threats.",
          "spec": "Intercepts tactical rockets, cruise missiles, and medium-range aerial threats.",
          "oct7_status": "Not calibrated for commercial micro-drones or powered paragliders hugging the fence.",
          "epistemic": "official",
          "source": "Rafael; CRS"
        },
        {
          "id": "dd-irondome",
          "x": 570,
          "y": 255,
          "zone": "low",
          "label": "Iron Dome (06:29 Saturation)",
          "title": "Iron Dome (06:29 Saturation)",
          "oem": "Rafael / ELTA / RTX",
          "specs": "Short-range rocket defense protecting populated areas and rear infrastructure.",
          "spec": "Short-range rocket defense protecting populated areas and rear infrastructure.",
          "oct7_status": "Saturated by 2,200–3,000+ opening rockets that masked fence breach detonations.",
          "epistemic": "official",
          "source": "IDF Probes (2025)"
        },
        {
          "id": "dd-cuas-gap",
          "x": 770,
          "y": 345,
          "zone": "gap",
          "label": "Ultra-Low Altitude Gap (<150m)",
          "title": "Ultra-Low Altitude Gap (<150m)",
          "oem": "Structural Uncovered Envelope",
          "specs": "Radar blind corridor exploited by commercial DJI quadcopters dropping PG-7 warheads and paragliders.",
          "spec": "Radar blind corridor exploited by commercial DJI quadcopters dropping PG-7 warheads and paragliders.",
          "oct7_status": "Allowed systematic blinding of Roeh-Yoreh towers within the opening 15 minutes.",
          "epistemic": "official",
          "source": "IDF Probes; MAFAT 2024"
        }
      ]
    },
    "zikim_maritime": {
      "title": "Zikim Maritime Barrier & Littoral Defense Architecture",
      "subtitle": "Three-layer breakwater (200m x 50m x 6m) + DSIT AquaShield Sonar + ELM-2226 Radar + Squadron 916",
      "summary": "Constructed off Zikim Beach (May 2018 – January 2019) by Olenik at a cost of NIS 20–25M to close the coastal gap exposed in 2014. Although Naval Squadron 916 and the Snapir unit intercepted 5 of 7 boats on October 7 morning, two boats landed ~16 operatives; an early tactical withdrawal by a Golani 51 detachment and a complete 40-hour communications blackout between the Gaza Division and the Navy left 17 beach civilians killed.",
      "hotspots": [
        {
          "id": "zm-foundation",
          "x": 230,
          "y": 385,
          "label": "Subsea Foundation Layer",
          "oem": "Olenik Civil Engineering / Israel MoD Borders Administration",
          "specs": "First barrier tier anchored into the coastal seabed to block underwater swimming or diving along the shallow shoreline.",
          "oct7_status": "Bypassed seaward by high-speed assault boats rounding the outer 200-meter tip.",
          "source": "Israel MoD; Globes; Times of Israel",
          "epistemic": "official",
          "title": "Subsea Foundation Layer",
          "spec": "First barrier tier anchored into the coastal seabed to block underwater swimming or diving along the shallow shoreline."
        },
        {
          "id": "zm-breakwater",
          "x": 340,
          "y": 300,
          "label": "Storm-Resistant Boulder Breakwater (200m x 50m)",
          "oem": "Olenik Civil Engineering",
          "specs": "Second barrier tier of heavy armor stone measuring ~50m wide and projecting ~200m into the Mediterranean at a cost of NIS 20–25M.",
          "oct7_status": "Remained structurally intact but could not prevent fast boats from flanking around its seaward edge toward northern Zikim Beach.",
          "source": "Olenik corporate profile; Globes; Who Profits",
          "epistemic": "official",
          "title": "Storm-Resistant Boulder Breakwater (200m x 50m)",
          "spec": "Second barrier tier of heavy armor stone measuring ~50m wide and projecting ~200m into the Mediterranean at a cost of NIS 20–25M."
        },
        {
          "id": "zm-topfence",
          "x": 340,
          "y": 190,
          "label": "Top Smart Fence (+6m) & Maritime Sensors",
          "oem": "Israel MoD / Olenik / Coastal Sensor Contractors",
          "specs": "Third barrier tier rising 6 meters above waterline, equipped with razor wire and maritime intrusion sensors.",
          "oct7_status": "Not directly breached; the amphibious landing bypassed it seaward onto the exposed beach north of the breakwater.",
          "source": "Israel MoD; Times of Israel",
          "epistemic": "official",
          "title": "Top Smart Fence (+6m) & Maritime Sensors",
          "spec": "Third barrier tier rising 6 meters above waterline, equipped with razor wire and maritime intrusion sensors."
        },
        {
          "id": "zm-sonar",
          "x": 150,
          "y": 345,
          "label": "Automated Diver Detection Sonar (DSIT AquaShield DDS)",
          "oem": "DSIT Solutions",
          "specs": "Automated underwater sonar integrated by the Israeli Navy to detect combat divers, swimmer delivery vehicles (SDVs), and unmanned underwater vehicles.",
          "oct7_status": "The Oct 7 coastal raid relied on fast surface boats rather than lone divers; no silent underwater diver penetrations were recorded.",
          "source": "Israel Hayom; Times of Israel; Algemeiner",
          "epistemic": "investigative",
          "title": "Automated Diver Detection Sonar (DSIT AquaShield DDS)",
          "spec": "Automated underwater sonar integrated by the Israeli Navy to detect combat divers, swimmer delivery vehicles (SDVs), and unmanned underwater vehicles."
        },
        {
          "id": "zm-radar",
          "x": 660,
          "y": 145,
          "label": "Coastal Surveillance Radar (IAI/ELTA ELM-2226 ACSR — Ashdod)",
          "oem": "Israel Aerospace Industries / ELTA Systems",
          "specs": "Advanced coastal radar network integrated with electro-optics and AIS at Ashdod Naval Base for 24/7 detection of small rubber dinghies.",
          "oct7_status": "Detected all seven departing assault boats, enabling Squadron 916 to intercept five at sea.",
          "source": "IAI; Israel Defense; Jerusalem Post",
          "epistemic": "investigative",
          "title": "Coastal Surveillance Radar (IAI/ELTA ELM-2226 ACSR — Ashdod)",
          "spec": "Advanced coastal radar network integrated with electro-optics and AIS at Ashdod Naval Base for 24/7 detection of small rubber dinghies."
        },
        {
          "id": "zm-patrol",
          "x": 540,
          "y": 245,
          "label": "Naval Squadron 916 & Snapir Unit (Super Dvora / Shaldag)",
          "oem": "Israeli Navy (Ashdod Naval Base)",
          "specs": "Armed high-speed patrol vessels enforcing the maritime perimeter off Gaza and protecting coastal infrastructure.",
          "oct7_status": "Intercepted 5 of 7 assault boats (out of 38 naval operatives), but could not coordinate inland pursuit due to a 40-hour communications blackout with the Gaza Division.",
          "source": "IDF Navy Probe (Feb 2025) & Zikim Probe (May 2025) — Times of Israel",
          "epistemic": "official",
          "title": "Naval Squadron 916 & Snapir Unit (Super Dvora / Shaldag)",
          "spec": "Armed high-speed patrol vessels enforcing the maritime perimeter off Gaza and protecting coastal infrastructure."
        },
        {
          "id": "zm-beach-gap",
          "x": 730,
          "y": 340,
          "label": "Zikim Beach & Bahad 4 Base — Landing & Withdrawal Gap",
          "oem": "Golani 51st Battalion + Home Front Command (Bahad 4) + Zikim Kitat Konenut",
          "specs": "Sea-land defense seam encompassing the public beach, Bahad 4 basic training base, and Kibbutz Zikim.",
          "oct7_status": "Two boats landed ~16 Nukhba operatives at ~06:45; an early withdrawal by a Golani 51 detachment exposed 17 civilians (7 bodies in a beach shelter went unrecovered for a week), while Bahad 4 and Kibbutz Zikim's Kitat Konenut held.",
          "source": "IDF Zikim Beach Operational Probe (May 2025) — Times of Israel / JPost / JNS",
          "epistemic": "official",
          "title": "Zikim Beach & Bahad 4 Base — Landing & Withdrawal Gap",
          "spec": "Sea-land defense seam encompassing the public beach, Bahad 4 basic training base, and Kibbutz Zikim."
        }
      ],
      "oct7_event": {
        "boats_total": 7,
        "boats_intercepted": 5,
        "boats_landed": 2,
        "operatives_landed": 16,
        "comms_blackout_hours": 40,
        "summary": "Hamas launched 38 naval operatives aboard 7 fast boats around 06:45. Naval Squadron 916 and Snapir intercepted 5 boats at sea, but 2 landed roughly 16 Nukhba fighters on Zikim Beach. An early tactical withdrawal by a 51st Golani Battalion detachment left 17 civilians exposed (including 7 inside a coastal shelter whose remains went unrecovered for a full week), whereas Bahad 4 trainees and Kibbutz Zikim's Kitat Konenut held their perimeters. Official probes documented a complete 40-hour communications blackout between the Gaza Division and the Navy (from 06:29 on Oct 7 until ~22:00 on Oct 8).",
        "source": "IDF Zikim Beach Probe (May 2025) & Israeli Navy Probe (Feb 2025) — Times of Israel / JPost / JNS"
      }
    },
    "c4i_chain": {
      "title": "C4I Signal Path & Single-Point-of-Failure (SPOF) Topology",
      "subtitle": "Tracing the technical chain from perimeter sensors to theater command — and how the 06:29 blinding sequence severed it",
      "summary": "Smart Barrier architecture aggregated camera feeds, fence telemetry, and Roeh-Yoreh fire control through exposed above-ground relay towers, fiber junctions, and power generators into two forward, lightly defended command hubs (Nahal Oz at 850m and Re'im at 6.5 km). Neutralizing these critical nodes in the opening minutes converted high network centralization into cascading blindness and C2 paralysis.",
      "nodes": [
        {
          "id": "c4i-sensors",
          "x": 110,
          "y": 145,
          "label": "Barrier Sensors & EO/IR Cameras (Magal + Controp + ELM-2112)",
          "distance_from_border": "0 – 50 meters",
          "role": "Generating perimeter cut/vibration alerts alongside live thermal and radar feeds across 65 km.",
          "nominal_status": "Continuous high-resolution streaming with overlapping day/night coverage into Unit 414 operations rooms.",
          "blinded_status": "Optics knocked out by snipers and quadcopters; fiber-optic intrusion alarms dropped offline once power and relay junctions were hit.",
          "vulnerability": "Complete reliance on above-ground and aerial relay paths unprotected against low-slow-small (LSS) drones.",
          "source": "Washington Post; INSS; IDF Operational Probes (Feb–Mar 2025)",
          "epistemic": "official"
        },
        {
          "id": "c4i-turrets",
          "x": 110,
          "y": 330,
          "label": "Roeh-Yoreh Remote Weapon Stations (Rafael Sentry Tech)",
          "distance_from_border": "50 – 150 meters",
          "role": "Immediate remote direct-fire suppression to deter approaches and breaches without exposing troops.",
          "nominal_status": "Armed and responsive to real-time targeting from Unit 414 operators.",
          "blinded_status": "Rendered inoperable within minutes by commercial DJI quadcopters dropping munitions onto turrets and power units.",
          "vulnerability": "Complete absence of tower-mounted C-UAS defenses and total dependency on remote telemetry.",
          "source": "ICCT; INSS; Washington Post; Business Insider",
          "epistemic": "investigative"
        },
        {
          "id": "c4i-relays",
          "x": 295,
          "y": 145,
          "label": "RF/Cellular Relay Masts & Fiber Junctions (Vered Harim / Hoshen)",
          "distance_from_border": "100 – 600 meters (exposed)",
          "role": "Relaying live camera streams, barrier telemetry, cellular coverage, and encrypted Vered Harim military radio.",
          "nominal_status": "Low-latency telemetry and voice routing across IDF Hoshen infrastructure and cellular towers.",
          "blinded_status": "Directly detonated and shot out (e.g., Kissufim sector masts), isolating forward posts and severing tactical radio, cellular, and WhatsApp channels.",
          "vulnerability": "Exposed above-ground single points of failure lacking hardened buried redundancy or point defense.",
          "source": "Washington Post; Defense Update; Haaretz; Times of Israel",
          "epistemic": "investigative"
        },
        {
          "id": "c4i-power-aero",
          "x": 295,
          "y": 330,
          "label": "Exposed Power Generators & Nahal Oz SkyStar Aerostat",
          "distance_from_border": "100 – 850 meters",
          "role": "Supplying power to surveillance towers/turrets and providing persistent elevated optical oversight.",
          "nominal_status": "Stable backup electrical supply and an aloft SkyStar aerostat overseeing the northern sector.",
          "blinded_status": "Nahal Oz aerostat was already grounded for days awaiting maintenance; generators were hit by drones; power failure also disabled the electronic armory lock at Kibbutz Nahal Oz.",
          "vulnerability": "Compounding pre-existing maintenance backlogs and unhardened critical power sources.",
          "source": "IDF Nahal Oz Probe (Mar 2025); Times of Israel; INSS",
          "epistemic": "official"
        },
        {
          "id": "c4i-nahal-oz",
          "x": 490,
          "y": 238,
          "label": "Unit 414 Operations Room — Nahal Oz Outpost",
          "distance_from_border": "850 meters from border",
          "role": "Visual and tactical nerve center for the northern sector, monitoring camera walls and remote turrets.",
          "nominal_status": "24/7 continuous observation dispatching patrols and remote fire upon border anomalies.",
          "blinded_status": "Overrun by 215 attackers starting at 06:29; Unit 414 ops room torched with smoke and fire; 53 soldiers killed (including 16 female Unit 414 observers) and 10 abducted.",
          "vulnerability": "Administratively classified as a rear base (1 gate guard + 3 anti-theft guards, unmanned towers, heavy weapons locked away).",
          "source": "IDF Nahal Oz Outpost Probe (Mar 2025) — Times of Israel / JNS",
          "epistemic": "official"
        },
        {
          "id": "c4i-reim",
          "x": 655,
          "y": 238,
          "label": "143rd Gaza Division HQ — Camp Re'im",
          "distance_from_border": "6.5 km from border",
          "role": "Directing northern and southern brigade defense and coordinating air, naval, and reserve reinforcement.",
          "nominal_status": "Unified divisional C2 executing Parash Peleshet contingency protocols (capped at 8 breaches).",
          "blinded_status": "Directly assaulted at 07:30 and functionally paralyzed for ~10 hours until cleared at 19:00, leaving command unaware of the overrun of communities like Nir Oz.",
          "vulnerability": "Full divisional headquarters built with unhardened rear-base geometry close to the border and lacking a heavy defense garrison.",
          "source": "IDF Camp Re'im Probe (2025) — Times of Israel / JPost",
          "epistemic": "official"
        },
        {
          "id": "c4i-south-iaf",
          "x": 805,
          "y": 238,
          "label": "Southern Command, Israeli Air Force (IAF) & Navy (Ashdod)",
          "distance_from_border": "25 – 150+ km",
          "role": "Directing strike aircraft, attack helicopters, naval vessels, relief brigades, and special operations units.",
          "nominal_status": "Integrated joint air-land-sea response anchored on a unified situational picture from Re'im.",
          "blinded_status": "Hours of operational blindness; minimal immediate air alert (2 fighters + 2 northern Apaches); 40-hour Navy comms severance; hundreds of troops idling uncoordinated outside Be'eri and Sderot.",
          "vulnerability": "Total dependency on Re'im HQ survival without resilient fallback situational-awareness or joint-liaison links.",
          "source": "IDF Ground, Air Force & Navy Probes (Feb–May 2025) — Times of Israel",
          "epistemic": "official"
        }
      ],
      "links": [
        {
          "from": "c4i-sensors",
          "to": "c4i-relays",
          "medium": "Ground fiber optics & RF uplinks",
          "fails_on_blinding": true,
          "mechanism": "Destruction of exposed fiber junctions and relay masts severed fence alarms and thermal feeds within minutes."
        },
        {
          "from": "c4i-turrets",
          "to": "c4i-relays",
          "medium": "Remote fire-control telemetry (Roeh-Yoreh)",
          "fails_on_blinding": true,
          "mechanism": "Commercial DJI drones dropped munitions onto control antennas and optics, knocking remote machine guns offline."
        },
        {
          "from": "c4i-turrets",
          "to": "c4i-power-aero",
          "medium": "Surface tower electrical supply",
          "fails_on_blinding": true,
          "mechanism": "Strikes on exposed surface generators cut electrical power to turrets and perimeter sensors."
        },
        {
          "from": "c4i-relays",
          "to": "c4i-nahal-oz",
          "medium": "Live video wall & Torch-X / Hoshen network",
          "fails_on_blinding": true,
          "mechanism": "Unit 414 surveillance screens went black simultaneously with the opening ground breach."
        },
        {
          "from": "c4i-power-aero",
          "to": "c4i-nahal-oz",
          "medium": "SkyStar aerostat power & data tether",
          "fails_on_blinding": true,
          "mechanism": "The aerostat was already inoperable for days awaiting maintenance, eliminating overhead optical fallback."
        },
        {
          "from": "c4i-nahal-oz",
          "to": "c4i-reim",
          "medium": "Sub-command network & Vered Harim comms",
          "fails_on_blinding": true,
          "mechanism": "Overrun and arson of the Nahal Oz operations room severed the northern sector's visual picture to Re'im HQ."
        },
        {
          "from": "c4i-reim",
          "to": "c4i-south-iaf",
          "medium": "Joint ground-air and ground-navy C2 links",
          "fails_on_blinding": true,
          "mechanism": "The assault on Re'im HQ (07:30–19:00) paralyzed divisional command, caused a 40-hour blackout with the Navy, and blinded IAF close-air tasking."
        }
      ],
      "hotspots": [
        {
          "id": "c4-towers",
          "x": 130,
          "y": 190,
          "zone": "sensor",
          "label": "Roeh-Yoreh Automated Towers",
          "title": "Roeh-Yoreh Automated Towers",
          "oem": "Elbit Systems / Rafael",
          "specs": "Remote optical sensors and weapon turrets spanning 65 km as the division's primary eyes.",
          "spec": "Remote optical sensors and weapon turrets spanning 65 km as the division's primary eyes.",
          "oct7_status": "Blinded systematically by quadcopter grenade drops and sniper fire in opening minutes.",
          "epistemic": "official",
          "source": "IDF Probes (2025)"
        },
        {
          "id": "c4-nahaloz",
          "x": 355,
          "y": 190,
          "zone": "hub",
          "label": "Battalion 414 Watch Hub (Nahal Oz)",
          "title": "Battalion 414 Watch Hub (Nahal Oz)",
          "oem": "Battalion 414 Field Intelligence",
          "specs": "Live camera aggregation and breach-alert relay hub for forward brigades.",
          "spec": "Live camera aggregation and breach-alert relay hub for forward brigades.",
          "oct7_status": "Unfortified forward hub overrun early with fiber and power links severed.",
          "epistemic": "official",
          "source": "Nahal Oz Probe (2025)"
        },
        {
          "id": "c4-reim",
          "x": 595,
          "y": 190,
          "zone": "hq",
          "label": "Gaza Division HQ (Re'im)",
          "title": "Gaza Division HQ (Re'im)",
          "oem": "Gaza Division Command / C4I",
          "specs": "Division command center coordinating sector defense and air support requests.",
          "spec": "Division command center coordinating sector defense and air support requests.",
          "oct7_status": "HQ itself came under siege, losing digital and radio visibility across sectors.",
          "epistemic": "official",
          "source": "IDF Probes (2025)"
        },
        {
          "id": "c4-telecom-wa",
          "x": 820,
          "y": 190,
          "zone": "collapse",
          "label": "2–4 hr Telecom Blackout + WhatsApp/TV Blindness",
          "title": "2–4 hr Telecom Blackout + WhatsApp/TV Blindness",
          "oem": "Bezeq/Pelephone, Cellcom, Partner / General Staff",
          "specs": "Cellular tower backup batteries died within 2–4 hrs of grid failure; IDF General Staff learned invasion scale via WhatsApp groups and TV broadcasts.",
          "spec": "Cellular tower backup batteries died within 2–4 hrs of grid failure; IDF General Staff learned invasion scale via WhatsApp groups and TV broadcasts.",
          "oct7_status": "Exposed fragile dependence on unhardened centralized links without resilient fallback.",
          "epistemic": "official",
          "source": "IDF Probes; Ministry of Communications"
        }
      ]
    },
    "asymmetry_visual": {
      "title": "Force Asymmetry Scale (Zero Inventory vs. Tier-1 Military Stack)",
      "subtitle": "Clinical quantitative audit of full Israeli defense capabilities versus documented Hamas Oct 7, 2023 armament",
      "summary": "Comparative figures reveal stark structural asymmetry: Hamas possessed zero inventory across every conventional Tier-1 military category (fighter jets, attack helicopters, main battle tanks, APCs, radar-guided SAM batteries, satellites, naval warships, and self-propelled artillery), relying on small arms, improvised munitions, and ~10–15% recycled unexploded Israeli ordnance. Nevertheless, it achieved localized tactical penetration through surprise, ~6.5:1 local mass superiority at the fence, and targeted blinding of surface single points of failure.",
      "metrics": [
        {
          "domain": "Annual Defense Budget & External Funding (2023)",
          "israel_num": 31.3,
          "israel_label": "$27.5B defense outlay (2023, up from $23.4B in 2022) + $3.8B/yr U.S. FMF",
          "hamas_num": 0.35,
          "hamas_label": "Estimated Iranian support ~$100M/yr (2018–2020) rising to ~$350M/yr (2023) + local taxation",
          "ratio_note": "~90:1 to ~310:1 advantage in favor of the Israeli defense apparatus",
          "source": "SIPRI; CRS RL33222; U.S. State Department; Congressional Hearings",
          "epistemic": "official"
        },
        {
          "domain": "Fixed-Wing Combat Aircraft",
          "israel_num": 339,
          "israel_label": "~339 combat jets (F-35I Adir, F-15I Ra'am, F-16I Sufa) + MALE UAV fleet",
          "hamas_num": 0,
          "hamas_label": "0 combat aircraft (powered Saqr paragliders and modified commercial drones only)",
          "ratio_note": "Absolute air monopoly (339 vs. 0)",
          "source": "IISS Military Balance 2023; Task & Purpose; West Point MWI",
          "epistemic": "official"
        },
        {
          "domain": "Military & Attack Helicopters",
          "israel_num": 142,
          "israel_label": "~142 helicopters (including ~43 AH-64A/D Apache attack helicopters)",
          "hamas_num": 0,
          "hamas_label": "0 attack or transport helicopters",
          "ratio_note": "Complete monopoly (142 vs. 0) — though Oct 7 pre-dawn quick-reaction alert stood at just 2 northern Apaches",
          "source": "IISS Military Balance 2023; IDF Air Force Probe (Feb 2025)",
          "epistemic": "official"
        },
        {
          "domain": "Main Battle Tanks, Armor & Self-Propelled Artillery",
          "israel_num": 1300,
          "israel_label": "~1,300+ Merkava MBTs (with Trophy APS) + Namer APCs + M109 SP howitzers",
          "hamas_num": 0,
          "hamas_label": "0 tanks, 0 APCs, 0 SP artillery (Toyota pickups, motorcycles, tractors, and unguided rockets)",
          "ratio_note": "Absolute armored monopoly (1,300+ vs. 0)",
          "source": "IISS Military Balance 2023; CSIS; INSS",
          "epistemic": "official"
        },
        {
          "domain": "Integrated Air Defense (IADS) & Space ISR",
          "israel_num": 100,
          "israel_label": "Multi-tier IADS (Arrow, David's Sling, Iron Dome) + Ofek satellites + Nachshon Sq. 122",
          "hamas_num": 0,
          "hamas_label": "0 radar-guided SAM batteries and 0 satellites (limited legacy Strela MANPADS only)",
          "ratio_note": "Complete space and IADS dominance (100% vs. 0)",
          "source": "IISS; CSIS; IDF; IAI",
          "epistemic": "official"
        },
        {
          "domain": "Surface Naval Fleet & Submarines",
          "israel_num": 100,
          "israel_label": "Dolphin submarines, Sa'ar 5/6 corvettes, Super Dvora & Shaldag craft, AquaShield sonar",
          "hamas_num": 0,
          "hamas_label": "0 warships or submarines (small fiberglass/inflatable craft only — 7 boats on Oct 7)",
          "ratio_note": "Absolute maritime dominance (2 boats landed amid 40-hour land-sea comms blackout)",
          "source": "IISS Military Balance 2023; IDF Navy Probe (Feb 2025)",
          "epistemic": "official"
        },
        {
          "domain": "Manpower (National Total vs. Oct 7 Point of Contact)",
          "israel_num": 634.5,
          "israel_label": "~169,500 active + ~465,000 reserves (yet only 767 combat troops on the Gaza line at Oct 7 dawn)",
          "hamas_num": 35,
          "hamas_label": "~30,000–40,000 fighters (5 brigades / 24 battalions) — massed ~5,000 operatives on Oct 7",
          "ratio_note": "~18:1 Israeli national superiority inverted to ~6.5:1 local attacker superiority at dawn",
          "source": "IISS Military Balance 2023; IDF Operational Probe (Feb 2025)",
          "epistemic": "official"
        },
        {
          "domain": "Border Fortification Spend vs. Breaching Tools",
          "israel_num": 1100,
          "israel_label": "NIS 3.5B (~$1.1B) Smart Barrier + $320M pre-Oct 7 NDAA Anti-Tunnel funding",
          "hamas_num": 5,
          "hamas_label": "Commercial DJI drones, IEDs, bulldozers, and ~10–15% recycled unexploded Israeli ordnance (NYT)",
          "ratio_note": "Severe cost-exchange inversion when targeting exposed surface single points of failure",
          "source": "Israel MoD (Dec 2021); NYT (Jan 2024 UXO); CRS RL33222",
          "epistemic": "investigative"
        }
      ],
      "hotspots": [
        {
          "id": "as-ndaa",
          "x": 180,
          "y": 180,
          "zone": "budget",
          "label": "NDAA Funding Gap (3.6 : 1)",
          "title": "NDAA Funding Gap (3.6 : 1)",
          "oem": "US Congress / DoD",
          "specs": "$320M authorized for anti-tunnel R&D vs. only $88M for counter-UAS (FY2016–2023).",
          "spec": "$320M authorized for anti-tunnel R&D vs. only $88M for counter-UAS (FY2016–2023).",
          "oct7_status": "Reflected heavy subterranean funding bias leaving perimeter sensors exposed overhead.",
          "epistemic": "official",
          "source": "US CRS; NDAA Reports"
        },
        {
          "id": "as-gideon",
          "x": 420,
          "y": 180,
          "zone": "manpower",
          "label": "Plans Gideon & Tnufa (767 Troops)",
          "title": "Plans Gideon & Tnufa (767 Troops)",
          "oem": "IDF General Staff (2015–2020)",
          "specs": "Multi-year ground force reductions under the 'small, smart army' doctrine replacing troops with sensors.",
          "spec": "Multi-year ground force reductions under the 'small, smart army' doctrine replacing troops with sensors.",
          "oct7_status": "Left 65 km defended by just 767 combat troops on Oct 7 morning with no immediate reserve.",
          "epistemic": "official",
          "source": "IDF Probes; INSS"
        },
        {
          "id": "as-cost",
          "x": 640,
          "y": 180,
          "zone": "ratio",
          "label": "Cost Asymmetry ($1.1B vs. $1,500)",
          "title": "Cost Asymmetry ($1.1B vs. $1,500)",
          "oem": "Iron Wall vs. Commercial Drone",
          "specs": "$1.1B smart barrier blinded at tactical points by ~$1,500 commercial DJI drones dropping PG-7 munitions.",
          "spec": "$1.1B smart barrier blinded at tactical points by ~$1,500 commercial DJI drones dropping PG-7 munitions.",
          "oct7_status": "Invalidated the assumption that sensor density could substitute for human defensive depth.",
          "epistemic": "official",
          "source": "IDF Probes; Defense News"
        },
        {
          "id": "as-tase",
          "x": 840,
          "y": 180,
          "zone": "industry",
          "label": "Post-Oct 7 Industrial Pivot (2024–2026)",
          "title": "Post-Oct 7 Industrial Pivot (2024–2026)",
          "oem": "Nagel Committee / MAFAT / TASE Firms",
          "specs": "NIS 133B Nagel blueprint, NextVision ($288M backlog), Aryt (>NIS 1.3B backlog), and Oct 2024 MAFAT C-UAS trials.",
          "spec": "NIS 133B Nagel blueprint, NextVision ($288M backlog), Aryt (>NIS 1.3B backlog), and Oct 2024 MAFAT C-UAS trials.",
          "oct7_status": "Delayed structural pivot toward counter-drone layers, munitions reserves, and hardened batteries.",
          "epistemic": "official",
          "source": "Nagel Report; TASE; MAFAT"
        }
      ]
    },
    "trophy_top_attack": {
      "title": "Merkava Mk 4M Trophy APS Top-Attack Blind Spot & 1992 Mamad Door Architecture",
      "subtitle": "Geometric vulnerability of lateral active-protection radars against vertical DJI/PG-7 drops + rocket-only residential shelter code",
      "summary": "On October 7, ~12–14 operational 77th Armored Battalion Merkava Mk 4M tanks covered 65 km. Rafael's Trophy APS radar and interceptors were optimized for a lateral horizontal hemisphere against ATGMs and RPGs—creating an overhead vertical geometric blind spot exploited by commercial quadcopters dropping PG-7 warheads, driving Rafael's post-war top-attack upgrade. In parallel, Israel's 1992 residential Mamad code mandated blast doors without interior locks for post-rocket collapse rescue, leaving shelters unlocked when rocket-only Tzeva Adom sirens drove occupants inside during ground raids.",
      "tanks_baseline": "~12–14 operational Merkava Mk 4M tanks (77th Armored Bn across 65 km)",
      "hotspots": [
        {
          "id": "tr-lateral",
          "x": 270,
          "y": 215,
          "zone": "lateral",
          "label": "Rafael Trophy APS Lateral Intercept Hemisphere",
          "oem": "Rafael Advanced Defense Systems / IAI ELTA (EL/M-2133)",
          "specs": "360-degree azimuth phased-array radar and explosively formed penetrator (EFP) launchers protecting turret/hull sides against horizontal ATGMs and RPGs.",
          "oct7_status": "Effective within its lateral horizontal engagement envelope, but did not cover steep overhead drone munition drops.",
          "source": "Rafael; Defense News; Militarnyi",
          "epistemic": "official",
          "title": "Rafael Trophy APS Lateral Intercept Hemisphere",
          "spec": "360-degree azimuth phased-array radar and explosively formed penetrator (EFP) launchers protecting turret/hull sides against horizontal ATGMs and RPGs."
        },
        {
          "id": "tr-blindspot",
          "x": 270,
          "y": 85,
          "zone": "top_attack",
          "label": "Vertical Top-Attack Geometric Blind Spot (DJI + PG-7)",
          "oem": "Asymmetric Drone Drop vs. Pre-2024 APS Geometry",
          "specs": "Low-speed commercial quadcopter hovering directly above turret roof releases PG-7 anti-tank warhead vertically outside Trophy's lateral radar elevation cone.",
          "oct7_status": "Exploited against forward Merkava tanks on Oct 7; directly drove Rafael's post-Oct 7 top-attack Trophy APS software/hardware upgrade.",
          "source": "Defense News; Militarnyi; Washington Post",
          "epistemic": "investigative",
          "title": "Vertical Top-Attack Geometric Blind Spot (DJI + PG-7)",
          "spec": "Low-speed commercial quadcopter hovering directly above turret roof releases PG-7 anti-tank warhead vertically outside Trophy's lateral radar elevation cone."
        },
        {
          "id": "tr-fleet",
          "x": 145,
          "y": 295,
          "zone": "fleet",
          "label": "77th Armored Battalion Thin Fleet (~12–14 Tanks)",
          "oem": "IDF 7th Armored Brigade (77th Battalion)",
          "specs": "Single armored battalion covering 65 km at ~50% holiday leave; crews at Mars, Paga, and Nahal Oz operated without mobile battalion reserve or air cover.",
          "oct7_status": "Immediate close-range engagements at 06:29; isolated tanks lacked infantry screens and C4I direction during opening hours.",
          "source": "IDF Operational Probes (Feb–May 2025)",
          "epistemic": "official",
          "title": "77th Armored Battalion Thin Fleet (~12–14 Tanks)",
          "spec": "Single armored battalion covering 65 km at ~50% holiday leave; crews at Mars, Paga, and Nahal Oz operated without mobile battalion reserve or air cover."
        },
        {
          "id": "tr-mamad-code",
          "x": 685,
          "y": 215,
          "zone": "mamad",
          "label": "1992 Residential Mamad Door Code (Zero Interior Lock)",
          "oem": "Israel Home Front Command (1992 Civil Defense Standard)",
          "specs": "Reinforced blast-proof safe room mandated with an external lever handle and NO internal locking bolt so rescue teams can extract unconscious occupants after rocket collapse.",
          "oct7_status": "Architectural design for rocket shrapnel left safe-room doors physically unable to lock from inside against armed ground intruders.",
          "source": "Israel Home Front Command; Times of Israel",
          "epistemic": "official",
          "title": "1992 Residential Mamad Door Code (Zero Interior Lock)",
          "spec": "Reinforced blast-proof safe room mandated with an external lever handle and NO internal locking bolt so rescue teams can extract unconscious occupants after rocket collapse."
        },
        {
          "id": "tr-tzeva-adom",
          "x": 685,
          "y": 95,
          "zone": "alert",
          "label": "Rocket-Only Tzeva Adom Siren & Shelter Reflex",
          "oem": "IDF Home Front Command Early Warning",
          "specs": "Acoustic and app alert triggered automatically by ELM-2084 rocket detection, directing civilians into Mamad rooms and outpost troops into concrete shelters.",
          "oct7_status": "At 06:29 (~3,000 opening rockets), the rocket-shelter reflex emptied forward outpost ramparts and concentrated residents behind unlocked Mamad doors.",
          "source": "IDF 2025 Operational Probes; Times of Israel",
          "epistemic": "official",
          "title": "Rocket-Only Tzeva Adom Siren & Shelter Reflex",
          "spec": "Acoustic and app alert triggered automatically by ELM-2084 rocket detection, directing civilians into Mamad rooms and outpost troops into concrete shelters."
        }
      ]
    },
    "decision_secrecy_funnel": {
      "title": "Model 07: Decision & Secrecy Funnel (Field Warning to Censor Seal)",
      "subtitle": "How warnings filtered and stalled across Unit 8200/414, Aman, 04:00 overnight hold, PMO minutes probes, and IDF Censor controls (2022–2026).",
      "summary": "Traces the five institutional bottlenecks separating raw field warnings from public accountability: Unit 8200/414 alerts dismissed, four Aman letters unacted upon, the 04:00 'burning sources' hold, PMO 06:13->06:40 minutes and legal affairs, and the 7,900-cut Censor wall plus June 2026 HCJ Comptroller freeze.",
      "stages_baseline": "5 Bottlenecks (2022–2026) · 7,900 Censor Cuts (2024) · 5 Turgeman Red Probes",
      "hotspots": [
        {
          "id": "dsf-field",
          "x": 115,
          "y": 250,
          "zone": "field",
          "label": "01. Unit 8200 / 414 Field Warnings",
          "title": "01. Unit 8200 / 414 Field Warnings",
          "oem": "Unit 8200 / Battalion 414 Spotters",
          "specs": "Analyst V memos and Nahal Oz spotter logs documenting fence-breach rehearsals, berm blasts, and camera-blinding drills (summer 2023).",
          "spec": "Analyst V memos and Nahal Oz spotter logs documenting fence-breach rehearsals, berm blasts, and camera-blinding drills (summer 2023).",
          "oct7_status": "Dismissed at Gaza Division intelligence level as an 'imaginary scenario' weeks before Oct 7.",
          "epistemic": "official",
          "source": "IDF Probes (2025); KAN 11"
        },
        {
          "id": "dsf-aman",
          "x": 295,
          "y": 250,
          "zone": "aman",
          "label": "02. Aman Dismissal & 4 Warning Letters",
          "title": "02. Aman Dismissal & 4 Warning Letters",
          "oem": "Military Intelligence (Aman) Research Div",
          "specs": "40-page Jericho Wall blueprint and 4 strategic warning letters signed by Brig. Gen. Amit Saar (Mar–Jul 2023) citing deterrence collapse.",
          "spec": "40-page Jericho Wall blueprint and 4 strategic warning letters signed by Brig. Gen. Amit Saar (Mar–Jul 2023) citing deterrence collapse.",
          "oct7_status": "Produced no force surge along Gaza (767 troops) and no C-UAS hardening for perimeter towers.",
          "epistemic": "official",
          "source": "FOIA Release (May 2024); NYT"
        },
        {
          "id": "dsf-hold",
          "x": 480,
          "y": 250,
          "zone": "hold",
          "label": "03. 04:00 'Burning Sources' Overnight Hold",
          "title": "03. 04:00 'Burning Sources' Overnight Hold",
          "oem": "General Staff / Aman / Shin Bet",
          "specs": "Hundreds of Israeli SIM activations in Gaza triggered limited 03:30–04:30 phone consultations without theater mobilization.",
          "spec": "Hundreds of Israeli SIM activations in Gaza triggered limited 03:30–04:30 phone consultations without theater mobilization.",
          "oct7_status": "Full alert withheld partly to avoid 'burning sources'; dawn fence patrols held back 59 minutes before 06:29.",
          "epistemic": "official",
          "source": "IDF & Shin Bet Probes (2025)"
        },
        {
          "id": "dsf-pmo",
          "x": 665,
          "y": 250,
          "zone": "pmo",
          "label": "04. PMO 06:13->06:40 Minutes & Legal Affairs",
          "title": "04. PMO 06:13->06:40 Minutes & Legal Affairs",
          "oem": "PMO / Lahav 433 / Shin Bet",
          "specs": "Police probe into Oct 7 morning minutes timestamps, followed by BibiLeaks (Bild), Qatargate arrests, and Ronen Bar's sworn affidavit (2024–2026).",
          "spec": "Police probe into Oct 7 morning minutes timestamps, followed by BibiLeaks (Bild), Qatargate arrests, and Ronen Bar's sworn affidavit (2024–2026).",
          "oct7_status": "PMO denied wrongdoing; HCJ ruled Bar's dismissal unlawful due to conflict of interest on May 21, 2025.",
          "epistemic": "official",
          "source": "HCJ (May 21, 2025); Lahav 433"
        },
        {
          "id": "dsf-censor",
          "x": 845,
          "y": 250,
          "zone": "censor",
          "label": "05. IDF Censor (7,900) & June 2026 HCJ Freeze",
          "title": "05. IDF Censor (7,900) & June 2026 HCJ Freeze",
          "oem": "IDF Military Censor (1945) / HCJ",
          "specs": "Censor interventions jumped from 3,316 (2023) to 7,900 (2024) and 5,727 (2025), alongside State Commission deadlock and the June 29, 2026 HCJ Comptroller freeze.",
          "spec": "Censor interventions jumped from 3,316 (2023) to 7,900 (2024) and 5,727 (2025), alongside State Commission deadlock and the June 29, 2026 HCJ Comptroller freeze.",
          "oct7_status": "Keeps the 5 Turgeman Red probes and Bar's 31-page classified annex sealed from public scrutiny.",
          "epistemic": "official",
          "source": "+972 FOIA; HCJ (June 29, 2026)"
        }
      ]
    }
  },
  "sectors": [
    {
      "id": "zikim",
      "name": "Zikim Beach & Bahad 4 Base",
      "brigade_id": "north",
      "brigade": "Northern Brigade",
      "x": 475,
      "y": 72,
      "troops_stationed": "Golani 51st Battalion beach detachment + Home Front Command officers and trainees at Bahad 4 + Kibbutz Zikim Kitat Konenut + Naval Squadron 916 & Snapir at sea.",
      "breach_time": "06:45",
      "breach_method": "Rocket barrage (06:30) followed by 7 fast assault boats (38 Nukhba operatives); Navy intercepted 5 boats while 2 landed ~16 operatives on the beach.",
      "attackers_est": "38 naval operatives (~16 landed on beach)",
      "comms_status": "Complete 40-hour communications blackout between the Gaza Division and the Israeli Navy (06:29 Oct 7 through ~22:00 Oct 8).",
      "relief_time": "Bahad 4 and Kibbutz Zikim held locally; organized beach sweep delayed (7 bodies in a beach shelter went unrecovered for a week).",
      "relief_lag_note": "Organized external beach clearance was delayed for days despite the base and kibbutz holding, owing to the total land-sea coordination breakdown.",
      "casualties_note": "17 civilians killed on Zikim Beach (including 7 inside a coastal shelter); assaults on Bahad 4 and Kibbutz Zikim were repelled.",
      "failure_mode": "Early tactical withdrawal by the Golani 51 detachment left beach civilians exposed, compounded by a 40-hour land-sea C2 blackout.",
      "epistemic": "official",
      "sources": [
        "IDF Zikim Beach Operational Probe (May 2025)",
        "IDF Navy Operational Probe (Feb 2025)",
        "Times of Israel",
        "JPost",
        "JNS"
      ]
    },
    {
      "id": "netiv-haasara",
      "name": "Netiv HaAsara",
      "brigade_id": "north",
      "brigade": "Northern Brigade",
      "x": 530,
      "y": 118,
      "troops_stationed": "37 armed defenders (moshav Kitat Konenut + 8 soldiers from the 7th Armored Brigade).",
      "breach_time": "06:39",
      "breach_method": "Vertical barrier bypass via motorized paragliders (spotted at 06:34; 3 operatives landed inside the moshav between 06:39 and 06:42).",
      "attackers_est": "3 operatives on motorized paragliders (first wave)",
      "comms_status": "Fragmented local communications with no unified tactical command picture inside the moshav.",
      "relief_time": "After the initial wave of killings had ended",
      "relief_lag_note": "External military and aerial reinforcements arrived only after fatalities had occurred despite 37 armed defenders on site.",
      "casualties_note": "17 fatalities inside the moshav per the official IDF probe.",
      "failure_mode": "Aerial bypass over the smart fence via powered paragliders and uncoordinated local defense despite numerical superiority among armed defenders.",
      "epistemic": "official",
      "sources": [
        "IDF Netiv HaAsara Operational Probe (2025)",
        "Times of Israel",
        "JPost"
      ]
    },
    {
      "id": "erez",
      "name": "Erez Crossing & Yiftah Outpost (DCO)",
      "brigade_id": "north",
      "brigade": "Northern Brigade",
      "x": 495,
      "y": 165,
      "troops_stationed": "77th Armored Battalion sector (7th Brigade); crossing closed for Simchat Torah with 5 MoD security guards + a support/standby platoon at the District Coordination Office (DCO).",
      "breach_time": "06:30",
      "breach_method": "Heavy rocket barrage followed by ~120 operatives storming the crossing and DCO base with explosives and vehicles; a Namer APC was disabled at 08:23.",
      "attackers_est": "~120 operatives",
      "comms_status": "Collapse of unified C2; soldiers relied on improvised mobile phone calls without a shared tactical picture.",
      "relief_time": "12:15 (Namer APC crew evacuated by a 77th Battalion tank) & midday (Maglan and Oketz units)",
      "relief_lag_note": "Armored relief was delayed ~5.5 hours; a Haaretz investigation also reported tactical Hannibal-style directives at the crossing around 07:18.",
      "casualties_note": "Fatalities and abductions inside the DCO base alongside total operational paralysis of the crossing.",
      "failure_mode": "No dedicated mobile reserve allocated to the 77th Battalion, and treating the opening rocket salvo as routine (troops sheltering indoors rather than manning perimeter positions).",
      "epistemic": "official",
      "sources": [
        "IDF Erez & 77th Battalion Operational Probe (2025)",
        "Times of Israel",
        "JPost",
        "Haaretz (Jul 2024)"
      ]
    },
    {
      "id": "sderot",
      "name": "Sderot & Police Station",
      "brigade_id": "north",
      "brigade": "Northern Brigade",
      "x": 685,
      "y": 158,
      "troops_stationed": "22-member municipal Kitat Konenut armed only with pistols (rifles stored off-site at an army base since 2022 over an administrative dispute regarding gun safes) + local police.",
      "breach_time": "06:58",
      "breach_method": "Incursion of ~40–41 Nukhba operatives on pickup trucks along open roads, sweeping streets and seizing the Sderot police station.",
      "attackers_est": "~40–41 Nukhba operatives",
      "comms_status": "Regional command breakdown created a deployment paradox: roughly 1,000 IDF soldiers converged in and around Sderot without centralized command or sector tasking.",
      "relief_time": "07:39 (failed police-station rescue attempt); 13:49 final wounded officer evacuated; station cleared and demolished morning of Oct 8",
      "relief_lag_note": "Full resolution took ~24 hours despite roughly 1,000 troops in the vicinity due to absent sector C2.",
      "casualties_note": "53 killed within municipal limits (37 civilians, 11 police officers, 2 firefighters, 3 soldiers) per the April 2025 probe (compared to ~70–72 in broader municipal tallies including approach roads).",
      "failure_mode": "Administrative disarmament of the local standby squad's rifles and complete C2 fragmentation despite massive nearby troop presence.",
      "epistemic": "official",
      "sources": [
        "IDF Sderot Operational Probe (Apr 2025)",
        "Times of Israel",
        "JPost"
      ]
    },
    {
      "id": "nahal-oz",
      "name": "Nahal Oz Outpost & Kibbutz (Unit 414)",
      "brigade_id": "north",
      "brigade": "Northern Brigade",
      "x": 510,
      "y": 222,
      "troops_stationed": "162 soldiers on base (~90 armed and 81 trained combatants from Golani 13th Battalion, armor crew, and Unit 414); ~50% on holiday leave; 1 gate sentry + 3 anti-theft guards.",
      "breach_time": "06:29",
      "breach_method": "Rocket salvo and rapid overrun of the outpost (850m from the border) by ~215 fighters (mostly Shejaiya Battalion); Unit 414 ops room set ablaze and observers abducted around 10:20.",
      "attackers_est": "~215 fighters (outpost) + separate kibbutz assault teams",
      "comms_status": "SkyStar aerostat grounded for days awaiting maintenance; border towers blinded in minutes; Unit 414 ops room destroyed; Kibbutz Nahal Oz electronic armory lock failed on power outage.",
      "relief_time": "12:00–13:36 (890th Paratroopers Battalion and Yamam arrivals); 17:00 base largely cleared",
      "relief_lag_note": "Roughly 5.5 to 7 hours elapsed before substantial relief arrived despite the outpost sitting just 850 meters from Shejaiya.",
      "casualties_note": "53 soldiers killed on base (31 combatants and 22 non-combatants, including 16 female Unit 414 surveillance soldiers—1 officer and 15 Tatzpitaniyot per the March 2025 probe) and 10 abducted (7 observers + 3 tank crewmen).",
      "failure_mode": "Classifying a forward base 850m from the fence as a rear facility (unmanned towers, locked heavy weapons), attackers exploiting soldiers' social-media posts and base mockups, and dismissed Unit 414 warnings.",
      "epistemic": "official",
      "sources": [
        "IDF Nahal Oz Outpost Operational Probe (Mar 2025)",
        "Times of Israel",
        "JNS",
        "JPost"
      ]
    },
    {
      "id": "kfar-aza",
      "name": "Kibbutz Kfar Aza",
      "brigade_id": "north",
      "brigade": "Northern Brigade",
      "x": 585,
      "y": 262,
      "troops_stationed": "Elements of Golani 13th Battalion and 77th Armored Battalion during 05:30 dawn shift change across four nearby posts + 14-member civilian Kitat Konenut.",
      "breach_time": "06:55",
      "breach_method": "Infiltration shortly before 07:00 in successive waves through the breached fence (120–165 Nukhba fighters + ~80 Hamas, PIJ, and unaffiliated gunmen).",
      "attackers_est": "~250 fighters and gunmen",
      "comms_status": "Regional command blindness; the local standby squad fought completely isolated.",
      "relief_time": "Organized civilian evacuation began late night Oct 7; full clearance completed afternoon of Oct 10",
      "relief_lag_note": "55 of the 64 fatalities in the kibbutz occurred before substantial IDF forces arrived; clearing operations lasted three days.",
      "casualties_note": "64 fatalities (55 before main relief arrived) plus hostages abducted from the kibbutz.",
      "failure_mode": "C2 severance and multi-day delay in organizing relief and clearing operations while isolating a small civilian standby team.",
      "epistemic": "official",
      "sources": [
        "IDF Kfar Aza Operational Probe (Mar 2025)",
        "Times of Israel",
        "JPost"
      ]
    },
    {
      "id": "beeri",
      "name": "Kibbutz Be'eri",
      "brigade_id": "south",
      "brigade": "Southern Brigade",
      "x": 565,
      "y": 325,
      "troops_stationed": "Local Kitat Konenut inside the kibbutz + Golani 13th Battalion elements at nearby Paga Outpost.",
      "breach_time": "06:45",
      "breach_method": "Barrier breach followed by ~340 fighters streaming into the kibbutz between ~06:45 and 07:00 on vehicles and motorcycles.",
      "attackers_est": "~340 fighters",
      "comms_status": "Divisional C2 collapse; hundreds of arriving troops massed outside the kibbutz gate for hours without a unified sector commander.",
      "relief_time": "09:03 (13 Shaldag commandos landed then temporarily withdrew — faulted in probe); ~13:30 large-scale entry under Brig. Gen. Barak Hiram",
      "relief_lag_note": "Hundreds of soldiers staged outside the gate for roughly 4–6 hours without immediate assault due to absent leadership and initiative.",
      "casualties_note": "Over 100 killed and abducted; at the Pessi Cohen residence (July 2024 probe), 15 Israeli hostages were held, 13 were killed, and 2 survived (Yasmin Porat and Hadas Dagan)—IDF concluded militants killed them despite tank shells fired at the house, while the UN COI flagged potential Hannibal Directive application.",
      "failure_mode": "Complete command vacuum and absence of offensive initiative among hundreds of troops assembled outside the entrance until 13:30.",
      "epistemic": "official",
      "sources": [
        "IDF Kibbutz Be'eri Operational Probe (Jul 2024)",
        "UN Commission of Inquiry (Jun 2024)",
        "Times of Israel",
        "BBC"
      ]
    },
    {
      "id": "reim-hq",
      "name": "Camp Re'im (143rd Gaza Division HQ) & Nova Perimeter",
      "brigade_id": "south",
      "brigade": "Southern Brigade",
      "x": 695,
      "y": 365,
      "troops_stationed": "143rd Division staff under Brig. Gen. Avi Rosenfeld (6.5 km from the border) with unhardened rear-base security + Nova music festival (>3,500 attendees without military coordination).",
      "breach_time": "07:30",
      "breach_method": "Direct assault on Divisional HQ at 07:30 with fighting lasting ~10 hours; separately and without pre-planned targeting, >100 Nuseirat Brigade fighters stumbled upon the Nova site at ~08:12 after a navigational error.",
      "attackers_est": "HQ assault teams + >100 fighters at Nova site (~08:12)",
      "comms_status": "Total C2 paralysis: Divisional HQ was isolated and unable to manage the battle or relay an accurate ground picture to Southern Command and the IAF for hours.",
      "relief_time": "09:45 launch of 15 Shaldag troops (landed 10:18); 11:00–13:00 (+20 Shaldag & ~50 Sayeret Matkal); 14:53–16:17 helicopter strikes; 19:00 HQ cleared",
      "relief_lag_note": "Retaking the divisional headquarters itself took until 19:00 (~11.5 hours of combat).",
      "casualties_note": "Inside HQ: 4 soldiers killed and 7 wounded. At the Nova festival (April 2025 probe): 378 killed (344 civilians and 34 security personnel) and 44 abducted.",
      "failure_mode": "Leaving the entire division's nerve center unhardened as a rear camp, combined with administrative approval to relocate and extend the Nova festival without alerting combat units or ordering evacuation despite overnight warnings.",
      "epistemic": "official",
      "sources": [
        "IDF Camp Re'im Operational Probe (2025)",
        "IDF Nova Festival Operational Probe (Apr 2025)",
        "Times of Israel",
        "JPost",
        "Haaretz"
      ]
    },
    {
      "id": "kissufim",
      "name": "Kissufim Outpost & Kibbutz",
      "brigade_id": "south",
      "brigade": "Southern Brigade",
      "x": 505,
      "y": 392,
      "troops_stationed": "Golani 51st Battalion (logged routine dawn alert at 05:34) + kibbutz Kitat Konenut.",
      "breach_time": "06:30",
      "breach_method": "Assault by ~150 Nukhba fighters splitting between the military outpost and the kibbutz, paired with systematic destruction of nearby cellular and radio relay towers.",
      "attackers_est": "~150 Nukhba fighters",
      "comms_status": "Early demolition of cellular and RF relay masts near Kissufim by gunfire and explosives severed central-sector communications.",
      "relief_time": "~13:45 (Egoz commando elements arrived after fighting through Route 232 ambushes)",
      "relief_lag_note": "Main relief was delayed over 7 hours due to Route 232 ambushes and the redeployment of Egoz from Huwara in the West Bank.",
      "casualties_note": "Heavy Golani 51st Battalion losses in ambushes and outpost defense, alongside fatalities and abductions inside the kibbutz.",
      "failure_mode": "Golani 51 held around its outpost at heavy cost, but relay-tower destruction and road ambushes delayed kibbutz relief and clearing for hours.",
      "epistemic": "official",
      "sources": [
        "IDF Kissufim Operational Probe (May 2025)",
        "Washington Post",
        "Times of Israel",
        "JPost"
      ]
    },
    {
      "id": "nir-oz",
      "name": "Kibbutz Nir Oz",
      "brigade_id": "south",
      "brigade": "Southern Brigade",
      "x": 485,
      "y": 452,
      "troops_stationed": "Zero (0) IDF soldiers inside the kibbutz throughout the attack; only a small civilian Kitat Konenut fought for ~2 hours before exhaustion.",
      "breach_time": "06:45",
      "breach_method": "Wide fence breach and influx of ~300–500 fighters followed by armed civilians and looters; the last attackers departed back into Gaza before 13:10.",
      "attackers_est": "~300–500 fighters and armed entrants",
      "comms_status": "Complete absence of situational awareness at the Division and Southern Brigade regarding Nir Oz, causing scarce troops to be routed northward.",
      "relief_time": "~13:50 (roughly 40–60+ minutes after the last attacker left the kibbutz)",
      "relief_lag_note": "Egoz forces en route to the sector were diverted by Route 232 ambushes; not a single soldier entered during 6 hours of active combat.",
      "casualties_note": "Roughly one-quarter of the kibbutz's residents were killed or abducted; an April 2024 IAF probe also concluded helicopter fire likely killed hostage Efrat Katz (68) while targeting a captor vehicle.",
      "failure_mode": "Total unintended operational abandonment: complete command blindness and Route 232 interdiction left the kibbutz without a single soldier for 6 hours.",
      "epistemic": "official",
      "sources": [
        "IDF Nir Oz Operational Probe (Mar 2025)",
        "IAF Operational Probe (Apr 2024)",
        "Times of Israel",
        "JPost",
        "i24News"
      ]
    },
    {
      "id": "sufa",
      "name": "Sufa Outpost & Kibbutz / Holit",
      "brigade_id": "south",
      "brigade": "Southern Brigade",
      "x": 535,
      "y": 502,
      "troops_stationed": "Elements of 50th Battalion (Nahal Brigade) and 77th Armored Battalion at Sufa Outpost, pinned inside buildings and the dining hall.",
      "breach_time": "06:30",
      "breach_method": "Dense assault waves targeting both the military outpost and adjacent communities (Sufa, Holit, Pri Gan).",
      "attackers_est": "Hundreds of fighters across multiple waves",
      "comms_status": "Sector command collapse; the gap was closed by improvised cross-divisional intervention from outside the Gaza Division.",
      "relief_time": "Morning & midday (Caracal Battalion from the 80th Division with all-female tank crews from Nitzana + Shayetet 13 naval commandos)",
      "relief_lag_note": "Relief came via self-initiated reinforcement from the Egyptian border (80th Division) and naval commandos rather than Gaza Division C2.",
      "casualties_note": "Military and civilian fatalities in Sufa and Holit prior to lifting the outpost siege.",
      "failure_mode": "Local garrison pinned indoors amid sector C2 collapse; containment achieved via ad hoc out-of-division reinforcements.",
      "epistemic": "official",
      "sources": [
        "IDF Southern Sector Operational Probes (2025)",
        "Times of Israel",
        "JPost"
      ]
    },
    {
      "id": "kerem-shalom",
      "name": "Kerem Shalom",
      "brigade_id": "south",
      "brigade": "Southern Brigade",
      "x": 470,
      "y": 550,
      "troops_stationed": "Small detachment of Nahal Reconnaissance (934th Battalion) + rifle-armed local Kitat Konenut; the main parent company assigned to the kibbutz was pinned down by a simultaneous attack on Camp Amitai.",
      "breach_time": "06:30",
      "breach_method": "Attack by ~100 fighters on the southernmost kibbutz synchronized with fixing attacks on nearby Camp Amitai.",
      "attackers_est": "~100 fighters",
      "comms_status": "Disrupted local C2 and severe delays in air support and regular company relief.",
      "relief_time": "Assigned company and air support delayed for hours; local defenders held until relief arrived.",
      "relief_lag_note": "The May 2025 IDF probe concluded the military failed its planned relief mission despite successful local defense.",
      "casualties_note": "Zero (0) civilians killed or abducted inside the kibbutz; 6 security personnel and defenders killed.",
      "failure_mode": "Parent company fixed at Camp Amitai and delayed air support, offset by the readiness and rifle armament of the local Kitat Konenut and Nahal detachment.",
      "epistemic": "official",
      "sources": [
        "IDF Kerem Shalom Operational Probe (May 2025)",
        "The Media Line",
        "i24News"
      ]
    }
  ],
  "timeline_ticks": [
    {
      "id": "t-01-2100",
      "time_code": "21:00",
      "time": "21:00 (Oct 6)",
      "phase": "overnight",
      "title": "Israeli SIM Card Activations Begin Inside Gaza",
      "summary": "Shin Bet detected the first wave of Israeli SIM card activations by Hamas operatives inside Gaza (totaling 'dozens of SIMs' overnight per official probes, correcting earlier leaks claiming ~1,000), notifying Gaza Division and Southern Command intelligence officers via WhatsApp.",
      "active_sectors": [
        "reim-hq"
      ],
      "layer_health": {
        "subterranean": 100,
        "surface_fence": 100,
        "optics_isr": 82,
        "comms_c2": 100,
        "air_sea_response": 35
      },
      "epistemic": "official",
      "source": "IDF Probe (Feb 2025) & Shin Bet Probe (Mar 2025) — Times of Israel"
    },
    {
      "id": "t-02-0000",
      "time_code": "00:00",
      "time": "00:00 (Oct 7)",
      "phase": "overnight",
      "title": "Midnight Assessment & Deferral Until 10:00 AM",
      "summary": "Southern Command chief Maj. Gen. Yaron Finkelman and command intelligence officer Col. 'A' held an assessment limited to three narrow hypotheses (limited action, drill, or localized raid) and deferred a broader review until 10:00 AM based on precedents of ~10 activation episodes per year.",
      "active_sectors": [
        "reim-hq"
      ],
      "layer_health": {
        "subterranean": 100,
        "surface_fence": 100,
        "optics_isr": 82,
        "comms_c2": 95,
        "air_sea_response": 35
      },
      "epistemic": "official",
      "source": "IDF Operational Probe (Feb 2025) — JPost / Times of Israel"
    },
    {
      "id": "t-03-0300",
      "time_code": "03:00",
      "time": "03:00 (Oct 7)",
      "phase": "overnight",
      "title": "Aman Chief Notified in Eilat Without Joining Consultations",
      "summary": "Military Intelligence Directorate (Aman) chief Maj. Gen. Aharon Haliva (on private vacation in Eilat) received an update on unusual indicators in Gaza, did not join overnight phone consultations, was not escalated by the Chief of Staff or aides into an emergency loop, and neither Netanyahu nor Gallant was awakened.",
      "active_sectors": [
        "reim-hq"
      ],
      "layer_health": {
        "subterranean": 100,
        "surface_fence": 100,
        "optics_isr": 82,
        "comms_c2": 90,
        "air_sea_response": 35
      },
      "epistemic": "official",
      "source": "IDF Operational Probe (Feb 2025) — Times of Israel / JPost"
    },
    {
      "id": "t-04-0303",
      "time_code": "03:03",
      "time": "03:03 (Oct 7)",
      "phase": "overnight",
      "title": "Shin Bet Warning Cable & 'Tequila' Team Dispatch",
      "summary": "Shin Bet issued a non-conclusive warning alert (reaching some police units late due to procedural gaps), and ISA chief Ronen Bar dispatched the 'Tequila' rapid-response team (Shin Bet/Yamam) southward for a possible small-cell infiltration—without raising combat readiness across forward Gaza Division outposts.",
      "active_sectors": [
        "reim-hq",
        "nahal-oz"
      ],
      "layer_health": {
        "subterranean": 100,
        "surface_fence": 100,
        "optics_isr": 80,
        "comms_c2": 88,
        "air_sea_response": 38
      },
      "epistemic": "official",
      "source": "Shin Bet Probe (Mar 2025) — Israel Hayom / Times of Israel"
    },
    {
      "id": "t-05-0445",
      "time_code": "04:45",
      "time": "04:45 (Oct 7)",
      "phase": "overnight",
      "title": "Non-Urgent Operations Directorate Air Directives",
      "summary": "Following Chief of Staff Herzi Halevi's ~04:00 consultation with Finkelman and Operations Directorate chief Maj. Gen. Oded Basiuk, 04:45 orders called for increased Zik UAV coverage (largely unexecuted before the assault) and directed two Apache helicopters at Ramat David AFB in the north to arrive south only by 08:00.",
      "active_sectors": [
        "reim-hq",
        "nahal-oz",
        "kissufim"
      ],
      "layer_health": {
        "subterranean": 100,
        "surface_fence": 100,
        "optics_isr": 80,
        "comms_c2": 85,
        "air_sea_response": 35
      },
      "epistemic": "official",
      "source": "IDF & Air Force Probes (Feb 2025) — Israel Hayom / JNS"
    },
    {
      "id": "t-06-0530",
      "time_code": "05:30",
      "time": "05:30 (Oct 7)",
      "phase": "overnight",
      "title": "Routine Dawn Alert (Konenut Im HaShachar) & Contested Patrol Testimony",
      "summary": "Forward battalions (Golani 13 and 51—logged at 05:34 at Kissufim—plus Paga and Nahal Oz posts) conducted routine low-threat dawn stand-to without receiving any overnight war warning. (Disputed claim: soldier Shalom Sheetrit testified at a July 17, 2025 Knesset caucus alleging an ~05:20 order halted fence patrols until 09:00, a claim uncorroborated in official probes.)",
      "active_sectors": [
        "nahal-oz",
        "kfar-aza",
        "kissufim",
        "beeri"
      ],
      "layer_health": {
        "subterranean": 100,
        "surface_fence": 100,
        "optics_isr": 78,
        "comms_c2": 82,
        "air_sea_response": 35
      },
      "epistemic": "disputed",
      "source": "IDF Operational Probes (Feb–May 2025) vs. Knesset Caucus Testimony (Jul 2025) — Times of Israel"
    },
    {
      "id": "t-07-0613",
      "time_code": "06:13",
      "time": "06:13 (Oct 7)",
      "phase": "overnight",
      "title": "First Notice to the Prime Minister's Military Secretary (T-16 min)",
      "summary": "The Shin Bet chief's bureau head called Prime Minister Netanyahu's Military Secretary, Maj. Gen. Avi Gil—the first direct notification reaching the PMO Military Secretariat, just 16 minutes before the full-scale assault began.",
      "active_sectors": [
        "reim-hq"
      ],
      "layer_health": {
        "subterranean": 100,
        "surface_fence": 100,
        "optics_isr": 78,
        "comms_c2": 80,
        "air_sea_response": 35
      },
      "epistemic": "official",
      "source": "Times of Israel; Overnight Oct 6–7 Timeline Probes"
    },
    {
      "id": "t-08-0629",
      "time_code": "06:29",
      "time": "06:29 (Oct 7)",
      "phase": "blinding",
      "title": "H-Hour: Rocket Saturation & Total Blinding Sequence",
      "summary": "Opening barrage (~3,000 rockets in the first hours; ~3,700–5,000 full-day) launched concurrently with commercial DJI quadcopter strikes and sniper fire against Roeh-Yoreh turrets, EO/IR masts, and cellular relays, the assault on Nahal Oz base, and the onset of a 40-hour Gaza Division–Navy blackout. Avi Gil woke Netanyahu via WhatsApp to move to a secure line.",
      "active_sectors": [
        "erez",
        "nahal-oz",
        "kissufim",
        "sufa",
        "kerem-shalom",
        "zikim"
      ],
      "layer_health": {
        "subterranean": 100,
        "surface_fence": 45,
        "optics_isr": 18,
        "comms_c2": 28,
        "air_sea_response": 20
      },
      "epistemic": "official",
      "source": "IDF Probes (Feb–Mar 2025); Washington Post; CSIS"
    },
    {
      "id": "t-09-0637",
      "time_code": "06:37",
      "time": "06:37 (Oct 7)",
      "phase": "breach",
      "title": "Parash Peleshet Declared as 114 Breaches & Paragliders Overwhelm Fence",
      "summary": "Gaza Division declared its highest emergency code (Parash Peleshet, designed for <=8 breaches and dozens of infiltrators), while explosives and bulldozers opened 114 breach points (including 37 gates) and motorized paragliders crossed toward Netiv HaAsara (spotted 06:34, landing 06:39–06:42).",
      "active_sectors": [
        "netiv-haasara",
        "erez",
        "nahal-oz",
        "kissufim",
        "sufa",
        "kerem-shalom"
      ],
      "layer_health": {
        "subterranean": 100,
        "surface_fence": 15,
        "optics_isr": 12,
        "comms_c2": 22,
        "air_sea_response": 18
      },
      "epistemic": "official",
      "source": "IDF Operational Probe (Feb 2025) — Times of Israel"
    },
    {
      "id": "t-10-0644",
      "time_code": "06:44",
      "time": "06:44 (Oct 7)",
      "phase": "breach",
      "title": "Netanyahu 'We Are at War' Briefing (06:40–06:44) & Protocol-Alteration Probe",
      "summary": "Maj. Gen. Avi Gil delivered a 4-minute secure briefing telling Netanyahu: 'We are at war.' (Under investigation: Gil testified that a stenographer faced pressure from PMO Chief of Staff Tzachi Braverman to alter the 06:40 timestamp to 06:29; Braverman acknowledged the edit as correcting an error, and Lahav 433 police recommended indictment pending the Attorney General's decision.)",
      "active_sectors": [
        "nahal-oz",
        "erez",
        "netiv-haasara"
      ],
      "layer_health": {
        "subterranean": 100,
        "surface_fence": 15,
        "optics_isr": 10,
        "comms_c2": 20,
        "air_sea_response": 18
      },
      "epistemic": "disputed",
      "source": "Times of Israel; Lahav 433 Police Investigation Reports (2025–2026)"
    },
    {
      "id": "t-11-0645",
      "time_code": "06:45",
      "time": "06:45 (Oct 7)",
      "phase": "breach",
      "title": "Zikim Amphibious Landing & Overrun of Be'eri, Nir Oz & Kfar Aza",
      "summary": "Two of seven fast boats (~16 Nukhba fighters) landed on Zikim Beach after the Navy intercepted five at sea; simultaneously, large waves poured into Be'eri (~340 fighters), Nir Oz (~300–500), and Kfar Aza (~250 just before 07:00) while armed ambushes sealed Route 232.",
      "active_sectors": [
        "zikim",
        "kfar-aza",
        "beeri",
        "nir-oz",
        "kissufim"
      ],
      "layer_health": {
        "subterranean": 100,
        "surface_fence": 10,
        "optics_isr": 10,
        "comms_c2": 18,
        "air_sea_response": 15
      },
      "epistemic": "official",
      "source": "IDF Zikim, Be'eri, Nir Oz & Kfar Aza Probes (2024–2025) — Times of Israel"
    },
    {
      "id": "t-12-0658",
      "time_code": "06:58",
      "time": "06:58 (Oct 7)",
      "phase": "collapse",
      "title": "Sderot Incursion & Seizure of the Police Station",
      "summary": "Approximately 40–41 Nukhba operatives entered Sderot on pickup trucks, engaging in street firefights and seizing the municipal police station while the 22-member local standby squad had only pistols.",
      "active_sectors": [
        "sderot",
        "nahal-oz",
        "kfar-aza",
        "beeri",
        "nir-oz"
      ],
      "layer_health": {
        "subterranean": 100,
        "surface_fence": 10,
        "optics_isr": 10,
        "comms_c2": 15,
        "air_sea_response": 15
      },
      "epistemic": "official",
      "source": "IDF Sderot Operational Probe (Apr 2025) — Times of Israel"
    },
    {
      "id": "t-13-0715",
      "time_code": "07:15",
      "time": "07:15 (Oct 7)",
      "phase": "collapse",
      "title": "First IAF Strike (07:11–07:15) Amid Ground-Air Situational Blindness",
      "summary": "The Israeli Air Force executed its first limited strikes ~42–46 minutes after H-hour while Nahal Oz's Unit 414 ops room was under siege and fire, leaving pilots unable to distinguish attackers from troops and civilians without ground coordination.",
      "active_sectors": [
        "nahal-oz",
        "erez",
        "sderot",
        "beeri",
        "nir-oz"
      ],
      "layer_health": {
        "subterranean": 100,
        "surface_fence": 10,
        "optics_isr": 8,
        "comms_c2": 14,
        "air_sea_response": 22
      },
      "epistemic": "official",
      "source": "IDF Air Force Probe (Feb 2025) — Times of Israel / JNS"
    },
    {
      "id": "t-14-0730",
      "time_code": "07:30",
      "time": "07:30 (Oct 7)",
      "phase": "collapse",
      "title": "Assault on 143rd Gaza Division HQ at Camp Re'im & Total C2 Paralysis",
      "summary": "Camp Re'im (6.5 km from the border) came under direct armed assault, knocking divisional headquarters out of theater command for ~10 hours and leaving Southern Command, the IAF, and incoming units operationally blind.",
      "active_sectors": [
        "reim-hq",
        "nahal-oz",
        "sderot",
        "beeri",
        "nir-oz",
        "kissufim"
      ],
      "layer_health": {
        "subterranean": 100,
        "surface_fence": 10,
        "optics_isr": 8,
        "comms_c2": 8,
        "air_sea_response": 20
      },
      "epistemic": "official",
      "source": "IDF Camp Re'im Probe (2025) — Times of Israel / JPost"
    },
    {
      "id": "t-15-0812",
      "time_code": "08:12",
      "time": "08:12 (Oct 7)",
      "phase": "collapse",
      "title": "Attackers Reach Nova Music Festival Site Near Re'im",
      "summary": "Over 100 Nuseirat Brigade fighters—without prior knowledge of the event per the April 2025 probe—encountered the Supernova festival (>3,500 attendees with no military protection or evacuation order), resulting in 378 killed and 44 abducted. Eleven minutes later (08:23), a Namer APC was pinned at Erez.",
      "active_sectors": [
        "reim-hq",
        "erez",
        "beeri",
        "nir-oz",
        "sderot",
        "nahal-oz"
      ],
      "layer_health": {
        "subterranean": 100,
        "surface_fence": 10,
        "optics_isr": 8,
        "comms_c2": 8,
        "air_sea_response": 24
      },
      "epistemic": "official",
      "source": "IDF Nova Festival Probe (Apr 2025) — Times of Israel / JPost"
    },
    {
      "id": "t-16-0903",
      "time_code": "09:03",
      "time": "09:03 (Oct 7)",
      "phase": "collapse",
      "title": "Shaldag Landing at Be'eri & Uncoordinated Troop Buildup",
      "summary": "Thirteen Shaldag commandos landed by helicopter at Kibbutz Be'eri before temporarily pulling back (criticized in the probe), while hundreds of soldiers amassed outside Be'eri's gate and ~1,000 converged around Sderot without unified C2; wider IAF response ramped up between 08:30 and 10:00+.",
      "active_sectors": [
        "beeri",
        "reim-hq",
        "sderot",
        "nahal-oz",
        "nir-oz"
      ],
      "layer_health": {
        "subterranean": 100,
        "surface_fence": 12,
        "optics_isr": 12,
        "comms_c2": 14,
        "air_sea_response": 38
      },
      "epistemic": "official",
      "source": "IDF Be'eri Probe (Jul 2024) & IAF Probe (Feb 2025)"
    },
    {
      "id": "t-17-1020",
      "time_code": "10:20",
      "time": "10:20 (Oct 7)",
      "phase": "collapse",
      "title": "Abduction of Nahal Oz Observers, Re'im Landing & Fire-Closure Orders",
      "summary": "Seven Unit 414 observers and three tank crewmen were abducted from Nahal Oz (~10:20) after the ops room burned; Shaldag landed east of Re'im at 10:18. Per Haaretz (July 2024), 10:32 and 11:22 directives ordered fire closure to stop any vehicle returning to Gaza (localized Hannibal-style application later acknowledged by Yoav Gallant).",
      "active_sectors": [
        "nahal-oz",
        "reim-hq",
        "beeri",
        "nir-oz",
        "sufa"
      ],
      "layer_health": {
        "subterranean": 100,
        "surface_fence": 15,
        "optics_isr": 15,
        "comms_c2": 20,
        "air_sea_response": 48
      },
      "epistemic": "disputed",
      "source": "IDF Nahal Oz & Re'im Probes (2025); Haaretz (Jul 2024); Yoav Gallant Channel 12 Interview (Feb 2025)"
    },
    {
      "id": "t-18-1215",
      "time_code": "12:15",
      "time": "12:15 (Oct 7)",
      "phase": "relief",
      "title": "Opening Relief Waves at Erez, Nahal Oz & Camp Re'im",
      "summary": "A 77th Battalion tank extracted the besieged Namer APC crew at Erez (12:15), the 890th Paratroopers Battalion and Yamam began reaching Nahal Oz in waves (12:00–13:36), and ~70 Shaldag and Sayeret Matkal commandos reinforced Camp Re'im (11:00–13:00).",
      "active_sectors": [
        "erez",
        "nahal-oz",
        "reim-hq",
        "sufa"
      ],
      "layer_health": {
        "subterranean": 100,
        "surface_fence": 22,
        "optics_isr": 25,
        "comms_c2": 32,
        "air_sea_response": 58
      },
      "epistemic": "official",
      "source": "IDF Erez, Nahal Oz & Re'im Probes (2025) — Times of Israel"
    },
    {
      "id": "t-19-1330",
      "time_code": "13:30",
      "time": "13:30 (Oct 7)",
      "phase": "relief",
      "title": "Organized Entry Into Be'eri, Kissufim Relief & Attacker Exit From Nir Oz",
      "summary": "Brig. Gen. Barak Hiram (99th Division) led a major push into Be'eri (~13:30); shortly after, Egoz reached Kissufim (~13:45) through road ambushes; by 13:10 all attackers had already withdrawn from Nir Oz back into Gaza, while the last wounded police officer was evacuated in Sderot at 13:49.",
      "active_sectors": [
        "beeri",
        "kissufim",
        "sderot",
        "nir-oz"
      ],
      "layer_health": {
        "subterranean": 100,
        "surface_fence": 30,
        "optics_isr": 32,
        "comms_c2": 42,
        "air_sea_response": 66
      },
      "epistemic": "official",
      "source": "IDF Be'eri, Sderot, Kissufim & Nir Oz Probes (2024–2025)"
    },
    {
      "id": "t-20-1350",
      "time_code": "13:50",
      "time": "13:50 (Oct 7)",
      "phase": "relief",
      "title": "First IDF Soldier Enters Kibbutz Nir Oz After Attack Ends",
      "summary": "The first Israeli ground forces entered Kibbutz Nir Oz around 13:50—roughly 40 to 60+ minutes after the final attacker withdrew—marking the starkest documented case of situational-awareness collapse and delayed relief.",
      "active_sectors": [
        "nir-oz",
        "beeri",
        "kfar-aza"
      ],
      "layer_health": {
        "subterranean": 100,
        "surface_fence": 35,
        "optics_isr": 35,
        "comms_c2": 46,
        "air_sea_response": 70
      },
      "epistemic": "official",
      "source": "IDF Nir Oz Operational Probe (Mar 2025) — Times of Israel / JPost"
    },
    {
      "id": "t-21-1700",
      "time_code": "17:00",
      "time": "17:00 (Oct 7)",
      "phase": "relief",
      "title": "Nahal Oz Base Largely Cleared & Helicopter Strikes Around Re'im",
      "summary": "Nahal Oz base was declared largely cleared by 17:00 after 53 soldiers were killed and 10 abducted, while helicopter strikes directed from Re'im (14:53–16:17) helped restore perimeter control even as fighting persisted in Be'eri, Kfar Aza, and Sderot.",
      "active_sectors": [
        "nahal-oz",
        "reim-hq",
        "beeri",
        "kfar-aza",
        "sderot"
      ],
      "layer_health": {
        "subterranean": 100,
        "surface_fence": 45,
        "optics_isr": 42,
        "comms_c2": 55,
        "air_sea_response": 78
      },
      "epistemic": "official",
      "source": "IDF Nahal Oz Probe (Mar 2025) & Camp Re'im Probe (2025)"
    },
    {
      "id": "t-22-1900",
      "time_code": "19:00",
      "time": "19:00 (Oct 7)",
      "phase": "relief",
      "title": "Camp Re'im HQ Cleared While Multi-Day Clearing Continues",
      "summary": "143rd Gaza Division HQ at Camp Re'im was declared cleared at 19:00 after ~11.5 hours of combat. However, Sderot's police station was not resolved until the morning of Oct 8, land-sea Navy communications stayed severed until the night of Oct 8 (40 hours), and Kfar Aza was not fully cleared until the afternoon of Oct 10.",
      "active_sectors": [
        "reim-hq",
        "sderot",
        "kfar-aza",
        "beeri",
        "zikim"
      ],
      "layer_health": {
        "subterranean": 100,
        "surface_fence": 55,
        "optics_isr": 50,
        "comms_c2": 62,
        "air_sea_response": 82
      },
      "epistemic": "official",
      "source": "IDF Re'im, Sderot, Kfar Aza & Zikim Probes (2025) — Times of Israel"
    }
  ],
  "variables": [
    {
      "id": "V1",
      "name_ar": "Border Force Density & Holiday Leave",
      "name_en": "Border Force Density & Holiday Leave",
      "category": "Forces",
      "oct7_baseline": "Only 767 Gaza Division combat troops across 65 km—compounded by multi-year 'small, smart army' ground-force cuts under Plan Gideon (2015–2019) and Plan Momentum/Tnufa (2020), West Bank battalion diversion (25–32 battalions), two commando companies transferred to Huwara on Oct 5, and ~50% Simchat Torah leave—facing ~5,000 attackers (~1:6.5 local ratio).",
      "hardened_alt": "Full manning without holiday leave (~1,500+ divisional combat troops with mobile battalion reserves and both commando companies retained), or a 3-brigade surge comparable to March 2019.",
      "mechanism": "Reflects the multi-year doctrinal shift under Plan Gideon (2015–2019) and Plan Momentum/Tnufa (2020) away from standing ground battalions toward tech and intelligence, leaving forward outposts and armored reserves (77th Armored, Golani 13th/51st) without tactical depth on Oct 7.",
      "impact_weights": {
        "early_warning": 4,
        "optics_comms": 4,
        "barrier_hold": 22,
        "c2_survival": 15,
        "response_speed": 14
      },
      "affected_fault_nodes": [
        "Surface Fence Breach (114 Breaches)",
        "C2 & Command Paralysis",
        "Isolated Communities & Standby Squads"
      ],
      "epistemic": "official",
      "source": "IDF Operational Probes (Feb–Mar 2025); IDF Plan Gideon (2015–2019) & Plan Momentum/Tnufa (2020); Kan; Times of Israel"
    },
    {
      "id": "V2",
      "name_ar": "Pre-Attack Alert Posture & Decision Gates",
      "name_en": "Pre-Attack Alert Posture & Decision Gates",
      "category": "Command",
      "oct7_baseline": "Dozens of Israeli SIM activations detected from 21:00, yet review deferred to 10:00 AM, Aman chief stayed out of consultations in Eilat, Netanyahu and Gallant were not awakened, and 'Tequila' dispatched without alerting border posts.",
      "hardened_alt": "Immediate escalation protocol triggered by SIM activations intersecting with prior Unit 8200 memos, raising full combat readiness and evacuating the Nova festival before 04:00.",
      "mechanism": "Eliminates strategic surprise, moves soldiers out of barracks and shelters into fighting positions before 06:29, and pre-stages air and armored alert assets.",
      "impact_weights": {
        "early_warning": 24,
        "optics_comms": 8,
        "barrier_hold": 16,
        "c2_survival": 16,
        "response_speed": 18
      },
      "affected_fault_nodes": [
        "Early-Warning Blindness",
        "C2 & Command Paralysis",
        "Delayed Air & Ground Relief"
      ],
      "epistemic": "official",
      "source": "IDF Probe (Feb 2025) & Shin Bet Probe (Mar 2025)"
    },
    {
      "id": "V3",
      "name_ar": "Aerostat & Sensor Maintenance Readiness",
      "name_en": "Aerostat & Sensor Maintenance Readiness",
      "category": "Technology",
      "oct7_baseline": "Nahal Oz SkyStar aerostat grounded and inoperable for days awaiting maintenance, alongside recurring perimeter camera and sensor malfunctions reported by Unit 414 Tatzpitaniyot.",
      "hardened_alt": "Continuous border aerostat availability with immediate hot-swap backups and strict maintenance SLAs preventing overhead optical blind spots.",
      "mechanism": "Sustains elevated thermal coverage capable of detecting staging columns and vehicles inside Gaza well before they reach the fence.",
      "impact_weights": {
        "early_warning": 10,
        "optics_comms": 18,
        "barrier_hold": 6,
        "c2_survival": 4,
        "response_speed": 4
      },
      "affected_fault_nodes": [
        "Tower & EO/IR Optics Blinding",
        "Early-Warning Blindness"
      ],
      "epistemic": "official",
      "source": "IDF Nahal Oz Probe (Mar 2025) — Times of Israel"
    },
    {
      "id": "V4",
      "name_ar": "Border Tower C-UAS Protection",
      "name_en": "Border Tower C-UAS Protection",
      "category": "Technology",
      "oct7_baseline": "Zero operational tactical C-UAS systems protecting fence towers and Roeh-Yoreh turrets against low-slow-small (LSS) commercial drones (contrasting with a 3.6:1 pre-Oct 7 NDAA tilt toward anti-tunnel R&D).",
      "hardened_alt": "Equipping surveillance towers with localized RF jamming and kinetic/optical point defenses (e.g., Drone Dome, SMASH, laser, or 30mm C-UAS) plus armored optic shrouds.",
      "mechanism": "Disrupts the opening drone-blinding phase, keeping EO/IR cameras and Roeh-Yoreh remote weapon stations operational while breaching teams approach the fence.",
      "impact_weights": {
        "early_warning": 6,
        "optics_comms": 25,
        "barrier_hold": 14,
        "c2_survival": 8,
        "response_speed": 4
      },
      "affected_fault_nodes": [
        "Tower & EO/IR Optics Blinding",
        "Surface Fence Breach (114 Breaches)"
      ],
      "epistemic": "investigative",
      "source": "ICCT; INSS; Washington Post; CRS RL33222"
    },
    {
      "id": "V5",
      "name_ar": "Comms & Telemetry Redundancy",
      "name_en": "Comms & Telemetry Redundancy",
      "category": "Technology",
      "oct7_baseline": "Single-point dependency on exposed above-ground RF/cellular relay masts (e.g., Kissufim), ground fiber junctions, and unhardened surface generators.",
      "hardened_alt": "Buried multi-path fiber networks, decentralized satellite/edge tactical links (as targeted in the Feb 2026 Elbit MARS contract), and subterranean hardened power backups.",
      "mechanism": "Prevents localized strikes on relay masts from cascading into a sector-wide communications blackout and dark Unit 414 video walls.",
      "impact_weights": {
        "early_warning": 4,
        "optics_comms": 24,
        "barrier_hold": 6,
        "c2_survival": 16,
        "response_speed": 10
      },
      "affected_fault_nodes": [
        "Tower & EO/IR Optics Blinding",
        "C2 & Command Paralysis"
      ],
      "epistemic": "investigative",
      "source": "Washington Post; INSS; Elbit MARS Contract (Feb 2026)"
    },
    {
      "id": "V6",
      "name_ar": "Breach Volume vs. Reference Ceiling",
      "name_en": "Breach Volume vs. Reference Ceiling",
      "category": "Command",
      "oct7_baseline": "Parash Peleshet contingency ceiling capped at <=8 breaches and dozens of infiltrators, breaking down automatically under 114 breaches (37 gates) and ~5,000 attackers.",
      "hardened_alt": "Divisional defense plans engineered for multi-brigade mass-breach saturation (dozens of simultaneous breaches) with automatic pre-authorized mobilization of adjacent divisions.",
      "mechanism": "Prevents command-room saturation paralysis and automatically assigns sector ownership to reserve and neighboring units without waiting for manual divisional tasking.",
      "impact_weights": {
        "early_warning": 8,
        "optics_comms": 4,
        "barrier_hold": 16,
        "c2_survival": 14,
        "response_speed": 14
      },
      "affected_fault_nodes": [
        "Surface Fence Breach (114 Breaches)",
        "C2 & Command Paralysis"
      ],
      "epistemic": "official",
      "source": "IDF Operational Probe (Feb 2025) — Times of Israel"
    },
    {
      "id": "V7",
      "name_ar": "Subterranean vs. Surface Defense Asymmetry",
      "name_en": "Subterranean vs. Surface Defense Asymmetry",
      "category": "Technology",
      "oct7_baseline": "Subterranean concrete slurry wall held 100% (0 tunnel breaches) contrasted with a single thin 6m surface fence lacking defense-in-depth or anti-vehicle ditches behind it.",
      "hardened_alt": "Defense-in-depth surface obstacle belt combining earthen berms, anti-vehicle trenches, and secondary defensive lines behind the perimeter (as pursued in 2024–2025 redesigns).",
      "mechanism": "Slows pickup trucks, motorcycles, and bulldozers even after outer fence breaches, buying critical engagement time for aviation and armored units.",
      "impact_weights": {
        "early_warning": 2,
        "optics_comms": 2,
        "barrier_hold": 20,
        "c2_survival": 8,
        "response_speed": 8
      },
      "affected_fault_nodes": [
        "Surface Fence Breach (114 Breaches)"
      ],
      "epistemic": "official",
      "source": "Israel MoD; West Point MWI; Jerusalem Post (2024–2025)"
    },
    {
      "id": "V8",
      "name_ar": "IAF Standby Posture & Transit Lag",
      "name_en": "IAF Standby Posture & Transit Lag",
      "category": "Response",
      "oct7_baseline": "Only two fighter jets and two Apache helicopters on immediate standby (positioned north at Ramat David AFB); first strike at 07:11–07:15 and wider air response at 08:30–10:00+. (Northern Ramat David basing reflected Northern Front / Hezbollah threat prioritization.)",
      "hardened_alt": "Maintaining armed Apache helicopters and strike UAVs on hot alert at southern bases (Ramon and Hatzerim, 10–15 min transit) with autonomous border-engagement rules if ground C2 goes silent.",
      "mechanism": "Closes the critical 06:30–08:30 breakout window by interdicting exposed assault columns and bulldozers at fence gaps before attackers disperse inside towns.",
      "impact_weights": {
        "early_warning": 4,
        "optics_comms": 8,
        "barrier_hold": 14,
        "c2_survival": 10,
        "response_speed": 25
      },
      "affected_fault_nodes": [
        "Delayed Air & Ground Relief",
        "Surface Fence Breach (114 Breaches)"
      ],
      "epistemic": "official",
      "source": "IDF Air Force Probe (Feb 2025) — Times of Israel / The War Zone"
    },
    {
      "id": "V9",
      "name_ar": "Joint-Domain C2 Integration (Land–Sea)",
      "name_en": "Joint-Domain C2 Integration (Land–Sea)",
      "category": "Command",
      "oct7_baseline": "Complete 40-hour communications blackout between the Gaza Division and the Israeli Navy (06:29 Oct 7 – ~22:00 Oct 8).",
      "hardened_alt": "Encrypted joint littoral operations room with redundant communications linking Ashdod Naval Base, the Northern Brigade, and the Zikim sector.",
      "mechanism": "Enables coordinated real-time pursuit of landed maritime teams, preventing coastal withdrawal gaps and prolonged delays in beach clearance.",
      "impact_weights": {
        "early_warning": 4,
        "optics_comms": 10,
        "barrier_hold": 6,
        "c2_survival": 10,
        "response_speed": 10
      },
      "affected_fault_nodes": [
        "Coastal Seam & Land-Sea Comms Gap",
        "C2 & Command Paralysis"
      ],
      "epistemic": "official",
      "source": "IDF Navy Probe (Feb 2025) & Zikim Probe (May 2025)"
    },
    {
      "id": "V10",
      "name_ar": "Forward C2 Base Hardening",
      "name_en": "Forward C2 Base Hardening",
      "category": "Forces",
      "oct7_baseline": "Nahal Oz (850m) and Camp Re'im (6.5 km) operated as unhardened rear camps (single gate sentry, unmanned guard towers, locked heavy weapons); Re'im was neutralized for ~10 hours.",
      "hardened_alt": "Classifying border hubs as fortified combat outposts with manned perimeter towers, accessible heavy weapons, and hardened subterranean backup command centers further from the fence.",
      "mechanism": "Preserves the command nerve center of the 143rd Division and Unit 414, preventing theater-wide blindness and uncoordinated reinforcement routing.",
      "impact_weights": {
        "early_warning": 4,
        "optics_comms": 12,
        "barrier_hold": 8,
        "c2_survival": 25,
        "response_speed": 10
      },
      "affected_fault_nodes": [
        "C2 & Command Paralysis",
        "Tower & EO/IR Optics Blinding"
      ],
      "epistemic": "official",
      "source": "IDF Nahal Oz Probe (Mar 2025) & Camp Re'im Probe (2025)"
    },
    {
      "id": "V11",
      "name_ar": "Access-Road Interdiction (Route 232)",
      "name_en": "Access-Road Interdiction (Route 232)",
      "category": "Response",
      "oct7_baseline": "Fast-moving attacker ambushes sealed Route 232 and key junctions, intercepting and diverting Egoz commandos and delaying IDF arrival in Nir Oz until 13:50.",
      "hardened_alt": "Pre-tasking armored task forces and attack helicopters to clear and hold Route 232 as Priority 1 upon border emergency declaration, paired with protected bypass corridors.",
      "mechanism": "Allows relief brigades and special forces to reach southern kibbutzim (Nir Oz, Kissufim, Be'eri) within the first hour rather than 6–7 hours later.",
      "impact_weights": {
        "early_warning": 0,
        "optics_comms": 2,
        "barrier_hold": 6,
        "c2_survival": 6,
        "response_speed": 20
      },
      "affected_fault_nodes": [
        "Delayed Air & Ground Relief",
        "Isolated Communities & Standby Squads"
      ],
      "epistemic": "official",
      "source": "IDF Nir Oz & Kissufim Probes (Mar–May 2025); Reuters; HRW"
    },
    {
      "id": "V12",
      "name_ar": "Civilian Readiness Squad Armament",
      "name_en": "Civilian Readiness Squad Armament",
      "category": "Forces",
      "oct7_baseline": "Stark local disparity: Sderot's 22-member squad held pistols only, and Kibbutz Nahal Oz's electronic armory lock failed on power loss—contrasting with rifle-armed defenses at Kerem Shalom and Zikim.",
      "hardened_alt": "Keeping rifles, ammunition, and encrypted military radios immediately accessible in Kitat Konenut homes with mechanical off-grid armories and interior locking mechanisms for Mamad safe rooms.",
      "mechanism": "Creates an effective local delay line inside border communities (as demonstrated at Kerem Shalom, Zikim, and Nir Am), preventing instant overrun until army relief arrives.",
      "impact_weights": {
        "early_warning": 2,
        "optics_comms": 4,
        "barrier_hold": 12,
        "c2_survival": 6,
        "response_speed": 12
      },
      "affected_fault_nodes": [
        "Isolated Communities & Standby Squads"
      ],
      "epistemic": "official",
      "source": "IDF Sderot Probe (Apr 2025) & Kerem Shalom Probe (May 2025) — Times of Israel"
    },
    {
      "id": "V13",
      "name_ar": "Tactical Command Cohesion & Entry Initiative",
      "name_en": "Tactical Command Cohesion & Entry Initiative",
      "category": "Response",
      "oct7_baseline": "Documented field breakdowns: Golani withdrawal from Zikim beach, Shaldag pullback and hundreds of troops idling outside Be'eri until 13:30, and ~1,000 troops uncoordinated around Sderot.",
      "hardened_alt": "Strict Mission Command doctrine mandating that the first senior officer arriving at a besieged community assumes unified sector command and initiates immediate entry without awaiting crippled divisional orders.",
      "mechanism": "Converts morning troop arrivals into immediate clearing and rescue formations, cutting attacker dwell time inside communities by 4–7 hours.",
      "impact_weights": {
        "early_warning": 0,
        "optics_comms": 2,
        "barrier_hold": 8,
        "c2_survival": 12,
        "response_speed": 22
      },
      "affected_fault_nodes": [
        "Delayed Air & Ground Relief",
        "C2 & Command Paralysis",
        "Isolated Communities & Standby Squads"
      ],
      "epistemic": "official",
      "source": "IDF Be'eri (Jul 2024), Sderot (Apr 2025) & Zikim (May 2025) Probes"
    },
    {
      "id": "V14",
      "name_ar": "Tactical SIGINT & HUMINT Visibility",
      "name_en": "Tactical SIGINT & HUMINT Visibility",
      "category": "Intelligence",
      "oct7_baseline": "Unit 8200 halted monitoring of Hamas handheld radios (~2022), Hamas relied on hardwired tunnel phones for two years, and Shin Bet human sources lacked visibility into the inner circle.",
      "hardened_alt": "Sustained tactical radio SIGINT collection (Unit 8200) coupled with an independent Red Team reviewing Unit 414 reports and Sept 19 memos outside HaKonceptzya bias.",
      "mechanism": "Raises the probability of capturing final staging cues while counterbalancing institutional confirmation bias that dismissed written pre-attack warnings.",
      "impact_weights": {
        "early_warning": 25,
        "optics_comms": 6,
        "barrier_hold": 4,
        "c2_survival": 6,
        "response_speed": 8
      },
      "affected_fault_nodes": [
        "Early-Warning Blindness"
      ],
      "epistemic": "official",
      "source": "Shin Bet Probe (Mar 2025); NYT; CNN; KAN"
    }
  ],
  "scenario_presets": [
    {
      "id": "oct7_actual",
      "name": "Documented Reality: October 7, 2023",
      "badge": "Officially Documented Event",
      "epistemic": "official",
      "summary": "Simultaneous convergence of all 14 variables at their documented floor: 767 combat troops under 50% holiday leave, absent C-UAS and exposed relay towers, grounded Nahal Oz aerostat, unawakened leadership, two northern Apaches only, 40-hour Navy comms blackout, and restricted arming in local squads like Sderot.",
      "active_hardened_vars": [],
      "projected_outcome": "Immediate collapse of the surface and optical layers (114 breaches / 37 gates), 10-hour paralysis of Camp Re'im HQ, ~1,200 killed and 251 abducted (including 378 killed at Nova and 53 at Nahal Oz), and delayed IDF entry into towns like Nir Oz until 13:50.",
      "military_science_note": "Fully documented historical baseline established across 2024–2025 IDF and Shin Bet probes; demonstrates ~6.5:1 local attacker superiority despite overwhelming strategic asymmetry.",
      "sources": [
        "IDF & Shin Bet Operational Probes (2024–2025)",
        "Times of Israel",
        "CSIS",
        "West Point MWI"
      ]
    },
    {
      "id": "normal_2021_day",
      "name": "Routine Weekday Posture (2021–2023)",
      "badge": "Structural Counterfactual",
      "epistemic": "counterfactual",
      "summary": "Structural sensitivity model assuming the assault occurred on an ordinary weekday without Simchat Torah leave: full battalion manning (V1), operational Nahal Oz aerostat (V3), standard unreduced base guarding (V10), and non-restricted local squad armament (V12)—while retaining HaKonceptzya, zero tower C-UAS, and overnight surprise.",
      "active_hardened_vars": [
        "V1",
        "V3",
        "V12",
        "V10"
      ],
      "projected_outcome": "Reduces local attacker numerical ratio from ~6.5:1 to ~3.2:1 with substantially longer survival of forward bases (Nahal Oz and Re'im) and local standby squads (mirroring Kerem Shalom and Zikim), though the surface fence and exposed masts remain vulnerable to drone blinding (V4/V5) and strategic surprise persists (V2/V14).",
      "military_science_note": "Structural sensitivity comparison grounded in documented force ratios and fault trees—indicating holiday leave sharply amplified collapse severity but was not the sole driver of surface drone blinding and mass breaching.",
      "sources": [
        "Structural sensitivity modeling grounded in IDF Probes (2025) & West Point MWI"
      ]
    },
    {
      "id": "march_of_return_posture",
      "name": "High-Alert Surge (2018–2019 March of Return Posture)",
      "badge": "Structural Counterfactual",
      "epistemic": "counterfactual",
      "summary": "Structural comparison applying the documented readiness standards of peak 2018–2019 March of Return deployments: canceled leaves with surge brigades and >100 snipers (V1), proactive alert posture (V2), functioning optics/aerostats (V3), elevated mobilization ceiling (V6), and active air/C2/local readiness (V8/V9/V10/V12/V13)—while preserving unresolved technical gaps (V4 C-UAS, V5 exposed masts, V14 hardwired tunnels).",
      "active_hardened_vars": [
        "V1",
        "V2",
        "V3",
        "V6",
        "V8",
        "V9",
        "V10",
        "V12",
        "V13"
      ],
      "projected_outcome": "Eliminates strategic surprise and provides troop, fire, and aviation density preventing the fall of command hubs (Re'im/Nahal Oz) and confining breaches to costly localized border engagements, even as cameras and turrets still suffer attrition from commercial drones absent C-UAS (V4).",
      "military_science_note": "Non-deterministic structural comparison illustrating why border enforcement stopped approaches at 100–300m in 2018–2019 (when manpower and anticipation peaked) versus 114 breaches after Smart Barrier completion in 2023.",
      "sources": [
        "Comparative structural model grounded in 2018–2019 March of Return records & IDF Probes (2025)"
      ]
    }
  ],
  "warnings_timeline": [
    {
      "id": "w-01-jericho",
      "date": "2018 / April–May 2022",
      "category": "Military Intelligence",
      "title": "Acquisition of the 'Jericho Wall' (Homat Yericho) Blueprint",
      "recipient": "Unit 8200 leadership, Aman chief Aharon Haliva, and Southern Command briefing (Nov 2022)",
      "content": "Unit 8200 obtained and translated a ~40-page Hamas operational plan detailing rocket saturation, drone strikes blinding fence cameras and turrets, motorcycle and paraglider infiltration, and assaults on IDF bases and kibbutzim.",
      "response": "Dismissed as an 'aspirational/imaginary scenario' beyond Hamas's capabilities; the February 2025 IDF probe concluded Halevi and Finkelman either never reviewed it directly or treated it as inactive.",
      "epistemic": "official",
      "sources": [
        "IDF Operational Probe (Feb 2025)",
        "NYT",
        "Times of Israel"
      ]
    },
    {
      "id": "w-02-foia-letters",
      "date": "March – July 2023 (incl. Mar 19 & Jul 16)",
      "category": "Military Intelligence",
      "title": "Four Strategic Warning Letters From Aman to the Prime Minister",
      "recipient": "Prime Minister Benjamin Netanyahu",
      "content": "In May 2024, responding to a Hatzlacha Freedom of Information request, the IDF Spokesperson confirmed four written Aman warning letters (including two direct assessments by Research Division head Brig. Gen. Amit Sa'ar and parallel letters by Halevi) warning that Iran, Hezbollah, and Hamas viewed the judicial-overhaul crisis as eroding deterrence and creating a 'window of opportunity.'",
      "response": "The Prime Minister's Office denied the letters warned of a Gaza invasion, asserting they addressed regional deterrence (Iran/Hezbollah) while intelligence still assessed Hamas as deterred.",
      "epistemic": "disputed",
      "sources": [
        "IDF FOIA Response to Hatzlacha (May 2024)",
        "Times of Israel",
        "Haaretz",
        "Israel Hayom"
      ]
    },
    {
      "id": "w-03-gallant",
      "date": "March 25, 2023",
      "category": "Security Leadership",
      "title": "Defense Minister Yoav Gallant's Televised National Warning",
      "recipient": "Israeli Government & Public (Televised Address)",
      "content": "Publicly warned that internal rifts over the judicial overhaul had penetrated the IDF and intelligence services, posing a 'clear, immediate, and tangible threat to the security of the state.'",
      "response": "Netanyahu announced Gallant's dismissal the next day before later freezing it; internal political turmoil and reserve-duty friction continued without altering Gaza deterrence doctrine.",
      "epistemic": "official",
      "sources": [
        "Times of Israel",
        "The Guardian"
      ]
    },
    {
      "id": "w-04-analyst-v",
      "date": "July 2023",
      "category": "Military Intelligence",
      "title": "Unit 8200 Veteran Analyst 'V' (Vav) Escalation Email",
      "recipient": "Senior Unit 8200 officers & Southern Command Intelligence",
      "content": "Documented an intensive day-long Hamas drill matching the 'Jericho Wall' blueprint point-for-point, writing: 'I utterly refute that the scenario is imaginary; this is a plan designed to start a war.'",
      "response": "Senior intelligence officers rejected the warning as an 'imaginary scenario' incompatible with HaKonceptzya.",
      "epistemic": "investigative",
      "sources": [
        "NYT",
        "Channel 12",
        "Times of Israel",
        "JPost"
      ]
    },
    {
      "id": "w-05-bar-halevi",
      "date": "July 23 – 25, 2023",
      "category": "Security Leadership",
      "title": "Shin Bet Chief Ronen Bar ('Warning of War') & Halevi Alerts",
      "recipient": "Prime Minister Netanyahu & Political Leadership",
      "content": "Ronen Bar reportedly told Netanyahu on July 23: 'Today I am giving you a warning of war' as regional adversaries felt emboldened by domestic divisions; concurrently, Chief of Staff Herzi Halevi warned (July 23–25) of deteriorating cohesion, readiness, and deterrence.",
      "response": "The Knesset passed the 'reasonableness clause' amendment on July 24, while the security establishment continued viewing the northern front and West Bank—not Gaza—as the acute threat.",
      "epistemic": "investigative",
      "sources": [
        "Times of Israel"
      ]
    },
    {
      "id": "w-06-unit414",
      "date": "Throughout 2023 – September 2023",
      "category": "Field / Unit 414",
      "title": "Unit 414 Tatzpitaniyot Reports, Resident Alerts & Sept 13 Explosion",
      "recipient": "Gaza Division & Northern Brigade Intelligence Officers and Commanders",
      "content": "Nahal Oz observers (including Maya Desiatnik, Yael Rotenberg, and fallen observer Roni Eshel) reported Hamas drills turning 'nearly continuous', operatives studying maps, digging, and running explosive tests on the fence (including the Sept 13 explosion killing 5 Palestinians under conflicting accounts), alongside recurring camera outages.",
      "response": "Senior commanders dismissed reports as 'farmers' or routine leverage for Qatari aid and work permits; Erez Crossing was reopened on September 28.",
      "epistemic": "official",
      "sources": [
        "IDF Nahal Oz Probe (Mar 2025)",
        "Times of Israel",
        "Hadassah Magazine",
        "Lawfare"
      ]
    },
    {
      "id": "w-07-sept19",
      "date": "September 19, 2023 (T-18 Days)",
      "category": "Military Intelligence",
      "title": "Unit 8200 Memo: 'Detailed Raid Training' & 200–250 Hostages Estimate",
      "recipient": "Senior Intelligence Officers incl. Gaza Division Intelligence",
      "content": "Exposed by Israeli public broadcaster KAN (June 2024): detailed live Nukhba training in staging, weapon distribution, storming mock IDF bases and kibbutzim, confiscating phones, and transferring captives, explicitly estimating a Hamas target of 200–250 hostages (against 251 actually abducted on Oct 7).",
      "response": "Despite circulation within Gaza Division intelligence, the document went unheeded and the divisional planning ceiling remained capped at dozens of infiltrators across a few breaches.",
      "epistemic": "investigative",
      "sources": [
        "KAN (June 2024)",
        "Times of Israel",
        "JPost",
        "The Guardian",
        "The Media Line"
      ]
    },
    {
      "id": "w-08-cia",
      "date": "September 28 – October 6, 2023",
      "category": "Foreign Intelligence",
      "title": "Pre-Attack U.S. Intelligence (CIA) Assessments",
      "recipient": "U.S. & Israeli Policymakers and Intelligence Agencies",
      "content": "CNN and CBS News documented three items: (Sept 28) assessment warning Hamas was poised to escalate rocket fire; (Oct 5) general CIA cable warning of elevated risk of Hamas violence; (Oct 6) circulation of Israeli-sourced reporting noting 'unusual activity' near the Gaza border.",
      "response": "Official U.S. caveat: officials stressed none of the reports provided tactical warning or anticipated a ground invasion of this scale, and were treated as routine friction indicators.",
      "epistemic": "investigative",
      "sources": [
        "CNN",
        "CBS News"
      ]
    },
    {
      "id": "w-09-egypt",
      "date": "Late September – October 4, 2023",
      "category": "Foreign Intelligence",
      "title": "Reported Egyptian Warning (Abbas Kamel / Rep. McCaul) vs. Official Denial",
      "recipient": "Israeli Leadership (Disputed)",
      "content": "Yedioth Ahronoth, AP, and WSJ reported Egyptian intelligence chief Abbas Kamel warned Gaza was 'about to explode' and 'something big' was brewing; House Foreign Affairs Chair Rep. Michael McCaul stated (Oct 11, 2023) after a classified briefing: 'We know that Egypt has warned the Israelis three days prior that an event like this could happen.'",
      "response": "Netanyahu's office and National Security Advisor Tzachi Hanegbi categorically denied receiving any advance warning from Egypt, labeling the reports 'fake news.'",
      "epistemic": "disputed",
      "sources": [
        "AP",
        "Times of Israel",
        "JNS",
        "Israel Hayom",
        "Yedioth Ahronot"
      ]
    },
    {
      "id": "w-10-night-sim",
      "date": "Oct 6 ~21:00 – Oct 7 03:03",
      "category": "Overnight Oct 6–7",
      "title": "Overnight Alert Chain: SIM Cards, 10:00 Deferral & 'Tequila' Dispatch",
      "recipient": "Shin Bet, Southern Command, Gaza Division & Police",
      "content": "Dozens of Israeli SIM cards activated inside Gaza from 21:00; midnight assessment (Finkelman & Col. 'A') deferred review to 10:00 AM; Haliva updated in Eilat (~03:00) without joining calls; Shin Bet sent warning cable and dispatched the 'Tequila' team (03:03).",
      "response": "Combat readiness at forward border outposts was never elevated, nor were alerts escalated to the Prime Minister or Defense Minister prior to the assault.",
      "epistemic": "official",
      "sources": [
        "IDF Operational Probe (Feb 2025)",
        "Shin Bet Probe (Mar 2025)",
        "Times of Israel",
        "Israel Hayom"
      ]
    },
    {
      "id": "w-11-predawn-iaf",
      "date": "Oct 7 04:00 – 05:15",
      "category": "Overnight Oct 6–7",
      "title": "Halevi Consultations, 04:45 Air Orders & 05:15 Shin Bet Wrap-Up",
      "recipient": "Chief of Staff Halevi, Operations Directorate & IAF",
      "content": "At 04:45, Halevi and the Operations Directorate ordered augmented Zik UAV coverage (largely unexecuted before 06:29) and tasked two Apache helicopters from Ramat David AFB to reach the south only at 08:00; Shin Bet concluded its overnight assessment at 05:15.",
      "response": "Border outposts stayed on routine dawn stand-to; neither Nova festival organizers nor adjacent combat units were alerted.",
      "epistemic": "official",
      "sources": [
        "IDF & Air Force Probes (Feb 2025)",
        "IDF Nova Probe (Apr 2025)",
        "Israel Hayom",
        "JNS"
      ]
    },
    {
      "id": "w-12-gil-braverman",
      "date": "Oct 7 06:13 – 06:44",
      "category": "Overnight Oct 6–7",
      "title": "Avi Gil Notice (06:13), 06:29 Call, 06:40 Briefing & Protocol-Edit Probe",
      "recipient": "Military Secretary Avi Gil & Prime Minister Netanyahu",
      "content": "Shin Bet chief's bureau head alerted Maj. Gen. Avi Gil at 06:13; Gil woke Netanyahu via WhatsApp at 06:29 as firing began and briefed him on a secure line (06:40–06:44): 'We are at war.' Lahav 433 police later investigated PMO Chief of Staff Tzachi Braverman for altering the 06:40 minutes timestamp to 06:29.",
      "response": "Braverman admitted editing the timestamp claiming he believed it was a clerical error; police recommended indictment pending the Attorney General, while Netanyahu and Likud dismissed Gil's testimony as politically motivated.",
      "epistemic": "disputed",
      "sources": [
        "Times of Israel",
        "Lahav 433 Police Investigation Reports (2025–2026)"
      ]
    }
  ],
  "exposed_vs_hidden": [
    {
      "dimension": "Overarching Strategic & Operational Blueprint",
      "exposed_in_files": "Full ~40-page 'Jericho Wall' plan (2018 & 2022) held by Unit 8200: rocket saturation, drone blinding of towers, paragliders, motorcycles, and overrunning bases and kibbutzim.",
      "concealed_by_hamas": "Exact H-hour and final go-order: restricted to a tiny inner circle (Sinwar/Deif) via hardwired underground tunnel landlines for roughly two years—completely off cellular, radio, and internet networks.",
      "analytical_note": "The operational methodology was not unknown to Israeli intelligence; only the execution timestamp remained hidden, while the exposed blueprint was cognitively dismissed in advance.",
      "source": "IDF Probe (Feb 2025); NYT; CNN; West Point MWI"
    },
    {
      "dimension": "Live Rehearsals & Target Hostage Volume",
      "exposed_in_files": "Analyst 'V' email (July 2023), Unit 8200 Sept 19, 2023 memo ('Detailed Raid Training' projecting 200–250 hostages), and overtly filmed 'Strong Pillar' drills (2020–Sept 2023).",
      "concealed_by_hamas": "Direct tactical field comms: Unit 8200 ceased monitoring handheld radios (~2022), and Shin Bet human sources queried on the night of Oct 6–7 possessed no knowledge of launch timing.",
      "analytical_note": "The Sept 19 memo's 200–250 hostage estimate matched the actual toll (251 abducted) almost verbatim, undercutting narratives of total blindness to capability and intent.",
      "source": "KAN (Jun 2024); Shin Bet Probe (Mar 2025); NYT"
    },
    {
      "dimension": "Barrier Reconnaissance & Local Vulnerabilities",
      "exposed_in_files": "Repeated Unit 414 Tatzpitaniyot reports logging map checks, dead-zone probing, and fence explosive tests (Aug–Sept 2023, including the Sept 13 blast).",
      "concealed_by_hamas": "The transition moment from friction to invasion, coupled with Hamas harvesting soldiers' social-media posts to construct full-scale mockups of Nahal Oz base and envelope communities inside Gaza.",
      "analytical_note": "Recurring September 2023 border demonstrations induced institutional alert fatigue, dulling command sensitivity to real approaches against the fence.",
      "source": "IDF Nahal Oz Probe (Mar 2025); Times of Israel; TNSR"
    },
    {
      "dimension": "Political, Security & Foreign Warnings",
      "exposed_in_files": "Four Aman warning letters to Netanyahu (Mar–Jul 2023), Gallant/Bar/Halevi alerts, CIA cables (Sept 28–Oct 6), and contested reports of an Egyptian warning.",
      "concealed_by_hamas": "A sustained strategic deception campaign dating to 2022, including abstaining from major participation in the May 2023 PIJ round and cultivating an image of prioritizing governance and work permits.",
      "analytical_note": "Reopening Erez Crossing on Sept 28 reinforced political and military conviction that border unrest had resolved into a standard economic accommodation.",
      "source": "IDF FOIA (May 2024); CNN; AP; Times of Israel"
    },
    {
      "dimension": "Overnight Analytical Bottleneck (Oct 6–7)",
      "exposed_in_files": "Detection of dozens of Israeli SIM activations inside Gaza starting at 21:00 and anomalous cues prompting Shin Bet's 03:03 dispatch of the 'Tequila' team.",
      "concealed_by_hamas": "Maintaining strict operational silence among assault units until final pre-dawn staging, keeping indicators below the Israeli leadership's threshold of 'full certainty.'",
      "analytical_note": "Confirmation bias (HaKonceptzya) imposed benign explanations on every anomaly, substituting a deferred 10:00 AM review for immediate combat mobilization.",
      "source": "IDF Probe (Feb 2025) & Shin Bet Probe (Mar 2025)"
    }
  ],
  "anomalies_registry": [
    {
      "id": "AN1",
      "category": "Forces & Deployment",
      "title": "Redeployment of Two Commando Companies (~100 Troops) to Huwara Two Days Prior",
      "official_record": "On October 5, 2023, two Commando Brigade companies (including Egoz elements) were transferred from the Gaza perimeter to Huwara in the West Bank after a shooting attack. The IDF clarified that the four routine Gaza Division battalions were not withdrawn and the two companies were holiday reinforcements, while Spokesperson Daniel Hagari confirmed the decision fell under official probes; Egoz had to race back south on Oct 7 morning. The redeployment followed a shooting at an Israeli family vehicle in Huwara and far-right MK Zvi Sukkot erecting a makeshift sukkah on Huwara's main highway, triggering settler clashes that pulled additional IDF companies from the south.",
      "critical_question": "Why was the Gaza envelope's elite mobile reserve pulled away 48 hours before a holiday weekend despite the Sept 19 memo, Unit 414 warnings, and elevated border friction?",
      "epistemic": "official",
      "sources": [
        "Kan",
        "Times of Israel",
        "Haaretz",
        "IDF Spokesperson Briefings"
      ]
    },
    {
      "id": "AN2",
      "category": "Forces & Deployment",
      "title": "~50% Simchat Torah Holiday Leave & Erez Reopening on the 1973 Anniversary",
      "official_record": "Following de-escalation understandings, Erez Crossing reopened on September 28, 2023, and roughly half of Gaza Division combat personnel went on holiday leave—leaving just 767 soldiers across 65 km immediately after the 50th anniversary of the October 1973 war, which Defense Minister Gallant himself cited in late-September warnings. This 767-troop floor rested directly on multi-year ground-force reductions under the IDF's 'small, smart army' doctrine—Plan Gideon (2015–2019) and Plan Momentum/Tnufa (2020)—which trimmed maneuver battalions in favor of standoff sensors and cyber capabilities.",
      "critical_question": "Why did the 50th anniversary of the 1973 holiday surprise attack fail to trigger a higher readiness floor and active armored reserve along the Gaza line?",
      "epistemic": "official",
      "sources": [
        "IDF Operational Probes (Feb–Mar 2025)",
        "Times of Israel",
        "JNS",
        "i24News"
      ]
    },
    {
      "id": "AN3",
      "category": "Civilian & Local",
      "title": "Rifle Restrictions & Disarmament of Local Standby Squads (Sderot & Nahal Oz)",
      "official_record": "During 2022–2023, the IDF tightened civilian-squad weapon controls due to arms theft and confidence in the Smart Barrier. In Sderot, rifles were collected in 2022 and reissue stalled over safe-storage disputes, leaving a 22-member squad armed with pistols only (Apr 2025 probe). At Kibbutz Nahal Oz, a power outage disabled the electronic lock on the central rifle armory. As an operational V12/V13 control case, Kibbutz Nir Am security coordinator Inbal Lieberman (26) broke protocol early to open the armory, arm the standby squad, and position defenders around the perimeter—resulting in 0 breach inside Nir Am.",
      "critical_question": "Why was there neither a mechanical off-grid override nor emergency re-arming of front-line communities amid rising September 2023 border unrest?",
      "epistemic": "official",
      "sources": [
        "IDF Sderot Probe (Apr 2025)",
        "Times of Israel",
        "Haaretz"
      ]
    },
    {
      "id": "AN4",
      "category": "Civilian & Local",
      "title": "Relocation & Extension of the Nova Festival Without Alerting Combat Units",
      "official_record": "Roughly two days before the event, the festival was relocated to the Re'im parking area (~5–6 km from Gaza) and extended into Saturday morning over the objection of divisional operations officer Lt. Col. Sahar Fogel (due to rocket risk). The April 2025 probe confirmed >3,500 attendees were present without informing nearby units, and Hamas stumbled upon it by chance at ~08:12, leaving 378 killed and 44 abducted.",
      "critical_question": "Why was no dispersal or evacuation order issued for thousands of civilians gathered kilometers from the fence after SIM activations and the pre-dawn 'Tequila' dispatch?",
      "epistemic": "official",
      "sources": [
        "IDF Nova Festival Probe (Apr 2025)",
        "Times of Israel",
        "Haaretz",
        "JPost"
      ]
    },
    {
      "id": "AN5",
      "category": "Overnight Decisions",
      "title": "Conflicting Dawn Patrol Accounts (05:20–05:34) & Shalom Sheetrit Testimony",
      "official_record": "Official probes documented routine low-threat dawn stand-to (Konenut Im HaShachar) at 05:30–05:34 across Paga, Kissufim, and Nahal Oz without heightened alerts. Conversely, wounded Golani soldier Shalom Sheetrit testified at a Knesset caucus (July 17, 2025) that his unit received a ~05:20 message ordering 'no fence patrols until 09:00'—a claim unconfirmed by official probes or independent journalism.",
      "critical_question": "Was there a localized directive holding patrols off the fence to avoid friction or a local comms misinterpretation, or routine stand-down confusion never publicly investigated on its own?",
      "epistemic": "disputed",
      "sources": [
        "IDF Operational Probes (Feb–May 2025)",
        "Knesset Caucus Testimony (Jul 17, 2025)",
        "Times of Israel",
        "JPost"
      ]
    },
    {
      "id": "AN6",
      "category": "Overnight Decisions",
      "title": "Overnight Decision Paralysis (Eilat, Non-Wakeup, 04:45 Orders & 06:40 Minutes)",
      "official_record": "Deferral of assessment to 10:00 AM, Aman chief Haliva remaining outside consultations in Eilat after a 03:00 update, non-awakening of Netanyahu and Gallant, 04:45 scheduling of two northern Apaches for 08:00 alongside unexecuted Zik UAV orders, and the subsequent Lahav 433 police probe into Tzachi Braverman altering the 06:40 briefing timestamp. February 2025 IDF probes confirmed Southern Command chief Finkelman, Chief of Staff Halevi, and Operations chief Basiuk deliberately restricted visible fence alerts at 04:00 to avoid 'burning intelligence sources' (exposing Israeli SIM monitoring inside Gaza), while 04:45 Zik UAV orders went unexecuted pre-06:29.",
      "critical_question": "How did every military and political escalation gate converge on sequential deferrals right up to the exact minute the invasion began?",
      "epistemic": "official",
      "sources": [
        "IDF Operational Probe (Feb 2025)",
        "Shin Bet Probe (Mar 2025)",
        "Times of Israel",
        "Israel Hayom"
      ]
    },
    {
      "id": "AN7",
      "category": "Tech & Facilities",
      "title": "Technical Maintenance Neglect & Rear-Base Classification of Border Hubs",
      "official_record": "Nahal Oz aerostat grounded for days awaiting maintenance, Unit 8200 terminating handheld radio monitoring (~2022), only two fighters and two northern Apaches on hot standby, 40-hour Navy blackout, and Nahal Oz (850m) plus Camp Re'im (6.5 km) operating unfortified without manned perimeter towers. Standby Apache helicopters were stationed north at Ramat David under Northern Front (Hezbollah) prioritization, and after C4I collapsed, the IDF General Staff in Tel Aviv initially learned the scale of the invasion via WhatsApp groups and live TV broadcasts.",
      "critical_question": "How could an intelligence outpost and divisional headquarters on an active frontier operate under looser security than rear installations while accruing outages in systems marketed as manpower substitutes?",
      "epistemic": "official",
      "sources": [
        "IDF Nahal Oz Probe (Mar 2025)",
        "IDF Air Force & Navy Probes (Feb 2025)",
        "NYT"
      ]
    },
    {
      "id": "AN8",
      "category": "Governance & Inquiry",
      "title": "State Commission Deadlock (2024–2026), HCJ Ruling & Hannibal Disputes",
      "official_record": "Netanyahu resisted an independent State Commission of Inquiry (Va'adat Hakira Mamlachtit) for three years, and the High Court of Justice ruled (June 29, 2026) barring State Comptroller Matanyahu Englman from auditing strategic core issues; in early December 2026 Netanyahu pitched a mutually agreed judge-led panel inside a unity-government offer rejected by Gadi Eisenkot's camp (leaving no commission formed). Accounts also diverge on tactical Hannibal Directive orders (Gallant's Feb 2025 localized acknowledgment, Haaretz July 2024 report, and UN COI's >=14 civilian estimate vs. Be'eri and Efrat Katz probes).",
      "critical_question": "How can discrepancies across official probes, overnight decision logs, and senior accountability be authoritatively resolved absent an independent State Commission with full subpoena powers through late 2026?",
      "epistemic": "disputed",
      "sources": [
        "Times of Israel (Jun & Dec 2026)",
        "JPost",
        "Haaretz (Jul 2024)",
        "UN COI (A/HRC/56)",
        "IDI"
      ]
    }
  ],
  "comparison_2018_2023": [
    {
      "dimension": "1. Advance Warning & Predictability",
      "march_2018_2019": "High and publicly announced: weeks of open mobilization (launching on Land Day, March 30, 2018) with a predictable weekly Friday schedule and advertised peak dates (May 14, 2018; March 30, 2019).",
      "oct7_2023": "Complete strategic surprise: zero activated operational warning despite holding 'Jericho Wall', the Sept 19 memo, and overnight Oct 6–7 SIM signals filtered out under HaKonceptzya.",
      "delta_analysis": "Shifting from a pre-announced, time-and-space-bounded event to a holiday-dawn surprise eliminated the defender's pre-staging advantage.",
      "epistemic": "official",
      "source": "UN OCHA; PalQuest; IDF Operational Probes (Feb–Mar 2025)"
    },
    {
      "dimension": "2. Troop Density, Leave Posture & Snipers",
      "march_2018_2019": "Maximum reinforcement surge: Southern Command leaves canceled, >100 elite snipers deployed along berms (March 2018), surging to 3 additional brigades plus an artillery battalion (March 2019).",
      "oct7_2023": "Skeleton holiday garrison: ~50% of Gaza Division combat personnel on holiday leave (only 767 combat troops across 65 km) plus two commando companies transferred to Huwara on Oct 5.",
      "delta_analysis": "The local force ratio swung from dense, fortified defensive superiority on berms to a ~1:6.5 local numerical deficit, rooted in multi-year ground cuts under Plan Gideon (2015–2019) and Plan Momentum/Tnufa (2020) ('small, smart army' doctrine).",
      "epistemic": "official",
      "source": "IDF; Times of Israel; The Guardian; IDF Probes (2025)"
    },
    {
      "dimension": "3. Optical Coverage, Aerostats & Drones",
      "march_2018_2019": "Uncontested continuous aerial and optical oversight supplemented by tear-gas-dropping quadcopters; burning tire smoke caused localized obscuration without disabling any tower or relay.",
      "oct7_2023": "Synchronized blinding and degraded readiness: DJI drones, snipers, and explosives neutralized cameras, towers, and Roeh-Yoreh turrets within minutes while the Nahal Oz aerostat had already been inoperable for days.",
      "delta_analysis": "Airspace and towers were completely uncontested for the defender in 2018–2019, yet became vulnerable targets for low-cost blinding in 2023.",
      "epistemic": "official",
      "source": "UN COI (A/HRC/40/74); Washington Post; IDF Nahal Oz Probe (Mar 2025)"
    },
    {
      "dimension": "4. Rules of Engagement (ROE) & Command Chain",
      "march_2018_2019": "Pre-briefed centralized command: judicially upheld ROE (HCJ 3003/18) authorizing shots below the knee (later ankle) against designated 'key inciters' with company/battalion commander approval per shot.",
      "oct7_2023": "Command decapitation and improvisation: direct assaults on Camp Re'im HQ and Nahal Oz Unit 414 paralyzed centralized C2 for hours, delaying organized air and ground relief.",
      "delta_analysis": "In 2018–2019 the chain of command operated calmly in a controlled environment; in 2023 the command nodes themselves were the opening targets.",
      "epistemic": "official",
      "source": "Israel High Court HCJ 3003/18; Haaretz (Mar 2020); IDF Probes (2025)"
    },
    {
      "dimension": "5. Physical Fortification Status",
      "march_2018_2019": "Legacy wire fence and patrol road while the subterranean concrete slurry wall remained under construction (2017–2021) and the maritime barrier finished in late 2018/early 2019.",
      "oct7_2023": "Completed 'Iron Wall' Smart Barrier (Dec 2021 — 65 km / NIS 3.5B): subterranean layer held 100% (0 tunnels) while the surface fence fell to explosives and bulldozers (114 breaches).",
      "delta_analysis": "Engineering paradox: the physically weaker legacy fence held in 2018–2019 with dense manpower, whereas the advanced Smart Barrier failed in 2023 once manpower thinned and sensors were blinded.",
      "epistemic": "official",
      "source": "Israel MoD (Dec 2021); IDF Probe (Feb 2025); West Point MWI"
    },
    {
      "dimension": "6. Buffer Zone Enforcement (300m / 100m ARA)",
      "march_2018_2019": "Active, strict enforcement of the 300m and 100m zones under closed military zone declarations, preventing any sustained mass breach beyond localized wire-cutting incidents.",
      "oct7_2023": "Normalized friction followed by saturation collapse: months of normalized fence approaches ('farmers' and Sept 2023 protests) dulled warning thresholds before 114 simultaneous breaches and 37 forced gates.",
      "delta_analysis": "Treating recurring border friction as routine eroded forward deterrence along the 100-meter line.",
      "epistemic": "official",
      "source": "UN COI (2019); Yesh Din; Unit 414 Testimonies; IDF Probes (2025)"
    },
    {
      "dimension": "7. Threat Profile & Operational Tempo",
      "march_2018_2019": "Five fixed daytime encampments (300–700m from the fence), predominantly civilian (peak ~40,000), involving stones, tire smoke, incendiary kites/balloons (~30,000–34,000 dunams burned), night confusion units, and sporadic gunfire (1 Israeli military fatality: Staff Sgt. Aviv Levi, July 2018).",
      "oct7_2023": "Integrated multi-domain dawn invasion: thousands of rockets, blinding drones, explosives and bulldozers, motorized columns, powered paragliders, and fast boats hitting bases and towns simultaneously.",
      "delta_analysis": "The threat profile shifted fundamentally from low-intensity crowd friction around 5 known sites to synchronized combined-arms assault along 65 km.",
      "epistemic": "official",
      "source": "UN OCHA; UN COI (2019); IDF Probes (2025); West Point MWI"
    }
  ],
  "march_casualty_ledger": [
    {
      "source_org": "UN Office for the Coordination of Humanitarian Affairs (UN OCHA)",
      "scope": "Full two-year span (March 2018 – March 2020)",
      "fatalities": "214 Palestinian fatalities (including 46 children) in demonstrations (broader press tallies reach 223–277) + 1 Israeli military fatality",
      "injuries": ">36,100 injured (~8,800 children); >8,000 by live ammunition (~88% limb wounds; 156 limb amputations)",
      "affiliation_finding": "UN OCHA humanitarian snapshots do not categorize victims by factional affiliation.",
      "notes": "Records 18 killed and >1,400 injured on opening day (March 30, 2018), and 60–62 killed at the May 14–15, 2018 peak."
    },
    {
      "source_org": "UN Independent Commission of Inquiry (UN COI — A/HRC/40/74)",
      "scope": "March – December 2018 only (demonstration sites)",
      "fatalities": "189 fatalities (183 by live fire; including 35 children, 3 paramedics, and 2 journalists)",
      "injuries": "6,106 injured by live ammunition at protest sites (plus thousands from tear gas and shrapnel)",
      "affiliation_finding": "29 of 189 (~15.3%) identified as members of organized armed groups; 18 undetermined; majority assessed as civilians.",
      "notes": "Concluded demonstrations were civilian in nature governed by international human rights law (IHRL), and targeting persons posing no imminent threat to life may constitute war crimes."
    },
    {
      "source_org": "Meir Amit Center (ITIC), Official Israeli Position & Hamas Statement",
      "scope": "Background screening of fatalities & May 14–15, 2018 peak",
      "fatalities": "Gaza Health Ministry recorded 62 fatalities on May 14–15; 1 IDF soldier killed (Staff Sgt. Aviv Levi, July 20, 2018) and ~30,000–34,000 dunams burned.",
      "injuries": "Israel's Foreign Ministry rejected the UN report, arguing Hamas steered crowds as cover for breaches and arson.",
      "affiliation_finding": "ITIC: ~80%–84% of reviewed fatalities were faction operatives or affiliated with Hamas security organs (~67%+ Hamas). Salah al-Bardawil (Hamas, May 2018): 50 of 62 (~81%) killed on May 14–15 were Hamas members.",
      "notes": "Illustrates the sharp methodological divide between 'direct participation in hostilities at the moment of firing' (UN) versus 'general organizational/security affiliation' (ITIC)."
    },
    {
      "source_org": "Israel High Court (HCJ 3003/18), IDF FFAM & Yesh Din",
      "scope": "Judicial review & military accountability track (2018–2021)",
      "fatalities": "231 fatality incidents referred to the General Staff Fact-Finding Assessment Mechanism (FFAM) per Yesh Din's 'Killing Time' report.",
      "injuries": "Virtually no criminal probes opened into non-fatal injuries (which involved Ruger 10/22 rifles and shifting aimpoints from knee to ankle).",
      "affiliation_finding": "A unanimous 3-justice High Court panel (May 24, 2018: Hayut, Melcer, Hendel) upheld IDF ROE under a hybrid IHL framework.",
      "notes": "Roughly ~17 military criminal investigations were opened, yielding a single plea-bargain conviction in Oct 2019 (Othman Rami Halles—age 14 per UN/B'Tselem vs. 15 per WAFA/press; sentenced to 30 days military labor and demotion)."
    }
  ],
  "israeli_tech_stack": [
    {
      "id": "tech-01",
      "layer": "Space & Air",
      "name": "Ofek Reconnaissance Satellites (Unit 9900)",
      "oem": "Israel Aerospace Industries (IAI)",
      "role": "Electro-optical and synthetic-aperture radar (SAR) imagery and strategic geospatial change detection over Gaza and the region.",
      "deployment_scope": "Low Earth Orbit operated by Unit 9900 (Geospatial Intelligence).",
      "oct7_status": "Functioned at full strategic capacity; imaged prior training facilities and mockups without generating a tactical pre-dawn warning.",
      "epistemic": "official",
      "source": "IAI; Times of Israel"
    },
    {
      "id": "tech-02",
      "layer": "Space & Air",
      "name": "Strategic ISR Aircraft — Squadron 122 'Nachshon' (Shavit / Eitam / Oron MARS²)",
      "oem": "IAI / ELTA Systems on Gulfstream GV/G550 airframes",
      "role": "Airborne SIGINT (Shavit), 360-degree CAEW radar early warning (Eitam EL/W-2085), and AI-driven multi-target tracking (Oron MARS²).",
      "deployment_scope": "Nevatim AFB (multi-theater strategic coverage).",
      "oct7_status": "Strategic assets not tactically airborne at the opening moment of the surprise assault.",
      "epistemic": "official",
      "source": "IAF; IAI; Forbes; Times of Israel"
    },
    {
      "id": "tech-03",
      "layer": "Space & Air",
      "name": "Heron TP ('Eitan') MALE UAV",
      "oem": "Israel Aerospace Industries (IAI)",
      "role": "Long-endurance medium-altitude strategic reconnaissance, maritime patrol, and fire-support missions.",
      "deployment_scope": "Persistent aerial oversight across Gaza and the Mediterranean littoral.",
      "oct7_status": "Sparse airborne UAV coverage at holiday dawn precluded immediate full-border tracking at 06:29.",
      "epistemic": "official",
      "source": "IAI; IDF Feb 2025 Probe"
    },
    {
      "id": "tech-04",
      "layer": "Space & Air",
      "name": "Hermes 900 ('Kochav') & Hermes 450 ('Zik') Tactical UAVs",
      "oem": "Elbit Systems",
      "role": "24/7 workhorse platforms for reconnaissance, persistent tracking, and precision strikes over Gaza.",
      "deployment_scope": "IAF tactical UAV squadrons.",
      "oct7_status": "The 04:45 Operations Directorate directive to increase Zik UAV sorties went largely unexecuted before the 06:29 assault.",
      "epistemic": "official",
      "source": "Elbit Systems; IDF Air Force Probe (Feb 2025); Israel Hayom"
    },
    {
      "id": "tech-05",
      "layer": "Space & Air",
      "name": "Skylark Tactical Mini-UAV",
      "oem": "Elbit Systems",
      "role": "Man-portable close reconnaissance at battalion and brigade levels.",
      "deployment_scope": "Infantry and armored battalions within the Gaza Division.",
      "oct7_status": "Limited operational impact during opening hours as ground units were pinned down and outnumbered.",
      "epistemic": "official",
      "source": "IDF; Elbit Systems"
    },
    {
      "id": "tech-06",
      "layer": "Space & Air",
      "name": "SkyStar Tethered Surveillance Aerostats (RT LTA) — With Tal Shamayim Scope Note",
      "oem": "RT LTA Systems + Controp EO/IR Payloads",
      "role": "Persistent elevated visual and thermal surveillance over Gaza envelope contact lines.",
      "deployment_scope": "Gaza envelope outposts (including Nahal Oz). Precision note: the Tal Shamayim (Sky Dew) aerostat operated exclusively in northern Israel (Lower Galilee), not on the Gaza front.",
      "oct7_status": "Nahal Oz aerostat had been grounded for days awaiting maintenance (5 balloon-unit soldiers killed), alongside outages on other border aerostats.",
      "epistemic": "official",
      "source": "IDF Nahal Oz Probe (Mar 2025); Times of Israel; The Defense Post"
    },
    {
      "id": "tech-07",
      "layer": "Ground & Subterranean",
      "name": "Subterranean Slurry Wall & Embedded Seismic/Acoustic Sensor Grid",
      "oem": "Israel MoD + Solel Boneh/Cementcal + Danya Cebus/Geo Danya + Elbit",
      "role": "Blocking and detecting offensive cross-border tunnels along 65 km.",
      "deployment_scope": "Entire Gaza land perimeter (completed Dec 2021; official total barrier cost NIS 3.5B).",
      "oct7_status": "100% intact performance (0 infiltrations via cross-border tunnels on October 7).",
      "epistemic": "official",
      "source": "Israel MoD (Dec 2021); IDF Feb 2025 Probe"
    },
    {
      "id": "tech-08",
      "layer": "Ground & Subterranean",
      "name": "6m Galvanized Smart Fence & Fiber-Optic PIDS (SafeFence)",
      "oem": "Magal/Senstar + Elbit Systems + Yehuda Group",
      "role": "Cut, climb, and vibration detection designed to delay infiltrators until patrols respond.",
      "deployment_scope": "65 km surrounding the Gaza Strip.",
      "oct7_status": "Breached at 114 points (including 37 gates) by explosives and bulldozers once optical and remote-fire support collapsed.",
      "epistemic": "official",
      "source": "IDF Feb 2025 Probe; Times of Israel; Who Profits"
    },
    {
      "id": "tech-09",
      "layer": "Ground & Subterranean",
      "name": "Unit 414 ('Nesher') & Mobile Recon Vehicles (Granite & RAC)",
      "oem": "IDF + IAI/ELTA (Granite on Ford F-550 chassis)",
      "role": "Combat intelligence collection, operating fixed surveillance rooms, and mobile observation with telescopic masts and X-band radar.",
      "deployment_scope": "Nahal Oz and sister operations rooms plus Gaza Division field detachments.",
      "oct7_status": "Nahal Oz operations room was overrun and torched (16 female Unit 414 observers killed, 7 abducted); their repeated 2023 warnings had been brushed aside.",
      "epistemic": "official",
      "source": "IDF Nahal Oz Probe (Mar 2025); Defense Update; Defense News"
    },
    {
      "id": "tech-10",
      "layer": "Ground & Subterranean",
      "name": "Electro-Optical & Thermal Payloads (Controp / Matan / Elbit Long View & SupervisIR)",
      "oem": "Controp Precision Technologies & Elbit Systems",
      "role": "Long-range day/night observation and target designation atop border masts and outposts.",
      "deployment_scope": "Dozens of surveillance towers and masts along 65 km.",
      "oct7_status": "Optics and power feeds were knocked out by drones and snipers in the opening minutes, blinding operations rooms.",
      "epistemic": "investigative",
      "source": "Globes; Controp; Washington Post; Defense News"
    },
    {
      "id": "tech-11",
      "layer": "Ground & Subterranean",
      "name": "ELM-2112 Persistent Ground Surveillance Radar",
      "oem": "Israel Aerospace Industries / ELTA Systems",
      "role": "24/7 detection and classification of personnel, vehicles, low-flying drones, and coastal targets.",
      "deployment_scope": "Land and littoral sectors of the Gaza envelope.",
      "oct7_status": "Degraded by tower and power strikes while overwhelmed by thousands of simultaneous targets across 114 breaches.",
      "epistemic": "investigative",
      "source": "IAI/ELTA official specs; Washington Post"
    },
    {
      "id": "tech-12",
      "layer": "Ground & Subterranean",
      "name": "Unmanned Border Patrol Vehicles (Guardium & Jaguar UGV)",
      "oem": "G-NIUS (IAI/Elbit) & IAI/IDF Ground Forces (6x6 Jaguar)",
      "role": "Automated Hoover Road patrols armed with a 7.62mm machine gun (Jaguar) and thermal/radar sensors.",
      "deployment_scope": "Gaza Division perimeter patrols (Jaguar unveiled in 2021).",
      "oct7_status": "Limited numbers of autonomous ground vehicles could not substitute for severe shortages in manned infantry and armor.",
      "epistemic": "official",
      "source": "IDF; Defense News; Jerusalem Post"
    },
    {
      "id": "tech-13",
      "layer": "Intelligence & C4I",
      "name": "Unit 8200 (SIGINT, Cyber & Big-Data Collection)",
      "oem": "IDF Military Intelligence Directorate (Aman)",
      "role": "Communications interception, cyber collection, and AI-assisted data fusion (holding 'Jericho Wall' and the Sept 19 memo).",
      "deployment_scope": "Comprehensive signals and digital monitoring of the Gaza Strip.",
      "oct7_status": "Ceased monitoring handheld Hamas radios (~2022) and lacked access to hardwired tunnel phones; warnings it did produce (incl. 200–250 hostages estimate) were dismissed.",
      "epistemic": "official",
      "source": "IDF Aman Probe (Feb 2025); NYT; KAN"
    },
    {
      "id": "tech-14",
      "layer": "Intelligence & C4I",
      "name": "Unit 504 (Military Human Intelligence — HUMINT)",
      "oem": "IDF Military Intelligence Directorate (Aman)",
      "role": "Human-source recruitment and field interrogation complementing technical collection.",
      "deployment_scope": "Gaza Strip and adjacent theaters.",
      "oct7_status": "Like Shin Bet, lacked human-source penetration inside Hamas's closed execution circle.",
      "epistemic": "official",
      "source": "Times of Israel; 2025 Operational Probes"
    },
    {
      "id": "tech-15",
      "layer": "Intelligence & C4I",
      "name": "'The Tool' (Shin Bet HaKli — 2002 ISA Law)",
      "oem": "Israel Security Agency (Shin Bet)",
      "role": "Comprehensive cellular metadata repository logging locations, cell towers, and timestamps across Israeli networks and Palestinian traffic routed through them.",
      "deployment_scope": "Israel, West Bank, and Gaza (publicly acknowledged during 2020 COVID tracking).",
      "oct7_status": "Detected 'dozens' of Israeli SIM activations on the night of Oct 6–7, though analytical framing downplayed their urgency.",
      "epistemic": "official",
      "source": "Brookings; Haaretz; Shin Bet Probe (Mar 2025)"
    },
    {
      "id": "tech-16",
      "layer": "Intelligence & C4I",
      "name": "Hoshen / Tzayad / Torch-X C4I Backbone & Vered Harim Cellular",
      "oem": "IDF C4I Directorate (LOTEM/Hoshen) + Elbit (Torch-X) + Motorola (Vered Harim TETRA)",
      "role": "Digital battle-management backbone and encrypted military cellular communications.",
      "deployment_scope": "Gaza Division, Southern Command, and deployed tactical units.",
      "oct7_status": "Exposed relay towers and junctions were destroyed (e.g., Kissufim), while Navy liaison suffered a 40-hour blackout.",
      "epistemic": "investigative",
      "source": "Defense Update; Washington Post; Elbit Systems"
    },
    {
      "id": "tech-17",
      "layer": "Maritime & Littoral",
      "name": "Zikim Three-Layer Maritime Barrier",
      "oem": "Olenik Civil Engineering / Israel MoD",
      "role": "Armored boulder breakwater and sea fence (~200m x 50m x 6m) blocking shallow littoral infiltration.",
      "deployment_scope": "Zikim coastline north of Gaza (built 2018–2019; NIS 20–25M).",
      "oct7_status": "Flanked seaward by high-speed boats (2 of 7 boats reached Zikim Beach).",
      "epistemic": "official",
      "source": "Israel MoD; Globes; IDF Zikim Probe (May 2025)"
    },
    {
      "id": "tech-18",
      "layer": "Maritime & Littoral",
      "name": "Automated Diver Detection Sonar (DSIT AquaShield DDS)",
      "oem": "DSIT Solutions",
      "role": "Automated underwater detection of combat divers and swimmer delivery vehicles (SDVs).",
      "deployment_scope": "Gaza/Zikim littoral and maritime boundary.",
      "oct7_status": "The Oct 7 raid used fast surface boats rather than silent combat divers.",
      "epistemic": "investigative",
      "source": "Israel Hayom; Times of Israel; Algemeiner"
    },
    {
      "id": "tech-19",
      "layer": "Maritime & Littoral",
      "name": "Advanced Coastal Surveillance Radar (ELM-2226 ACSR)",
      "oem": "Israel Aerospace Industries / ELTA Systems",
      "role": "24/7 all-weather detection of small rubber dinghies and low-RCS surface vessels.",
      "deployment_scope": "Ashdod Naval Base covering the Gaza coastline.",
      "oct7_status": "Detected approaching assault craft, allowing the Navy to intercept 5 of 7 boats at sea.",
      "epistemic": "investigative",
      "source": "IAI; Israel Defense; Jerusalem Post"
    },
    {
      "id": "tech-20",
      "layer": "Maritime & Littoral",
      "name": "Naval Squadron 916 (Super Dvora Mk III / Shaldag) & Snapir Unit",
      "oem": "Israeli Navy (Ashdod Naval Base)",
      "role": "Fast maritime interception patrols and harbor/coastal protection.",
      "deployment_scope": "Gaza maritime boundary.",
      "oct7_status": "Intercepted 5 boats and killed most crews, but a 40-hour land-sea blackout prevented coordinated pursuit of the 2 boats that landed.",
      "epistemic": "official",
      "source": "IDF Navy Probe (Feb 2025) & Zikim Probe (May 2025)"
    },
    {
      "id": "tech-21",
      "layer": "Fires, Armor & Civil Defense",
      "name": "Roeh-Yoreh & Samson / Katlanit Remote Weapon Stations (RCWS)",
      "oem": "Rafael Advanced Defense Systems",
      "role": "Remote-controlled 5.56/7.62mm machine guns mounted on border towers and vehicles, operated from Unit 414 ops rooms.",
      "deployment_scope": "Dozens of concrete towers and armored vehicles along 65 km.",
      "oct7_status": "Knocked offline within opening minutes by commercial DJI drones and snipers with zero tower-level C-UAS defense.",
      "epistemic": "official",
      "source": "Rafael; Ynet; Washington Post; INSS"
    },
    {
      "id": "tech-22",
      "layer": "Fires, Armor & Civil Defense",
      "name": "Iron Dome + ELM-2084 Radar + Tzeva Adom Early Warning",
      "oem": "Rafael + IAI/ELTA + RTX",
      "role": "Short-range rocket/mortar interception and ~15-second siren warning across the Gaza envelope.",
      "deployment_scope": "Southern Israel and the Gaza envelope (up to 7 km).",
      "oct7_status": "Heavily saturated by the opening barrage (~3,000 rockets in the first hours; ~3,700–5,000 full-day).",
      "epistemic": "official",
      "source": "CSIS; IDF Feb 2025 Probe"
    },
    {
      "id": "tech-23",
      "layer": "Fires, Armor & Civil Defense",
      "name": "Merkava Mk 4M (Trophy APS), Namer APCs & M109 Artillery",
      "oem": "Israel MoD, Rafael (Trophy), Oshkosh/United States",
      "role": "Armored direct combat, active ATGM protection, and self-propelled fire support.",
      "deployment_scope": "77th Armored Battalion forward elements + later relief formations.",
      "oct7_status": "Minimal holiday armor readiness and no ready 77th Battalion reserve left isolated vehicles pinned down and delayed relief (e.g., Erez until 12:15).",
      "epistemic": "official",
      "source": "IISS 2023; IDF Erez & Nahal Oz Probes (2025)"
    },
    {
      "id": "tech-24",
      "layer": "Fires, Armor & Civil Defense",
      "name": "Apache Attack Helicopters (Sq. 190 AH-64A & Sq. 113 AH-64D)",
      "oem": "Boeing — Ramon AFB (holiday dawn alert stationed north at Ramat David)",
      "role": "Close air support and interdiction of mobile assault columns.",
      "deployment_scope": "Ramon and Ramat David Airbases (Sq. 190 permanently relocated to Ramat David post-Oct 7 for geographic dispersion).",
      "oct7_status": "Only 2 helicopters on immediate northern standby; 04:45 directive slated arrival at 08:00; first strike at 07:11–07:15 and wider air response 08:30–10:00+.",
      "epistemic": "official",
      "source": "IDF Air Force Probe (Feb 2025); Times of Israel; The War Zone"
    },
    {
      "id": "tech-25",
      "layer": "Fires, Armor & Civil Defense",
      "name": "Strike Fighters (F-35I / F-15I / F-16I) & Special Forces (Shaldag, Sayeret Matkal, Egoz, Yamam)",
      "oem": "Lockheed Martin, Boeing, IAF / General Staff / Border Police",
      "role": "Strategic air strike, rapid heliborne intervention, and counter-terrorism.",
      "deployment_scope": "Nevatim, Hatzerim, Ramon, and Palmachim Airbases.",
      "oct7_status": "Just 2 fighters on hot alert; absent C2 and Route 232 ambushes delayed special-forces entry for hours (Shaldag 09:03/10:18, Egoz 13:45).",
      "epistemic": "official",
      "source": "IDF Be'eri, Re'im & Kissufim Probes (2024–2025)"
    },
    {
      "id": "tech-26",
      "layer": "Fires, Armor & Civil Defense",
      "name": "Residential Reinforced Safe Rooms (Mamad — 1992 Code)",
      "oem": "Israeli Civil Defense Building Standard (Home Front Command)",
      "role": "Protecting household occupants from rocket blast overpressure and shrapnel.",
      "deployment_scope": "Majority of homes across Gaza envelope towns and kibbutzim.",
      "oct7_status": "Doors were intentionally engineered without interior locks to aid post-strike rescue, turning into a lethal vulnerability against armed intruders.",
      "epistemic": "official",
      "source": "Times of Israel; BBC"
    },
    {
      "id": "tech-27",
      "layer": "Fires, Armor & Civil Defense",
      "name": "Local Civilian Standby Squads (Kitat Konenut) & Security Coordinators (Ravshatz)",
      "oem": "IDF Home Front Command & Gaza Division",
      "role": "Immediate local perimeter defense inside kibbutzim and towns until IDF relief arrives.",
      "deployment_scope": "Gaza envelope communities and municipalities.",
      "oct7_status": "Proved decisive where rifles were immediately accessible (Kerem Shalom, Zikim, Nir Am), yet crippled administratively or electrically in Sderot and Kibbutz Nahal Oz.",
      "epistemic": "official",
      "source": "IDF Sderot & Kerem Shalom Probes (Apr–May 2025); Times of Israel"
    }
  ],
  "asymmetry_matrix": [
    {
      "domain": "Annual Defense Budget & External Funding",
      "israel_stack": "$23.4B (2022) -> $27.5B (2023, +24% wartime surge) + $3.8B/yr U.S. FMF under the 10-year $38B MOU.",
      "hamas_oct7": "Estimated Iranian support: ~$100M/yr (2018–2020, U.S. State Dept.) rising to ~$350M/yr (2023 estimates), plus local taxation and smuggling networks.",
      "source": "SIPRI; CRS RL33222; U.S. State Department; Reuters"
    },
    {
      "domain": "Manpower & Force Structure",
      "israel_stack": "~169,500 active + ~465,000 reserves + ~8,000 paramilitary (yet only 767 Gaza Division combat troops on the border at Oct 7 dawn).",
      "hamas_oct7": "~30,000–40,000 total fighters (5 regional brigades, 24 battalions, ~140 companies); ~5,000 Hamas-led fighters launched the Oct 7 assault (followed by others up to ~5,600–6,000).",
      "source": "IISS Military Balance 2023; CSIS; IDF Probe (Feb 2025)"
    },
    {
      "domain": "Air Power, Aviation & UAVs",
      "israel_stack": "~339 combat aircraft (F-35I, F-15I, F-16I), ~142 helicopters (incl. ~43 Apaches), and strategic MALE UAV fleets (Heron, Hermes).",
      "hamas_oct7": "0 fighter jets and 0 helicopters; motorized paragliders (Saqr Squadron), modified commercial DJI quadcopters dropping munitions, and small locally built drones (Al-Zouari / Ababil).",
      "source": "IISS 2023; Task & Purpose; West Point MWI; ICCT"
    },
    {
      "domain": "Armor, Artillery & Mobility",
      "israel_stack": "~1,300+ Merkava Mk III/IV MBTs (with Trophy APS), Namer & Eitan APCs, and M109 self-propelled howitzers.",
      "hamas_oct7": "0 tanks, 0 armored fighting vehicles, 0 self-propelled artillery; unarmored Toyota pickups, motorcycles, agricultural tractors, and unguided rockets (~30,000 pre-war stockpile; ~3,000 opening-hours salvo and ~3,700–5,000 full-day).",
      "source": "IISS 2023; CSIS; INSS; Times of Israel"
    },
    {
      "domain": "Integrated Air Defense & Space ISR",
      "israel_stack": "Multi-tier IADS (Arrow, David's Sling, Iron Dome), Ofek satellites, Nachshon mission aircraft, and ELTA radars.",
      "hamas_oct7": "0 radar-guided SAM batteries and 0 satellites; limited legacy Strela (SA-7) shoulder-fired MANPADS only.",
      "source": "IISS; CSIS; IDF"
    },
    {
      "domain": "Naval Power",
      "israel_stack": "Dolphin-class submarines, Sa'ar 5 & 6 corvettes, Super Dvora and Shaldag patrol boats, Zikim barrier, and AquaShield sonar.",
      "hamas_oct7": "0 warships or submarines; fast fiberglass/inflatable boats (7 boats carrying 38 operatives on Oct 7) and combat divers.",
      "source": "IISS Military Balance 2023; IDF Navy Probe (Feb 2025)"
    },
    {
      "domain": "Border Fortifications vs. Improvised Supply & UXO",
      "israel_stack": "65 km Smart Barrier costing NIS 3.5B (~$1.1B) backed by $320M in pre-Oct 7 US–Israel NDAA Anti-Tunnel funding.",
      "hamas_oct7": "Breaching charges, locally built Al-Yassin 105 tandem RPGs, North Korean F-7s, smuggled Kornets, and 14.5mm Ghoul anti-materiel rifles; per a Jan 2024 NYT investigation, explosives were harvested from ~10–15% unexploded Israeli ordnance (UXO) in Gaza.",
      "source": "Israel MoD; NYT (Jan 2024 UXO); AP; Washington Post; IDF"
    }
  ],
  "idf_seized_weapons": [
    {
      "item": "Hand Grenades, IEDs & Explosive Charges",
      "count": 1493,
      "notes": "Included directional/thermobaric breaching charges, Iranian-origin mortar fuzes (AZ111), M112 demolition blocks, and explosives recycled from unexploded ordnance (UXO).",
      "source": "Official IDF Disclosure (Nov 7–8, 2023); Long War Journal; NYT"
    },
    {
      "item": "Anti-Armor Launchers & RPG Warheads",
      "count": 760,
      "notes": "Included locally manufactured Al-Yassin 105 tandem warheads and distinctive red-striped North Korean F-7 rockets (supply denied by North Korea) alongside Kornet ATGMs.",
      "source": "IDF (Nov 7–8, 2023); AP; Washington Post; Defense Mirror"
    },
    {
      "item": "Explosive Vests & Portable Breaching Packs",
      "count": 427,
      "notes": "Portable demolition, fence-breaching, and fortification-clearing equipment recovered at combat and staging sites in southern Israel.",
      "source": "IDF (Nov 7–8, 2023); Times of Israel"
    },
    {
      "item": "Small Arms, Machine Guns & Anti-Materiel Rifles",
      "count": 375,
      "notes": "AK-47/AKM/Type-56 rifles, PKM machine guns, and locally manufactured 14.5mm Ghoul anti-materiel sniper rifles deployed against cameras and vehicles.",
      "source": "IDF (Nov 7–8, 2023); Washington Post; ITIC"
    },
    {
      "item": "Rockets, Projectiles & Shoulder-Fired MANPADS",
      "count": 106,
      "notes": "Included legacy shoulder-fired Strela (SA-7) MANPADS and field rockets seized inside Israeli territory (separate from the ~3,000–5,000 rockets fired from Gaza on Oct 7).",
      "source": "IDF (Nov 7–8, 2023); India Today; Times of Israel"
    }
  ],
  "fortification_contractors": [
    {
      "id": "fc-01",
      "name": "Shikun & Binui / Solel Boneh (incl. Geotechnical Subsidiary Cementcal)",
      "role_category": "Civil & Geotechnical",
      "country": "Israel",
      "scope": "Primary civil contractor for the subterranean barrier: built the pilot section and main reinforced concrete wall tenders, while geotechnical subsidiary Cementcal excavated deep slurry-wall segments (~15 km of Mikshol Darom).",
      "value_or_backlog": "Disclosed barrier contracts: NIS 860M (NIS 220M + NIS 640M) | Construction backlog (2023–2025): ~NIS 14–18B+ (~NIS 17.8B).",
      "status_tag": "Confirmed Prime Contractor (Cementcal grouped under parent to prevent double-counting)",
      "epistemic": "official",
      "source": "Globes; ENR; Shikun & Binui / Cementcal; TASE; Times of Israel"
    },
    {
      "id": "fc-02",
      "name": "Danya Cebus & Geotechnical Arm Geo Danya",
      "role_category": "Civil & Geotechnical",
      "country": "Israel",
      "scope": "Awarded 2017 MoD tenders for three subterranean barrier sections (~16.8 km), with Geo Danya executing deep hydromill and bentonite-slurry diaphragm wall excavation.",
      "value_or_backlog": "Barrier contracts: ~NIS 770M | Record consolidated FY2025 backlog: ~NIS 22B (revenue >NIS 6.5B; exceeding NIS 23.5–24B in 2026).",
      "status_tag": "Confirmed Prime Subterranean Wall Contractor",
      "epistemic": "official",
      "source": "Globes; TASE; Calcalist; Who Profits"
    },
    {
      "id": "fc-03",
      "name": "Hod Assaf Industries / Hod Metal",
      "role_category": "Civil & Geotechnical",
      "country": "Israel",
      "scope": "Supplied thousands of tons of rebar and reinforcing steel mesh for the 'Southern Obstacle' (Mikshol Darom) within the barrier's ~140,000-ton total steel volume.",
      "value_or_backlog": "Not separately itemized in public filings",
      "status_tag": "Confirmed Steel Supplier (Corporate Profile)",
      "epistemic": "official",
      "source": "Hod Metal Corporate Website; Israel Ministry of Defense"
    },
    {
      "id": "fc-04",
      "name": "Yehuda Group / Yehuda Fences",
      "role_category": "Civil & Geotechnical",
      "country": "Israel",
      "scope": "Manufactured and supplied welded steel mesh and security-fencing components for military installations and Gaza perimeter fence infrastructure.",
      "value_or_backlog": "Not separately itemized",
      "status_tag": "Research-Documented Fencing & Mesh Supplier",
      "epistemic": "investigative",
      "source": "Who Profits"
    },
    {
      "id": "fc-05",
      "name": "Nesher Cement & Readymix Industries",
      "role_category": "Civil & Geotechnical",
      "country": "Israel",
      "scope": "Core domestic cement and ready-mix concrete supply chain feeding ~220,000 concrete truckloads across 6 perimeter batching plants.",
      "value_or_backlog": "Individual plant subcontracts not publicly disclosed by Israel MoD",
      "status_tag": "Core Materials Supplier (Subcontract Values Undisclosed)",
      "epistemic": "investigative",
      "source": "Globes; Who Profits; Israel MoD"
    },
    {
      "id": "fc-06",
      "name": "Olenik Civil Engineering & Transport",
      "role_category": "Maritime Barrier",
      "country": "Israel",
      "scope": "Confirmed prime contractor for the Zikim maritime barrier (May 2018 – Jan 2019; ~200m x 50m x 6m), including hauling and placing armor-stone breakwater boulders and subsea foundations.",
      "value_or_backlog": "Zikim maritime barrier project cost: ~NIS 20–25M",
      "status_tag": "Confirmed Maritime Barrier Prime Contractor",
      "epistemic": "official",
      "source": "Olenik Corporate Profile; Globes; Times of Israel; Who Profits"
    },
    {
      "id": "fc-07",
      "name": "DSIT Solutions",
      "role_category": "Maritime Barrier",
      "country": "Israel",
      "scope": "Developed and integrated the automated AquaShield Diver Detection Sonar (DDS) deployed by the Israeli Navy along the Zikim/Gaza coast.",
      "value_or_backlog": "Not separately disclosed for the Gaza sector",
      "status_tag": "Coastal Diver-Detection Sonar Supplier",
      "epistemic": "investigative",
      "source": "Israel Hayom; Times of Israel; Algemeiner"
    },
    {
      "id": "fc-08",
      "name": "Elbit Systems (Nasdaq / TASE)",
      "role_category": "Sensors, Radar & Towers",
      "country": "Israel",
      "scope": "Lead defense-tech integrator for Smart Barrier towers and sensors (SafeFence, SupervisIR), Torch-X C4I software, and Hermes 450/900 & Skylark UAVs.",
      "value_or_backlog": "Backlog surge: $17.8B (2023) -> $22.6B (2024) -> $28.1B (2025) | Israeli domestic revenue share: 19.5% -> 29.1% -> 32.2% (>$2.5B).",
      "status_tag": "Primary Integrator — Record Post-Oct 7 Backlog Growth",
      "epistemic": "official",
      "source": "Elbit Systems SEC Form 20-F Filings; Globes; Times of Israel"
    },
    {
      "id": "fc-09",
      "name": "Rafael Advanced Defense Systems (State-Owned)",
      "role_category": "Sensors, Radar & Towers",
      "country": "Israel",
      "scope": "Manufacturer of Roeh-Yoreh (Sentry Tech) and Samson remote weapon stations, Iron Dome, Trophy APS, and Drone Dome C-UAS.",
      "value_or_backlog": "Backlog: NIS 52.2B (2023) -> NIS 64.7B (2024) -> NIS 74.4–75.8B (2025) | Sales: NIS 14B -> NIS 17.8B -> NIS 21.7B.",
      "status_tag": "Primary Remote-Fire & Air-Defense Supplier",
      "epistemic": "official",
      "source": "Rafael Official Financial Releases; Globes; Aviation Week"
    },
    {
      "id": "fc-10",
      "name": "Israel Aerospace Industries / ELTA Systems (State-Owned)",
      "role_category": "Sensors, Radar & Towers",
      "country": "Israel",
      "scope": "Supplier of ELM-2112, ELM-2226, and ELM-2084 radars, Guardium & Jaguar UGVs, Heron TP UAVs, Ofek satellites, and Nachshon Sq. 122 aircraft (Shavit/Eitam/Oron).",
      "value_or_backlog": "Backlog: ~$18B (2023) -> $25.0B (2024) -> $28.8–29.0B (2025) (surpassing $35B in 2026).",
      "status_tag": "Primary Radar, Space & Airborne ISR Supplier",
      "epistemic": "official",
      "source": "IAI Financial Reports; Globes; Jerusalem Post"
    },
    {
      "id": "fc-11",
      "name": "Magal Security Systems -> Senstar Technologies (Nasdaq: SNT)",
      "role_category": "Sensors, Radar & Towers",
      "country": "Israel / Canada",
      "scope": "Supplied fiber-optic perimeter intrusion detection (PIDS) layers for the Gaza fence. Closed the divestiture of its Integration Solutions division to Aeronautics Ltd. (Rafael subsidiary) on June 30, 2021 for $35M cash and rebranded as Senstar.",
      "value_or_backlog": "Verified divestiture (June 30, 2021): $35M cash sale to Aeronautics (Rafael).",
      "status_tag": "Divestiture Verified in SEC Form 20-F (June 2021)",
      "epistemic": "official",
      "source": "Senstar SEC Form 20-F; PR Newswire; Nasdaq; Who Profits"
    },
    {
      "id": "fc-12",
      "name": "Specialized Optics, Aerostat & Loitering Munitions Firms (Controp / RT LTA / Smart Shooter / Aeronautics / UVision)",
      "role_category": "Sensors, Radar & Towers",
      "country": "Israel",
      "scope": "Controp (EO/IR payloads for towers and aerostats), RT LTA (SkyStar aerostats), Smart Shooter (SMASH AI fire-control optics), Aeronautics (Orbiter UAVs & buyer of Magal division), and UVision (Hero loitering munitions).",
      "value_or_backlog": "Multiple MoD subcontracts",
      "status_tag": "Confirmed Border Component Suppliers",
      "epistemic": "official",
      "source": "Globes; Defense News; Controp; RT LTA"
    },
    {
      "id": "fc-13",
      "name": "Motorola Solutions (Vered Harim) & IDF Hoshen C4I Center",
      "role_category": "Sensors, Radar & Towers",
      "country": "United States / Israel",
      "scope": "Encrypted military cellular communications backbone (Vered Harim TETRA) and IDF C4I infrastructure (LOTEM/Hoshen) linking border units.",
      "value_or_backlog": "Ongoing defense telecom contracts; commercial mast subcontractors undisclosed",
      "status_tag": "Tactical Communications Infrastructure",
      "epistemic": "official",
      "source": "Defense Update; JNS; Times of Israel"
    },
    {
      "id": "fc-14",
      "name": "Project Nimbus — Google Cloud & Amazon Web Services (AWS)",
      "role_category": "Software & Cloud",
      "country": "United States",
      "scope": "Cloud computing and AI contract for the Israeli government (2021). Investigative outlets (WaPo/+972) reported defense integration and contractual limits on service termination, while Google officially maintained the contract serves commercial civilian ministries and excludes weapons or classified intelligence.",
      "value_or_backlog": "$1.2B (contract awarded in 2021)",
      "status_tag": "Disputed Between Investigative Reporting & Official Vendor Denials",
      "epistemic": "disputed",
      "source": "Washington Post; NYT; +972 Magazine; PCMag"
    },
    {
      "id": "fc-15",
      "name": "Microsoft Azure & OpenAI",
      "role_category": "Software & Cloud",
      "country": "United States",
      "scope": "AP investigation (Feb 2025) reported ~200x surge in AI usage and >13.6 PB storage under a ~$133M commercial relationship (OpenAI denied any military partnership). Following Guardian/+972 reporting (Aug 2025) on Unit 8200 storing Palestinian call data on Azure servers in the Netherlands and an external Covington & Burling review, Microsoft President Brad Smith announced on September 25, 2025 the revocation of specific Azure storage and AI services to Unit 8200/MoD for violating terms of service.",
      "value_or_backlog": "~$133M commercial relationship | Official Unit 8200 service revocation on September 25, 2025",
      "status_tag": "Official Revocation of Unit 8200 Services (Sept 25, 2025)",
      "epistemic": "official",
      "source": "Official Microsoft Blog (Brad Smith, Sept 25, 2025); AP (Feb 2025); Guardian/+972 (Aug 2025)"
    },
    {
      "id": "fc-16",
      "name": "Palantir Technologies",
      "role_category": "Software & Cloud",
      "country": "United States",
      "scope": "Announced a strategic partnership with Israel MoD on January 12, 2024 to supply its Artificial Intelligence Platform (AIP) for 'war-related missions' during a Tel Aviv visit by Alex Karp, Peter Thiel, and Josh Harris for the company's first board meeting in Israel.",
      "value_or_backlog": "Financial terms and technical scope undisclosed",
      "status_tag": "Officially Announced Partnership (January 2024)",
      "epistemic": "official",
      "source": "Palantir Official Press Release; Bloomberg; Reuters; Times of Israel"
    },
    {
      "id": "fc-17",
      "name": "Post-Oct 7 Redesign Contracts (2024–2026): Iron Beam, C-UAS Trials & MARS",
      "role_category": "2024–2026 Redesign",
      "country": "Israel",
      "scope": "MAFAT C-UAS live trials (Oct 2024: Elbit, Rafael, IAI, Smart Shooter, Xtend, General Robotics, Robotican, Airobotics); 100kW 'Iron Beam' laser contract (Oct 28, 2024); Elbit 5th-gen 'MARS & Tzayad' edge-resilient C4I contract (Feb 9, 2026); plus expanded 700m–>1 km buffer-zone earthworks.",
      "value_or_backlog": "~$500M (Iron Beam: Rafael prime & ~$200M to Elbit) + >$100M (Elbit MARS/Tzayad, Feb 2026).",
      "status_tag": "Post-Oct 7 Structural Redesign Awards",
      "epistemic": "official",
      "source": "Israel Ministry of Defense; Breaking Defense; Defense News; Elbit Systems (Feb 9, 2026)"
    },
    {
      "id": "fc-18",
      "name": "2025 Private Security Contractors — Epistemic Boundary (UG Solutions & Safe Reach Solutions)",
      "role_category": "2024–2026 Redesign",
      "country": "United States",
      "scope": "Strict epistemic boundary: prior to Oct 7, Gaza border security was 100% exclusively IDF/MoD with zero foreign private security contractors. Only in 2025 were U.S. firms UGS and SRS deployed to staff Netzarim corridor checkpoints and secure Gaza Humanitarian Foundation (GHF) aid hubs, facing whistleblower allegations of live fire near crowds—denied by SRS and GHF—prior to GHF's dissolution in late 2025.",
      "value_or_backlog": "Private logistics & security contracts (2025 only — outside pre-Oct 7 perimeter system)",
      "status_tag": "2025 Activity Only — Disputed Accounts",
      "epistemic": "disputed",
      "source": "Reuters; AP; Washington Post; Al-Monitor; Times of Israel"
    },
    {
      "id": "fc-19",
      "name": "Undisclosed Entities & Contracts (Full Subcontractor Registry & Foreign Hydromill OEMs)",
      "role_category": "Undisclosed",
      "country": "Germany / Italy / France / Israel (Contractually Unconfirmed)",
      "scope": "Israel MoD has never publicly disclosed: (1) the complete 65 km subcontractor ledger or operators of the 6 batching plants; (2) any direct contract with foreign hydromill OEMs (Germany's Bauer, Italy's Soilmec/Trevi, France's Soletanche Bachy, Casagrande) despite ENR noting imported German rigs operated by Israeli contractors and several foreign geotechnical firms declining participation over political sensitivities; (3) commercial cellular tower subcontractors; or (4) any public proof of prime barrier contracts for Shapir, Minrav, Electra, or Ashtrom in 2016–2021.",
      "value_or_backlog": "Not publicly disclosed by Israel Ministry of Defense",
      "status_tag": "Explicit Epistemic Boundary: Undisclosed / Unconfirmed",
      "epistemic": "undisclosed",
      "source": "Engineering News-Record (ENR); Times of Israel; Public Procurement Audit"
    },
    {
      "id": "fc-20",
      "name": "Site 512 (W912GB-23-C-0005 / Bryan Ashush JV) & Sec. 1279 Elbit x U.S. CBP Border Sharing",
      "role_category": "US Regional Infrastructure",
      "country": "United States (Located in Negev, Israel)",
      "scope": "On Aug 2, 2023 (66 days pre-Oct 7), USACE awarded firm-fixed-price contract W912GB-23-C-0005 ($35,889,240) to Bryan Ashush JV (Colorado Springs' Bryan Construction + Israeli Y.D. Ashush) for a Life Support Facility expanding secretive U.S. Site 512 AN/TPY-2 radar base on Mount Har Qeren (~20 mi from Gaza) toward ~1,000 personnel, masked in public budgets as a 'classified worldwide project' (The Intercept, Oct 27, 2023). Separately, Sec. 1279 FY2016 NDAA (IWTSD/USACE ERDC, 50% U.S. spend mandate) drove border tech transfer into Elbit Systems of America x U.S. CBP towers ($145M Mar 2014 Nogales, $26M Jun 2019 Casa Grande, Sept 2023 CTSE 70B02C23D00000023 ~$1.82B ceiling; >$370M cumulative). Strict boundary: Site 512 runs on a 1–3 yr MILCON cycle with an eastward ballistic radar and zero documented link to Oct 7.",
      "value_or_backlog": "$35,889,240 (W912GB-23-C-0005, Aug 2, 2023) | >$370M Elbit x CBP cumulative",
      "status_tag": "Investigative Record — Strict Epistemic Boundary (No Proven Oct 7 Link)",
      "epistemic": "investigative",
      "source": "The Intercept (Oct 27, 2023); USACE / HigherGov; CRS RL33222; U.S. CBP / Elbit 20-F"
    }
  ],
  "ndaa_funding": {
    "summary": "Per Congressional Research Service Report RL33222, U.S. Congress appropriated $415.0M cumulatively under annual NDAAs for US–Israel Anti-Tunnel Cooperation (FY2016–FY2025; $320.0M pre-Oct 7, with $0 in FY2020) compared to $183.0M total for standalone US–Israel Counter-UAS Cooperation (FY2020–FY2025; only $88.0M pre-Oct 7 before post-war doubling). This documents a ~3.6:1 pre-Oct 7 funding tilt prioritizing tunnel threats over low-altitude drones.",
    "pre_oct7_ratio": "3.6:1",
    "anti_tunnel": [
      {
        "fy": "FY2016",
        "amount_m": 40.0
      },
      {
        "fy": "FY2017",
        "amount_m": 42.5
      },
      {
        "fy": "FY2018",
        "amount_m": 47.5
      },
      {
        "fy": "FY2019",
        "amount_m": 47.5
      },
      {
        "fy": "FY2020",
        "amount_m": 0.0
      },
      {
        "fy": "FY2021",
        "amount_m": 47.5
      },
      {
        "fy": "FY2022",
        "amount_m": 47.5
      },
      {
        "fy": "FY2023",
        "amount_m": 47.5
      },
      {
        "fy": "FY2024",
        "amount_m": 47.5
      },
      {
        "fy": "FY2025",
        "amount_m": 47.5
      }
    ],
    "counter_uas": [
      {
        "fy": "FY2020",
        "amount_m": 13.0
      },
      {
        "fy": "FY2021",
        "amount_m": 25.0
      },
      {
        "fy": "FY2022",
        "amount_m": 25.0
      },
      {
        "fy": "FY2023",
        "amount_m": 25.0
      },
      {
        "fy": "FY2024",
        "amount_m": 40.0
      },
      {
        "fy": "FY2025",
        "amount_m": 55.0
      }
    ],
    "source": "CRS RL33222 / NDAA FY2016–FY2025"
  },
  "international_supply": [
    {
      "country": "United States",
      "share_or_value": "~69% of arms imports (2019–2023) & ~66% (2020–2024) [SIPRI] | $38B MOU (FY19–FY28) | Apr 2024 supplemental P.L. 118-50 totaling ~$26.4B (incl. $9.15B global/Gaza humanitarian aid) | Brown Univ. first-year estimate $17.9B.",
      "key_firms": "Lockheed Martin ($3B contract for 25 F-35Is, Jun 2024), Boeing ($18.82B notification & $5.2B F-15IA contract, Nov 2024 + $510M JDAM, Jun 2025), RTX/Rafael ($1.25B Tamir missiles in Arkansas), General Dynamics ($774.1M tank rounds & MK-80 bombs), Oshkosh ($583.1M), Caterpillar ($295M emergency D9 bulldozers, Feb 28, 2025).",
      "legal_export_status": ">100 below-threshold silent FMS sales (WaPo), two Dec 2023 AECA emergency waivers ($106.5M & $147.5M), May 2024 pause on 3,500 bombs, and the May 10, 2024 NSM-20 report ('reasonable to assess' weapons used inconsistently with IHL without triggering a mandatory cutoff).",
      "epistemic": "official",
      "source": "SIPRI; CRS RL33222; DSCA; Brown Univ.; U.S. State Dept. NSM-20; WaPo"
    },
    {
      "country": "Germany",
      "share_or_value": "~30% (2019–2023) & ~33% (2020–2024) [SIPRI] | Official export approvals: €326.5M (2023, ~10x 2022) -> €161.1M (2024).",
      "key_firms": "ThyssenKrupp Marine Systems (Sa'ar 6 corvettes & Dolphin submarines), Rheinmetall (munitions), Renk (Merkava transmissions), MTU / Rolls-Royce Power Systems (armored vehicle engines).",
      "legal_export_status": "ICJ rejected provisional measures 15–1 (April 30, 2024, Nicaragua v. Germany) while keeping the case on its docket; Chancellor Merz announced a partial suspension on Gaza-usable arms (Aug 8, 2025), later lifted in late Nov 2025 in favor of case-by-case review.",
      "epistemic": "official",
      "source": "SIPRI; German Economy Ministry; ICJ; Der Spiegel; Reuters"
    },
    {
      "country": "United Kingdom",
      "share_or_value": "£18.2M standard export licenses in 2023 (down from £42M in 2022).",
      "key_firms": "BAE Systems (manufactures ~15% of every global F-35 including rear fuselage and electronics).",
      "legal_export_status": "On September 2, 2024, Foreign Secretary David Lammy suspended ~30 of ~350 licenses citing a 'clear risk' of serious IHL violations while carving out components for the global F-35 spares pool. The UK High Court upheld the carve-out on June 30, 2025, and leave to appeal was refused on November 12, 2025.",
      "epistemic": "official",
      "source": "UK DBT / Parliament; UK Judiciary; BBC; The Guardian"
    },
    {
      "country": "Netherlands",
      "share_or_value": "Regional European F-35 spare-parts logistics hub at Woensdrecht Air Base.",
      "key_firms": "European F-35 global sustainment pool.",
      "legal_export_status": "The Hague Court of Appeal ordered a halt to F-35 parts exports to Israel (Feb 12, 2024); on October 3, 2025, the Dutch Supreme Court (Hoge Raad) overturned the blanket judicial ban as an executive foreign-policy domain while directing the government to reassess licensing (the government kept the freeze under review).",
      "epistemic": "official",
      "source": "Hoge Raad; Reuters; Arms Trade Litigation Monitor"
    },
    {
      "country": "Italy",
      "share_or_value": "~0.9%–1.0% of arms imports [SIPRI] | ISTAT trade data showed >€2M in Q4 2023 exports (€1.3M in December).",
      "key_firms": "Leonardo (F-35 partner & aerospace systems — subject of civil litigation by rights groups).",
      "legal_export_status": "The Meloni government declared a freeze on new post-Oct 7 export licenses under Law 185/90, while Defense Minister Crosetto told parliament late-2023 shipments fulfilled vetted pre-existing contracts.",
      "epistemic": "disputed",
      "source": "SIPRI; ISTAT / Altreconomia; Reuters; Times of Israel"
    },
    {
      "country": "France",
      "share_or_value": "€27.1M in new Israeli orders and ~€16M in actual deliveries in 2024 (Ministry of Armed Forces parliamentary report).",
      "key_firms": "Eurolinks (Marseille — machine-gun ammunition belt links/maillons for IMI/Elbit) and Thales (defense electronics and sub-components).",
      "legal_export_status": "Paris denies exporting offensive weaponry, stating shipments are restricted to defensive or re-export components, contested by Disclose/Le Monde investigations, dockworker protests, and court filings.",
      "epistemic": "disputed",
      "source": "French Ministry of Armed Forces Parliamentary Report; Le Monde; Disclose; Reuters"
    },
    {
      "country": "Spain",
      "share_or_value": "Comprehensive statutory embargo covering arms imports, exports, and port/airspace transit.",
      "key_firms": "Encompasses all defense equipment, dual-use goods, and military fuel linked to Israel.",
      "legal_export_status": "Royal Decree-Law approved by Cabinet in September 2025 and ratified by Parliament on October 8, 2025 (178 votes), instituting a binding statutory arms embargo.",
      "epistemic": "official",
      "source": "La Moncloa; El País; The Guardian; Times of Israel"
    }
  ],
  "interpretive_schools": [
    {
      "id": "school-official-conceptzia",
      "title": "School 1: HaKonceptzya & Common-Cause Failure (Institutional / Official Framework)",
      "proponents": "Official IDF and Shin Bet operational probes (2024–2025), alongside INSS, JISS, CSIS, RAND, RUSI, and West Point MWI.",
      "core_thesis": "The convergence of vulnerabilities was neither random coincidence nor deliberate stand-down, but a 'Common-Cause Failure': a single overarching strategic assumption ('Hamas is deterred, focused on governance, Qatari cash, and work permits, and the Smart Barrier blocks infiltration') simultaneously drove holiday leaves, the Huwara commando transfer, local rifle curbs, and benign readings of SIM alerts—compounded by Hamas concealing H-hour over hardwired tunnel phones.",
      "supporting_evidence": [
        "Consensus across all official military and intelligence probes (2024–2025) and major newspapers (NYT, Haaretz, WaPo) finding zero documentary evidence of an intentional stand-down order.",
        "Immediate de-escalation context: Erez Crossing had reopened on Sept 28, and Israeli SIM activation bursts had previously occurred ~10 times per year without an attack.",
        "Hamas's two-year operational security discipline using hardwired tunnel landlines while Unit 8200 had stopped monitoring handheld radios."
      ],
      "internal_tensions_or_critiques": [
        "Sharp tension between the 'hardwired secrecy' argument and the fact that 'Jericho Wall' (2022), Analyst 'V's email, and the Sept 19 memo (200–250 hostages) were already exposed inside Israeli files before Oct 7.",
        "IDF and Shin Bet probes remain internal self-reviews pending an independent State Commission, and doctrine alone does not fully explain prolonged tactical paralysis after the assault began (e.g., hundreds of troops waiting outside Be'eri)."
      ],
      "epistemic": "official"
    },
    {
      "id": "school-critical-vacuum",
      "title": "School 2: Structural Neglect, Defense Vacuum & Techno-Fix Hubris (Strategic-Critical Current)",
      "proponents": "Retired senior officers and defense analysts (Yitzhak Brik, Giora Eiland, Amos Harel, Ronen Bergman, plus Unit 414 observers and their families).",
      "core_thesis": "October 7 went beyond cognitive misjudgment to represent accumulated structural neglect: replacing infantry depth and maneuver battalions with a 'psychological techno-fix' (the Maginot/Bar-Lev fallacy), diverting focus to the West Bank and tunnels ($320M vs. $88M C-UAS), and systematically dismissing field warnings (Unit 414) and four Aman FOIA letters—creating a near-total defensive vacuum along the border.",
      "supporting_evidence": [
        "Yitzhak Brik's repeated pre-Oct 7 public warnings, Unit 414 Tatzpitaniyot logs dismissed as 'farmers', and the four Aman letters confirmed via May 2024 FOIA.",
        "The 3.6:1 US–Israel NDAA funding tilt toward anti-tunnel R&D paired with zero C-UAS protection on border towers and maintenance neglect of the Nahal Oz aerostat.",
        "Breach of basic combat standards by classifying Nahal Oz (850m) and Re'im (6.5 km) as rear bases and administratively disarming Sderot's standby squad.",
        "Multi-year ground-force cuts under the 'small, smart army' doctrine (Plan Gideon 2015–2019 and Plan Momentum/Tnufa 2020), which downsized standing maneuver battalions in favor of border technology and standoff intelligence."
      ],
      "internal_tensions_or_critiques": [
        "Partially exposed to hindsight bias: heavy tunnel investment responded directly to the trauma of the 2014 Gaza war, the 2017 State Comptroller report, and envelope residents' demands.",
        "Does not on its own explain how attackers sustained a 40-hour Navy communications blackout and paralyzed a standing army's response for hours even after the attack's scale became clear."
      ],
      "epistemic": "investigative"
    },
    {
      "id": "school-public-skepticism",
      "title": "School 3: Public Skepticism & Demand for an Independent State Commission (2024–2026)",
      "proponents": "Bereaved and hostage families (October Council), legal/constitutional watchdogs (IDI), alongside alternative public and media currents advancing harder hypotheses.",
      "core_thesis": "The simultaneous intersection of eight severe anomalies on a single night (Huwara, 50% leave, rifle curbs, Nova extension, overnight command inaction, downed aerostat, Shalom Sheetrit's testimony, and the 06:40 protocol-edit probe)—paired with three years of political resistance to a State Commission and the June 29, 2026 HCJ ruling halting the Comptroller's audit—leaves responsibility and overnight decision-making open to public suspicion until a fully independent judicial inquiry takes place.",
      "supporting_evidence": [
        "Continued political deadlock over a State Commission of Inquiry (Va'adat Hakira Mamlachtit) through early December 2026, when Netanyahu tied acceptance to a unity-government offer rejected by Eisenkot.",
        "The High Court of Justice's June 29, 2026 ruling barring the State Comptroller from auditing core strategic policy, Qatari funds, border defense, and intelligence.",
        "Lahav 433's police investigation and indictment recommendation concerning the alteration of the 06:40 call minutes timestamp inside the Prime Minister's Office."
      ],
      "internal_tensions_or_critiques": [
        "Zero documentary proof or independent investigation through December 2026 corroborates an intentional 'stand-down order' or internal complicity.",
        "Reliance on uncorroborated individual testimony (such as Shalom Sheetrit's claim, classified as disputed/unconfirmed) at times blurs the legitimate institutional demand for an independent inquiry with unsupported conspiracy narratives."
      ],
      "epistemic": "disputed"
    }
  ],
  "audits_and_quotes": {
    "audits": [
      {
        "year": "2017",
        "body": "Israel State Comptroller (Yosef Shapira)",
        "title": "Audit of Readiness for the Gaza Tunnel Threat (Operation Protective Edge 2014)",
        "finding": "Criticized Netanyahu, Ya'alon, and IDF leadership for failing to properly brief the Cabinet and prepare troops for offensive tunnels; directly triggered the institutional drive to build the subterranean concrete barrier (2016–2021).",
        "epistemic": "official",
        "source": "Israel Hayom; Globes"
      },
      {
        "year": "2024–2026 (June 29, 2026 Ruling)",
        "body": "State Comptroller (Matanyahu Englman) & Israel High Court of Justice",
        "title": "Judicial Dispute Over Auditing October 7 Core Failures",
        "finding": "Following interim injunctions (Dec 31, 2025), the High Court ruled on June 29, 2026 that Englman exceeded statutory authority, barring him from auditing grand strategy, Qatari funding policy, border defense doctrine, and intelligence handling pending a State Commission.",
        "epistemic": "official",
        "source": "Times of Israel; Jerusalem Post; JNS"
      },
      {
        "year": "July 2024 – May 2025",
        "body": "Official IDF & Shin Bet Operational Probes",
        "title": "General Staff, Aman, IAF, Navy, Shin Bet & Sector Probes (Be'eri, Nahal Oz, Nir Oz, Kfar Aza, Sderot, Nova, Zikim, Kerem Shalom)",
        "finding": "Concluded the Gaza Division was 'defeated' in the opening hours and that the Smart Barrier fostered a 'false sense of security' under HaKonceptzya, documenting 114 breaches, 767 combat troops, a 40-hour Navy blackout, and IAF/ground relief delays.",
        "epistemic": "official",
        "source": "IDF Official Probes (Jul 2024 – May 2025); Shin Bet Probe (Mar 2025)"
      },
      {
        "year": "2023–2025",
        "body": "Institute for National Security Studies (INSS) & Jerusalem Institute for Strategy and Security (JISS)",
        "title": "Post-Oct 7 Reviews of the 'Maginot Line Fallacy' & Security Pillars",
        "finding": "INSS (Tamir Hayman, Udi Dekel, Gabi Siboni) diagnosed sensor dependence as a 'Maginot Line fallacy' that thinned troop density, while JISS (Yaakov Amidror, Efraim Inbar) documented a simultaneous collapse of Ben-Gurion's three pillars (deterrence, early warning, decision).",
        "epistemic": "investigative",
        "source": "INSS; JISS; Jerusalem Post; Globes"
      },
      {
        "year": "2023–2025",
        "body": "CSIS & West Point Modern War Institute (MWI)",
        "title": "Anatomy of Technical Blindness, Failure of Imagination & Force-Density Ratios",
        "finding": "CSIS (Emily Harding, Tricia Bacon, Daniel Byman, Jessica Davis) documented barrier blindness absent HUMINT and a failure of imagination, while West Point MWI analyzed the 1:6.5 local force-density gap and asymmetric surface adaptation bypassing underground walls.",
        "epistemic": "investigative",
        "source": "CSIS; West Point MWI; MEI"
      },
      {
        "year": "2023–2025",
        "body": "RUSI, RAND Corporation & Defense Journals (TNSR / IDA)",
        "title": "Doctrinal & Human Dimensions of Static-Fortification Collapse",
        "finding": "Attributed the collapse to strategic hubris, groupthink, and a recurrence of the 1973 Bar-Lev Line syndrome, where a barrier built for small raids faced a multi-axis invasion without defense in depth.",
        "epistemic": "investigative",
        "source": "RUSI; RAND; TNSR; IDA"
      }
    ],
    "officer_quotes": [
      {
        "person": "Brig. Gen. Eran Ofir",
        "role": "Head of Israel MoD Borders & Seam Zone Administration (Barrier Architect)",
        "pre_oct7_quote": "'Today there is an underground and aboveground barrier with advanced means that will prevent entry into Israel in the best possible way' (Dec 7, 2021); previously likened it to an 'Iron Wall like Iron Dome' (2013).",
        "post_oct7_quote_or_action": "2025 official probes confirmed the subterranean wall held (0 tunnels), whereas the surface barrier failed at 114 breach points and induced a 'false sense of security.'",
        "source": "Israel Gov.il; Washington Post; Times of Israel; Globes"
      },
      {
        "person": "Benny Gantz",
        "role": "Israel Defense Minister Upon Barrier Completion (2021)",
        "pre_oct7_quote": "'The barrier deprives Hamas of one of the capabilities it tried to develop, placing an iron wall, sensors, and concrete between it and the residents of the south' (Dec 7, 2021).",
        "post_oct7_quote_or_action": "Joined the emergency War Cabinet after containment collapsed and later resigned calling for an independent State Commission of Inquiry.",
        "source": "Times of Israel; Al Arabiya"
      },
      {
        "person": "Lt. Gen. Aviv Kohavi",
        "role": "IDF Chief of the General Staff (2019–2023)",
        "pre_oct7_quote": "Described the completed December 2021 barrier as an 'Iron Wall' permanently transforming the operational reality along the Gaza frontier.",
        "post_oct7_quote_or_action": "The 'small and smart army' doctrine and heavy technological reliance drew sustained critique across 2025 probes and INSS reviews.",
        "source": "Jerusalem Post; INSS"
      },
      {
        "person": "Maj. Gen. Eliezer Toledano",
        "role": "Gaza Division Commander (2018) & Subsequent Southern Command Chief",
        "pre_oct7_quote": "'The division's forces will stand like an iron wall in unyielding defense of our citizens and like a steel fist ready to strike aggressors' (Oct 2018).",
        "post_oct7_quote_or_action": "The February 2025 IDF probe concluded the Gaza Division was defeated on the ground and its Re'im headquarters paralyzed during the opening hours of Oct 7.",
        "source": "Times of Israel; IDF Feb 2025 Probe"
      },
      {
        "person": "Maj. Gen. (res.) Yitzhak Brik",
        "role": "Former IDF Ombudsman (Soldiers' Complaints Commissioner)",
        "pre_oct7_quote": "Repeatedly warned publicly before Oct 7 that IDF ground forces were unprepared for multi-front war and lulled by the illusion of the smart barrier and technology.",
        "post_oct7_quote_or_action": "Stated after the attack that October 7 proved the complete collapse of HaKonceptzya and decades of ground-force downsizing.",
        "source": "Globes"
      },
      {
        "person": "Maj. Gen. Aharon Haliva",
        "role": "Head of IDF Military Intelligence (Aman) on October 7",
        "pre_oct7_quote": "Received the 'Jericho Wall' plan (2022), which was classified as an unrealistic aspiration; remained on vacation in Eilat after an 03:00 update on Oct 7 without joining overnight consultations.",
        "post_oct7_quote_or_action": "Became the first senior officer to resign (April 2024), publicly assuming full command responsibility for the intelligence failure.",
        "source": "Times of Israel; The Guardian; IDF Feb 2025 Probe"
      },
      {
        "person": "Brig. Gen. Avi Rosenfeld",
        "role": "Commander of the 143rd Gaza Division on October 7",
        "pre_oct7_quote": "Oversaw the division under Smart Barrier doctrine, ~50% holiday leaves, and routine dawn stand-to right up until Camp Re'im was stormed.",
        "post_oct7_quote_or_action": "Resigned in June 2024, writing in his resignation letter: 'I failed in my life's mission to protect the Gaza border communities.'",
        "source": "Times of Israel"
      },
      {
        "person": "Unit 414 Tatzpitaniyot & Families (Maya Desiatnik, Yael Rotenberg, Eyal Eshel)",
        "role": "Nahal Oz Border Surveillance Soldiers & Bereaved Families",
        "pre_oct7_quote": "Repeatedly alerted commanders that Hamas drills had become 'nearly continuous', logging camera failures and operatives studying maps—only to have warnings brushed off as 'farmers.'",
        "post_oct7_quote_or_action": "Sixteen female Unit 414 soldiers were killed at Nahal Oz (out of 53 base fatalities, including Roni Eshel) and 7 abducted; families lead calls for an independent State Commission.",
        "source": "IDF Nahal Oz Probe (Mar 2025); KAN; Hadassah Magazine; BBC"
      },
      {
        "person": "Defense Analysts (Amos Harel, Ronen Bergman, Yoav Limor, Giora Eiland, Tamir Hayman)",
        "role": "Senior Israeli Military Correspondents & Former Intelligence/Defense Chiefs",
        "pre_oct7_quote": "Documented before and after the assault the dominance of 'quiet for quiet' deterrence and the dismissal of 'Jericho Wall' and September 2023 exercises.",
        "post_oct7_quote_or_action": "Converged on likening the barrier's collapse to the 'Maginot Line' and '1973 Bar-Lev Line'—a 'psychological fix' that traded human depth and deterrence for exposed sensors.",
        "source": "Haaretz; NYT; Israel Hayom; Globes; INSS"
      }
    ]
  },
  "story_acts": [
    {
      "id": "act-1",
      "act_number": 1,
      "title": "Stage 1: The Fortress Built",
      "subtitle": "2016–2021 • The 65 km Smart Barrier, 27 Defense Systems & Pre-Oct 7 Priorities",
      "scenes": [
        {
          "id": "s01",
          "act_id": "act-1",
          "time_label": "2016–2021",
          "title": "Cold Open Paradox: A ~$1.1B Smart Wall, a Leaked Plan — and 114 Breaches in 24 Minutes",
          "narrative": "A ~$1.1B smart barrier, 27 layered sensor and C4I systems, and a 40-page assault blueprint obtained 17 months earlier — how did 114 breaches open in just 24 minutes on October 7, 2023? This dossier dissects the engineering, ignored warnings, command collapse, war economics, and legal secrecy strictly from primary public records.",
          "metrics": [
            {
              "value": "3.5B NIS",
              "label": "Official Cost (~$1.1B)",
              "tone": "neutral"
            },
            {
              "value": "65 km",
              "label": "Fortified Perimeter",
              "tone": "good"
            },
            {
              "value": "27",
              "label": "Integrated Systems",
              "tone": "good"
            }
          ],
          "hud": {
            "troops": "Full Design",
            "c4i": "100% Online",
            "breaches": "0",
            "attackers": "Pre-attack (0)"
          },
          "camera_preset": {
            "pos": [
              6,
              39,
              43
            ],
            "target": [
              0.5,
              0,
              3.5
            ],
            "stage": "fortress",
            "closeUp": null,
            "compare2018": false,
            "substage": "overview",
            "tick_code": "baseline",
            "layers": {
              "subterranean": true,
              "surface": true,
              "c4i": true,
              "forces": true,
              "anomalies": false
            }
          },
          "highlight_sectors": [
            "zikim",
            "nahal-oz",
            "reim-hq",
            "kerem-shalom"
          ],
          "highlight_nodes": [
            "tech-07",
            "tech-08",
            "tech-21",
            "fc-01"
          ],
          "linked_sources": [
            {
              "label": "Israel MoD Completion (Dec 2021)",
              "epistemic": "official",
              "ref_type": "model",
              "ref_id": "iron_wall"
            },
            {
              "label": "Israeli 5-Layer Tech Stack",
              "epistemic": "official",
              "ref_type": "tech",
              "ref_id": "tech-07"
            }
          ],
          "pov_notes": {
            "neutral": "All parties agree the barrier was the most sensor-dense border fortification in Israel's history, engineered first to eliminate underground tunnel threats.",
            "conceptzia": "Official probes found the completed barrier fostered a 'false sense of security' that reinforced strategic deterrence assumptions.",
            "tech_neglect": "Critics argue that spending $1.1B on automated sensors encouraged cutting human infantry depth along the 65 km line.",
            "anomalies_accountability": "Establishing the barrier's intended 100% visibility baseline sharpens the question of how command stayed blinded for 10–12 hours."
          },
          "forensic_strip": {
            "force": "65 km smart barrier • 27 systems • 3.5B NIS (~$1.1B)",
            "decision_gap": "Assumed sensor saturation could replace standing infantry mass",
            "cable_ref": "CABLE-10"
          },
          "investigation_hook": "How did a ~$1.1B smart wall with a leaked 40-page plan suffer 114 breaches in 24 minutes?",
          "dive_actions": [
            {
              "type": "model",
              "target": "iron_wall",
              "label": "Inspect Iron Wall CAD"
            },
            {
              "type": "cable",
              "target": "CABLE-01",
              "label": "Open Jericho Wall Cable"
            },
            {
              "type": "scenario",
              "target": "oct7_actual",
              "label": "Test Oct 7 Actual 3D"
            }
          ]
        },
        {
          "id": "s02",
          "act_id": "act-1",
          "time_label": "2016–2021 • Cutaway",
          "title": "Inside the Iron Wall: Underground vs. Surface",
          "narrative": "Built by Solel Boneh/Cementcal, Danya Cebus, Elbit, Rafael, and IAI using 220,000 truckloads of concrete and 140,000 tons of steel, the barrier split into two very different defenses. Underground, a deep concrete slurry wall with seismic sensors stopped cross-border tunnels completely. Above ground, the 6-meter smart fence, Roeh-Yoreh remote turrets, Controp optics, ELM-2112 radars, and tethered SkyStar balloons (Tal Shamayim was deployed in northern Israel, not Gaza) functioned only as a detection-and-delay obstacle for <=8 breaches.",
          "metrics": [
            {
              "value": "0",
              "label": "Tunnel Crossings (Oct 7)",
              "tone": "good"
            },
            {
              "value": "6 m",
              "label": "Smart Fence Height",
              "tone": "neutral"
            },
            {
              "value": "<=8",
              "label": "Design Breach Ceiling",
              "tone": "warn"
            }
          ],
          "hud": {
            "troops": "Remote Turrets",
            "c4i": "Sensors Nominal",
            "breaches": "0",
            "attackers": "Pre-attack (0)"
          },
          "camera_preset": {
            "pos": [
              12.5,
              6.8,
              3.0
            ],
            "target": [
              7.8,
              -0.4,
              -6.55
            ],
            "stage": "fortress",
            "closeUp": "cutaway",
            "compare2018": false,
            "substage": "cutaway",
            "tick_code": "baseline",
            "layers": {
              "subterranean": true,
              "surface": true,
              "c4i": true,
              "forces": false,
              "anomalies": false
            }
          },
          "highlight_sectors": [
            "nahal-oz"
          ],
          "highlight_nodes": [
            "fc-01",
            "fc-02",
            "fc-08",
            "fc-09",
            "fc-10",
            "tech-07",
            "tech-08"
          ],
          "linked_sources": [
            {
              "label": "Iron Wall Cutaway Specs (MoD / ENR)",
              "epistemic": "official",
              "ref_type": "contractor",
              "ref_id": "fc-01"
            },
            {
              "label": "SkyStar vs. Tal Shamayim Scope",
              "epistemic": "official",
              "ref_type": "tech",
              "ref_id": "tech-06"
            },
            {
              "label": "Undisclosed Subcontractor Boundary",
              "epistemic": "undisclosed",
              "ref_type": "contractor",
              "ref_id": "fc-19"
            }
          ],
          "pov_notes": {
            "neutral": "The subterranean wall met 100% of its engineering specification; the surface fence explicitly depended on rapid troop arrival.",
            "conceptzia": "Planners scoped surface defenses to 'Parash Peleshet' (small raids of <=8 breaches), assuming intelligence would warn before any mass invasion.",
            "tech_neglect": "Putting cameras, radars, and remote weapons on exposed towers without overhead protection created fragile single points of failure.",
            "anomalies_accountability": "The full 65 km subcontractor ledger and direct foreign hydromill OEM contracts remain undisclosed by the MoD."
          },
          "forensic_strip": {
            "force": "Slurry wall + 6m fence • Roeh-Yoreh • ELM-2112 • SkyStar",
            "decision_gap": "Surface fence scoped for <=8 breaches; subcontractors undisclosed",
            "cable_ref": "CABLE-10"
          },
          "investigation_hook": "Why did the border shift from 100 snipers in 2018 to just 767 combat troops in 2023?",
          "dive_actions": [
            {
              "type": "model",
              "target": "asymmetry_visual",
              "label": "Inspect Gideon & NDAA Gap"
            },
            {
              "type": "scenario",
              "target": "march_2018",
              "label": "Compare 2018 High-Alert"
            }
          ]
        },
        {
          "id": "s03",
          "act_id": "act-1",
          "time_label": "FY2016–FY2023",
          "title": "Sea Barrier, C4I Hubs & the 3.6:1 NDAA Bias",
          "narrative": "At the northern coast, Olenik constructed the 200m x 50m x 6m Zikim breakwater paired with DSIT AquaShield diver sonar and Squadron 916 patrols. Inland, nearly all border optical and weapon feeds converged on two forward command nodes—Nahal Oz (850m from Gaza) and Division HQ at Re'im (6.5 km). Meanwhile, US–Israel NDAA R&D funding (CRS RL33222) tilted 3.6:1 toward anti-tunnel systems ($320.0M) over standalone Counter-UAS ($88.0M), leaving border towers without point drone defense.",
          "metrics": [
            {
              "value": "3.6:1",
              "label": "Anti-Tunnel vs. C-UAS",
              "tone": "warn"
            },
            {
              "value": "$320M / $88M",
              "label": "Pre-Oct 7 NDAA Split",
              "tone": "warn"
            },
            {
              "value": "200 m",
              "label": "Zikim Sea Breakwater",
              "tone": "neutral"
            }
          ],
          "hud": {
            "troops": "Navy 916 + C4I",
            "c4i": "Centralized Hubs",
            "breaches": "0",
            "attackers": "Pre-attack (0)"
          },
          "camera_preset": {
            "pos": [
              14,
              15,
              -7
            ],
            "target": [
              9.5,
              0.2,
              -20.5
            ],
            "stage": "fortress",
            "closeUp": "zikim",
            "compare2018": false,
            "substage": "zikim_ndaa",
            "tick_code": "baseline",
            "layers": {
              "subterranean": true,
              "surface": true,
              "c4i": true,
              "forces": false,
              "anomalies": false
            }
          },
          "highlight_sectors": [
            "zikim",
            "nahal-oz",
            "reim-hq"
          ],
          "highlight_nodes": [
            "ndaa-gap",
            "tech-16",
            "tech-21",
            "src-crs-ndaa"
          ],
          "linked_sources": [
            {
              "label": "CRS Report RL33222 / NDAA FY16–FY25",
              "epistemic": "official",
              "ref_type": "contractor",
              "ref_id": "ndaa"
            },
            {
              "label": "Zikim Maritime Barrier (Olenik / DSIT)",
              "epistemic": "official",
              "ref_type": "model",
              "ref_id": "zikim_maritime"
            },
            {
              "label": "C4I Signal Chain (N1–N7)",
              "epistemic": "official",
              "ref_type": "model",
              "ref_id": "c4i_chain"
            }
          ],
          "pov_notes": {
            "neutral": "NDAA appropriations followed the 2014 tunnel war and 2017 Comptroller audit; C-UAS funding only jumped +60% (FY24) and +120% (FY25) after Oct 7.",
            "conceptzia": "Threat models focused on tunnels and rockets (Iron Dome), discounting cheap commercial quadcopters blinding border towers.",
            "tech_neglect": "Centralizing telemetry on exposed relays and forward hubs with zero tower C-UAS locked in architectural fragility.",
            "anomalies_accountability": "Defense backlogs surged post-Oct 7 (Elbit $28.1B, Rafael ~75B NIS, IAI ~$29B) as emergency C-UAS and Iron Beam awards replaced pre-war gaps."
          },
          "forensic_strip": {
            "force": "Zikim 200m jetty • Sq. 916 • NDAA $320M tunnel vs $88M C-UAS",
            "decision_gap": "3.6:1 R&D tilt left border towers with zero point C-UAS",
            "cable_ref": "CABLE-10"
          },
          "investigation_hook": "Which three threats was the Iron Wall engineered to stop — and where did the blind spot sit?",
          "dive_actions": [
            {
              "type": "model",
              "target": "iron_wall",
              "label": "Iron Wall Layers CAD"
            },
            {
              "type": "model",
              "target": "defense_dome",
              "label": "Inspect <150m Dome Gap"
            }
          ]
        },
        {
          "id": "s04",
          "act_id": "act-1",
          "time_label": "2018–2019 vs. 2023",
          "title": "March of Return: How Dense Troops Built a Wall Myth",
          "narrative": "During the 2018–2019 Great March of Return, the perimeter held—not because of the barrier alone, but under maximum mobilization: scheduled weekly protests, canceled leaves, >100 elite snipers on berms, and up to 3 reinforcing brigades plus artillery in March 2019. Casualty ledgers diverge across sources (214 killed per UN OCHA; contested affiliation claims between UN COI A/HRC/40/74 and ITIC). Military doctrine misread that human-force containment as proof the automated fence could hold with minimal soldiers.",
          "metrics": [
            {
              "value": ">100",
              "label": "Snipers on Berms (2018)",
              "tone": "good"
            },
            {
              "value": "+3 Brigades",
              "label": "March 2019 Surge",
              "tone": "good"
            },
            {
              "value": "214",
              "label": "Fatalities (UN OCHA)",
              "tone": "neutral"
            }
          ],
          "hud": {
            "troops": "Surge (+3 Bdes)",
            "c4i": "100% Mobilized",
            "breaches": "0",
            "attackers": "Pre-attack (0)"
          },
          "camera_preset": {
            "pos": [
              6,
              36,
              40
            ],
            "target": [
              1.0,
              0,
              2.5
            ],
            "stage": "fortress",
            "closeUp": null,
            "compare2018": true,
            "substage": "march2018",
            "tick_code": "baseline",
            "layers": {
              "subterranean": false,
              "surface": true,
              "c4i": false,
              "forces": true,
              "anomalies": false
            }
          },
          "highlight_sectors": [
            "kfar-aza",
            "beeri",
            "kissufim"
          ],
          "highlight_nodes": [
            "doc-gideon-tnufa",
            "AN2"
          ],
          "linked_sources": [
            {
              "label": "2018 vs. 2023 Posture Matrix",
              "epistemic": "official",
              "ref_type": "compare",
              "ref_id": "march_2018"
            },
            {
              "label": "4-Source Casualty Ledger (Disputed)",
              "epistemic": "disputed",
              "ref_type": "compare",
              "ref_id": "casualty_ledger"
            }
          ],
          "pov_notes": {
            "neutral": "Comparing 2018–2019 to 2023 isolates human troop mass: full Southern Command mobilization versus a thinned holiday garrison.",
            "conceptzia": "Containing predictable 2018 demonstrations masked how rapidly a surface fence breaks under unannounced motorized saturation.",
            "tech_neglect": "Crediting the fence rather than the brigades accelerated manpower reductions along the contact line.",
            "anomalies_accountability": "Disputed 2018 ROE and casualty findings remained unresolved, feeding later debates over Oct 7 pre-dawn fire rules."
          },
          "forensic_strip": {
            "force": "2018–2019: >100 snipers + 3 extra brigades + canceled leave",
            "decision_gap": "Doctrine credited the smart wall instead of human troop density",
            "cable_ref": "CABLE-01"
          },
          "investigation_hook": "Why did US NDAA funding favor anti-tunnel R&D 3.6:1 over counter-UAS?",
          "dive_actions": [
            {
              "type": "cable",
              "target": "CABLE-11",
              "label": "Open NDAA 3.6:1 Cable"
            },
            {
              "type": "cable",
              "target": "CABLE-08",
              "label": "Inspect Site 512 Contract"
            }
          ]
        }
      ],
      "act": 1
    },
    {
      "id": "act-2",
      "act_number": 2,
      "title": "Stage 2: Soldier Gaps & Ignored Warnings",
      "subtitle": "2022–Oct 7 06:13 • How the Border Emptied to 767 Troops Before Anyone Crossed",
      "scenes": [
        {
          "id": "s05",
          "act_id": "act-2",
          "time_label": "2015–Oct 2023",
          "title": "Where Did the Soldiers Go? 767 Troops Across 65 km",
          "narrative": "Before a single Hamas fighter approached the fence, three forces hollowed out the perimeter to just 767 combat troops and ~12–14 tanks—an average of 11.8 soldiers per kilometer, with zero troops inside Kibbutz Nir Oz. Multi-year 'small, smart army' ground cuts under Plan Gideon (2015–2019) and Plan Momentum/Tnufa (2020) shrank standing battalions while the West Bank absorbed 25–32 battalions versus 4 on Gaza. Then on Oct 5, two commando companies (~100 troops incl. Egoz) shifted to Huwara (AN1) alongside ~50% Simchat Torah holiday leave (AN2).",
          "metrics": [
            {
              "value": "767",
              "label": "Soldiers on 65 km",
              "tone": "danger"
            },
            {
              "value": "11.8 / km",
              "label": "Average Troop Density",
              "tone": "warn"
            },
            {
              "value": "0",
              "label": "Troops in Nir Oz",
              "tone": "danger"
            }
          ],
          "hud": {
            "troops": "767 (~12–14 tanks)",
            "c4i": "Km-Wide Gaps",
            "breaches": "0",
            "attackers": "Pre-attack (0)"
          },
          "camera_preset": {
            "pos": [
              14,
              52,
              46
            ],
            "target": [
              9.0,
              0,
              -5.0
            ],
            "stage": "gaps",
            "closeUp": null,
            "compare2018": false,
            "substage": "troop_gaps",
            "tick_code": "baseline",
            "layers": {
              "subterranean": false,
              "surface": true,
              "c4i": false,
              "forces": true,
              "anomalies": true
            }
          },
          "highlight_sectors": [
            "erez",
            "nahal-oz",
            "kfar-aza",
            "nir-oz"
          ],
          "highlight_nodes": [
            "doc-gideon-tnufa",
            "AN1",
            "AN2"
          ],
          "linked_sources": [
            {
              "label": "V1: 767 Troops & Gideon/Tnufa Cuts",
              "epistemic": "official",
              "ref_type": "variable",
              "ref_id": "V1"
            },
            {
              "label": "AN1: Oct 5 Huwara Commando Transfer",
              "epistemic": "official",
              "ref_type": "anomaly",
              "ref_id": "AN1"
            },
            {
              "label": "AN2: 50% Holiday Leave & Erez Reopening",
              "epistemic": "official",
              "ref_type": "anomaly",
              "ref_id": "AN2"
            }
          ],
          "pov_notes": {
            "neutral": "The 767-troop baseline is confirmed in IDF 2025 operational probes, leaving multi-kilometer unmanned gaps along the southern and central sectors.",
            "conceptzia": "Command viewed the West Bank as the active theater and read the Sept 28 Erez reopening as proof of Gaza quiet.",
            "tech_neglect": "Plan Gideon and Plan Momentum/Tnufa institutionalized substituting static sensors for standing maneuver battalions.",
            "anomalies_accountability": "Withdrawing elite commando reserves 48 hours prior—on the 50th anniversary of Oct 6, 1973—remains a core inquiry question."
          },
          "forensic_strip": {
            "force": "767 troops • 12–14 Merkava Mk 4 tanks • 0 in Nir Oz • 25–32 bns WB",
            "decision_gap": "Gideon/Tnufa cuts + Oct 5 Huwara MK Sukkot sukkah pullout (AN1) + 50% leave",
            "cable_ref": "CABLE-04"
          },
          "investigation_hook": "Why was the 40-page Jericho Wall blueprint dismissed as aspirational despite exact match?",
          "dive_actions": [
            {
              "type": "cable",
              "target": "CABLE-01",
              "label": "Open CABLE-01 (Jericho)"
            },
            {
              "type": "model",
              "target": "decision_secrecy_funnel",
              "label": "Trace Decision Funnel"
            }
          ]
        },
        {
          "id": "s06",
          "act_id": "act-2",
          "time_label": "Oct 5–7, 00:00",
          "title": "Compounding Local Blind Spots (AN3, AN4, AN7)",
          "narrative": "Local defenses weakened simultaneously across the same gaps. Sderot's 22-member emergency squad carried pistols only after 2022 rifle restrictions, and a power outage locked Kibbutz Nahal Oz's electronic armory (AN3). Two days prior, the Supernova festival (>3,500 attendees) was moved to Re'im and extended into Saturday without notifying border units or assigning an IDF liaison (AN4), while Nahal Oz's SkyStar aerostat stayed grounded for maintenance and bases 850m and 6.5 km from Gaza operated as unfortified rear posts (AN7).",
          "metrics": [
            {
              "value": ">3,500",
              "label": "Unwarned at Nova (AN4)",
              "tone": "danger"
            },
            {
              "value": "0 Rifles",
              "label": "Sderot Standby Squad",
              "tone": "danger"
            },
            {
              "value": "Offline",
              "label": "Nahal Oz Aerostat (AN7)",
              "tone": "warn"
            }
          ],
          "hud": {
            "troops": "767 • Local Gaps",
            "c4i": "Aerostat Offline",
            "breaches": "0",
            "attackers": "Pre-attack (0)"
          },
          "camera_preset": {
            "pos": [
              12,
              19,
              18
            ],
            "target": [
              8.0,
              0.4,
              -1.5
            ],
            "stage": "gaps",
            "closeUp": "nahal-oz",
            "compare2018": false,
            "substage": "local_blindspots",
            "tick_code": "baseline",
            "layers": {
              "subterranean": false,
              "surface": true,
              "c4i": true,
              "forces": true,
              "anomalies": true
            }
          },
          "highlight_sectors": [
            "sderot",
            "nahal-oz",
            "reim-hq"
          ],
          "highlight_nodes": [
            "AN3",
            "AN4",
            "AN7",
            "tech-06"
          ],
          "linked_sources": [
            {
              "label": "AN3: Sderot & Nahal Oz Armory Locks",
              "epistemic": "official",
              "ref_type": "anomaly",
              "ref_id": "AN3"
            },
            {
              "label": "AN4: Nova Relocation Probe (Apr 2025)",
              "epistemic": "official",
              "ref_type": "anomaly",
              "ref_id": "AN4"
            },
            {
              "label": "AN7: Grounded Aerostat & Rear Bases",
              "epistemic": "official",
              "ref_type": "anomaly",
              "ref_id": "AN7"
            }
          ],
          "pov_notes": {
            "neutral": "AN3, AN4, and AN7 are all verified in the official 2025 IDF probes into Sderot, Nahal Oz, Re'im, and the Nova festival.",
            "conceptzia": "Treating Nahal Oz (850m) and Re'im HQ (6.5 km) as 'rear bases' illustrates institutional disbelief in a border overrun.",
            "tech_neglect": "Grounded aerostats, stopped Unit 8200 handheld-radio intercepts, and unhardened command posts compounded blind spots.",
            "anomalies_accountability": "Why >3,500 civilians at Nova received no dispersal order even after overnight alerts remains a sharp accountability failure."
          },
          "forensic_strip": {
            "force": "Sderot 22 pistols only • Nova >3,500 • SkyStar grounded",
            "decision_gap": "Bases at 850m & 6.5km labeled rear posts; zero IDF liaison at Nova",
            "cable_ref": "CABLE-07"
          },
          "investigation_hook": "What did Aman's four warning letters and 'The Big Project' minutes reveal before Oct 7?",
          "dive_actions": [
            {
              "type": "cable",
              "target": "CABLE-02",
              "label": "Open 4 Aman Letters"
            },
            {
              "type": "cable",
              "target": "CABLE-15",
              "label": "Open Big Project Minutes"
            }
          ]
        },
        {
          "id": "s07",
          "act_id": "act-2",
          "time_label": "2022–Sep 2023",
          "title": "The Exposed Blueprint & Dismissed Warnings",
          "narrative": "The assault plan was already inside Israeli intelligence files. From spring 2022, Unit 8200 held the ~40-page 'Jericho Wall' blueprint describing rocket cover, drone blinding of border towers, and base/kibbutz raids; in July 2023 veteran analyst 'V' warned 'I utterly refute that the scenario is imaginary... It is a plan designed to start a war.' On September 19—18 days prior—an 8200 memo estimated a target of 200–250 hostages (251 were taken), alongside four Aman FOIA warning letters, Gallant and Ronen Bar warnings, and Unit 414 fence reports.",
          "metrics": [
            {
              "value": "~40 pp",
              "label": "Jericho Wall Blueprint",
              "tone": "warn"
            },
            {
              "value": "200–250",
              "label": "Sept 19 Hostage Est.",
              "tone": "danger"
            },
            {
              "value": "T-18 Days",
              "label": "Unit 8200 Memo Lead",
              "tone": "warn"
            }
          ],
          "hud": {
            "troops": "767 (No Alert)",
            "c4i": "Warnings Dismissed",
            "breaches": "0",
            "attackers": "Pre-attack (0)"
          },
          "camera_preset": {
            "pos": [
              6,
              38,
              42
            ],
            "target": [
              0.5,
              0,
              3.0
            ],
            "stage": "gaps",
            "closeUp": null,
            "compare2018": false,
            "substage": "jericho_ghost",
            "tick_code": "baseline",
            "layers": {
              "subterranean": false,
              "surface": true,
              "c4i": true,
              "forces": true,
              "anomalies": true
            }
          },
          "highlight_sectors": [
            "erez",
            "netiv-haasara",
            "nahal-oz",
            "reim-hq"
          ],
          "highlight_nodes": [
            "w-01-jericho",
            "w-04-analyst-v",
            "w-07-sept19",
            "w-02-foia-letters",
            "w-06-unit414"
          ],
          "linked_sources": [
            {
              "label": "Jericho Wall & Analyst 'V' (2022–2023)",
              "epistemic": "official",
              "ref_type": "warning",
              "ref_id": "w-01-jericho"
            },
            {
              "label": "Sept 19 Memo: 200–250 Hostages (Kan)",
              "epistemic": "investigative",
              "ref_type": "warning",
              "ref_id": "w-07-sept19"
            },
            {
              "label": "Four Aman FOIA Letters (Disputed)",
              "epistemic": "disputed",
              "ref_type": "warning",
              "ref_id": "w-02-foia-letters"
            }
          ],
          "pov_notes": {
            "neutral": "The operational sequence executed on Oct 7 closely matched the 2022 blueprint and Sept 19 training memo archived inside Unit 8200.",
            "conceptzia": "Official probes acknowledge confirmation bias caused commanders to classify Jericho Wall as aspirational rather than imminent.",
            "tech_neglect": "Rich intelligence collection failed to protect the border once Unit 414 field logs and dissenting analysts were overruled.",
            "anomalies_accountability": "Ongoing disputes between the PMO and intelligence chiefs over the four FOIA letters reinforce calls for an external State Commission."
          },
          "forensic_strip": {
            "force": "Unit 8200 files • Unit 414 logs • 4 Aman warning letters",
            "decision_gap": "Jericho Wall (40p), Analyst 'V' & Sept 19 200–250 memo dismissed",
            "cable_ref": "CABLE-01"
          },
          "investigation_hook": "How did ignored Battalion 414 logs and Huwara redeployments hollow out the perimeter?",
          "dive_actions": [
            {
              "type": "cable",
              "target": "CABLE-03",
              "label": "Open Unit 414 Warnings"
            },
            {
              "type": "scenario",
              "target": "normal_2021",
              "label": "Compare Normal Day 2021"
            }
          ]
        },
        {
          "id": "s08",
          "act_id": "act-2",
          "time_label": "Aug–Oct 2023",
          "title": "Regional Signals & the Site 512 Negev Contract",
          "narrative": "Externally, U.S. intelligence circulated Sept 28 and Oct 5–6 assessments flagging unusual Hamas activity without an H-hour timestamp, while an alleged Egyptian warning attributed to Abbas Kamel remains disputed between U.S. Rep. Michael McCaul's confirmation and Netanyahu/Hanegbi denials. In the Negev, The Intercept (Oct 2023) documented a Pentagon Aug 2, 2023 $35.8M 'Life Support Facility' contract expanding secretive U.S. Site 512 near an AN/TPY-2 ballistic-missile radar on Mount Har Qeren (~20 miles from Gaza). Strict epistemic boundary: zero documentary evidence links Site 512 or its August contract to Oct 7 border events.",
          "metrics": [
            {
              "value": "$35.8M",
              "label": "Site 512 Aug 2 Contract",
              "tone": "neutral"
            },
            {
              "value": "~20 mi",
              "label": "Har Qeren to Gaza",
              "tone": "neutral"
            },
            {
              "value": "0 Links",
              "label": "Proven to Oct 7",
              "tone": "warn"
            }
          ],
          "hud": {
            "troops": "767 on Perimeter",
            "c4i": "Strategic Only",
            "breaches": "0",
            "attackers": "Pre-attack (0)"
          },
          "camera_preset": {
            "pos": [
              10,
              48,
              62
            ],
            "target": [
              3.0,
              0,
              18.0
            ],
            "stage": "gaps",
            "closeUp": null,
            "compare2018": false,
            "substage": "site512_regional",
            "tick_code": "baseline",
            "layers": {
              "subterranean": false,
              "surface": true,
              "c4i": true,
              "forces": true,
              "anomalies": true
            }
          },
          "highlight_sectors": [
            "kerem-shalom",
            "reim-hq"
          ],
          "highlight_nodes": [
            "w-08-cia",
            "w-09-egypt",
            "fc-20",
            "src-investigative-press"
          ],
          "linked_sources": [
            {
              "label": "Site 512 $35.8M Contract (The Intercept)",
              "epistemic": "investigative",
              "ref_type": "contractor",
              "ref_id": "fc-20"
            },
            {
              "label": "CIA Sept 28 – Oct 6 Assessments",
              "epistemic": "investigative",
              "ref_type": "warning",
              "ref_id": "w-08-cia"
            },
            {
              "label": "Egyptian Warning Dispute",
              "epistemic": "disputed",
              "ref_type": "warning",
              "ref_id": "w-09-egypt"
            }
          ],
          "pov_notes": {
            "neutral": "AN/TPY-2 is a high-altitude ballistic-missile radar, not a fence sensor; keeping verified regional contracts separate from unproven causal jumps is mandatory.",
            "conceptzia": "Neither U.S. reporting nor contested diplomatic channels produced an actionable tactical alert breaking Israeli readiness inertia.",
            "tech_neglect": "Strategic space and ballistic radars cannot substitute for manned perimeter depth or low-altitude drone defenses.",
            "anomalies_accountability": "Disputed diplomatic alerts (Egypt) and classified regional facilities require disciplined sourcing rather than speculation."
          },
          "forensic_strip": {
            "force": "Site 512 AN/TPY-2 (Har Qeren) • W912GB-23-C-0005 $35.89M",
            "decision_gap": "Eastward ballistic radar & MILCON 1–3 yr cycle; zero proven Oct 7 link",
            "cable_ref": "CABLE-05"
          },
          "investigation_hook": "Why did hundreds of Israeli SIM activations and 'burning sources' fears halt a 04:00 alert?",
          "dive_actions": [
            {
              "type": "cable",
              "target": "CABLE-04",
              "label": "Open SIM Burst Cable"
            },
            {
              "type": "cable",
              "target": "CABLE-06",
              "label": "Open 04:00 Hold Record"
            }
          ]
        },
        {
          "id": "s09",
          "act_id": "act-2",
          "time_label": "21:00–06:13",
          "title": "The Final Night: SIM Alerts Without Mobilization",
          "narrative": "From 21:00 on Oct 6, dozens of Israeli SIM cards activated inside Gaza, yet midnight consultations deferred review until 10:00 AM. At 03:00 Aman chief Haliva was briefed in Eilat without joining talks; at 03:03 Shin Bet sent an inconclusive cable and dispatched its 'Tequila' team south without warning border bases or Nova; at 04:45 two northern Apaches were ordered for 08:00 while Netanyahu and Gallant slept (AN6). Units ran routine 05:30 dawn stand-to (amid Golani soldier Shalom Sheetrit's disputed Knesset claim of a 05:20 no-patrol order, AN5), and Military Secretary Avi Gil was alerted only at 06:13—16 minutes before impact.",
          "metrics": [
            {
              "value": "03:03",
              "label": "Tequila Sent (No Alert)",
              "tone": "warn"
            },
            {
              "value": "10:00 AM",
              "label": "Deferred Review Time",
              "tone": "danger"
            },
            {
              "value": "T-16 min",
              "label": "Avi Gil Notice (06:13)",
              "tone": "danger"
            }
          ],
          "hud": {
            "troops": "767 (Routine Dawn)",
            "c4i": "SIMs • No Raise",
            "breaches": "0",
            "attackers": "Pre-attack (0)"
          },
          "camera_preset": {
            "pos": [
              5,
              37,
              41
            ],
            "target": [
              0.0,
              0,
              3.5
            ],
            "stage": "gaps",
            "closeUp": null,
            "compare2018": false,
            "substage": "night_sims",
            "tick_code": "03:03",
            "layers": {
              "subterranean": false,
              "surface": true,
              "c4i": true,
              "forces": true,
              "anomalies": true
            }
          },
          "highlight_sectors": [
            "nahal-oz",
            "beeri",
            "reim-hq",
            "kissufim"
          ],
          "highlight_nodes": [
            "w-10-night-sim",
            "w-11-predawn-iaf",
            "w-12-gil-braverman",
            "AN5",
            "AN6"
          ],
          "linked_sources": [
            {
              "label": "AN6: Overnight Decision Chain (IDF / Shin Bet)",
              "epistemic": "official",
              "ref_type": "anomaly",
              "ref_id": "AN6"
            },
            {
              "label": "AN5: Contested 05:20 Patrol Testimony",
              "epistemic": "disputed",
              "ref_type": "anomaly",
              "ref_id": "AN5"
            },
            {
              "label": "06:13 Avi Gil Notice",
              "epistemic": "official",
              "ref_type": "warning",
              "ref_id": "w-12-gil-braverman"
            }
          ],
          "pov_notes": {
            "neutral": "SIM bursts had occurred ~10 times per year without attack; probes document severe misjudgment, while Sheetrit's 05:20 claim remains uncorroborated.",
            "conceptzia": "Deferring to 10:00 AM and sending only a covert counter-terror squad reflects rigid adherence to a non-escalation scenario.",
            "tech_neglect": "Basing standby Apaches north at Ramat David built an unavoidable three-hour response lag into the night.",
            "anomalies_accountability": "Dispatching 'Tequila' at 03:03 while leaving 767 border troops and >3,500 Nova attendees unwarned drives demands for an independent inquiry."
          },
          "forensic_strip": {
            "force": "Dozens of Gaza SIMs • 03:03 Tequila team • 04:45 northern Apaches",
            "decision_gap": "04:00 'burning sources' restraint blocked fence alert; review set for 10:00",
            "cable_ref": "CABLE-07"
          },
          "investigation_hook": "What unfolded between the 05:30 dawn patrol hold and the 06:29 opening barrage?",
          "dive_actions": [
            {
              "type": "cable",
              "target": "CABLE-05",
              "label": "Open 05:30 Patrol Gap"
            },
            {
              "type": "model",
              "target": "c4i_chain",
              "label": "Inspect C4I Collapse"
            }
          ]
        }
      ],
      "act": 2
    },
    {
      "id": "act-3",
      "act_number": 3,
      "title": "Stage 3: Hamas Steps In — The Collision",
      "subtitle": "06:29–19:00 & Aftermath • Drone Blinding, 114 Breaches Through the Gaps & Route 232",
      "scenes": [
        {
          "id": "s10",
          "act_id": "act-3",
          "time_label": "06:29 — 06:37",
          "title": "06:29: Drones Blind the Wall & Decapitate C4I",
          "narrative": "At 06:29, Hamas stepped in with ~3,000 opening rockets pinning soldiers in shelters while modified commercial DJI quadcopters dropped munitions directly onto Roeh-Yoreh turrets, Controp optical masts, and tower generators. With zero point C-UAS on the towers, snipers shot surviving lenses and assault squads demolished cellular and RF relays near Kissufim. Within minutes, overlapping coverage collapsed and C4I links severed into Nahal Oz and Re'im HQ before 'Parash Peleshet' was declared at 06:37.",
          "metrics": [
            {
              "value": "06:29",
              "label": "Blinding H-Hour",
              "tone": "danger"
            },
            {
              "value": "~3,000",
              "label": "Opening Rocket Wave",
              "tone": "danger"
            },
            {
              "value": "0 C-UAS",
              "label": "Tower Drone Defense",
              "tone": "danger"
            }
          ],
          "hud": {
            "troops": "767 Pinned",
            "c4i": "C4I Severed",
            "breaches": "Blinding (06:29)",
            "attackers": "Drones & Rockets"
          },
          "camera_preset": {
            "pos": [
              12,
              14,
              10
            ],
            "target": [
              7.5,
              0.6,
              -4.5
            ],
            "stage": "assault",
            "closeUp": "nahal-oz",
            "compare2018": false,
            "substage": "blinding_0629",
            "tick_code": "06:29",
            "layers": {
              "subterranean": false,
              "surface": true,
              "c4i": true,
              "forces": true,
              "anomalies": true
            }
          },
          "highlight_sectors": [
            "nahal-oz",
            "reim-hq",
            "kissufim"
          ],
          "highlight_nodes": [
            "tech-16",
            "tech-21",
            "nahal-oz",
            "reim-hq"
          ],
          "linked_sources": [
            {
              "label": "C4I Blinding Cascade (N1–N7)",
              "epistemic": "official",
              "ref_type": "model",
              "ref_id": "c4i_chain"
            },
            {
              "label": "Nahal Oz & Re'im Official Probes",
              "epistemic": "official",
              "ref_type": "sector",
              "ref_id": "nahal-oz"
            }
          ],
          "pov_notes": {
            "neutral": "Low-cost commercial drones neutralized an integrated sensor-and-gun perimeter lacking overhead C-UAS and decentralized relays.",
            "conceptzia": "Even 'Parash Peleshet' at 06:37 was built for <=8 breaches and ceased functioning once Re'im HQ lost situational awareness.",
            "tech_neglect": "Exposed cellular masts and tower generators converted tight C4I integration into rapid systemic decapitation.",
            "anomalies_accountability": "Precision targeting of blind spots and tower roofs reflected both soldier social-media leaks and prior fence reconnaissance."
          },
          "forensic_strip": {
            "force": "~3,000 opening rockets • DJI PG-7 drops • Kissufim relay strikes",
            "decision_gap": "Tzeva Adom shelter reflex emptied ramparts; C4I severed in minutes",
            "cable_ref": "CABLE-07"
          },
          "investigation_hook": "How did ~$1,500 quadcopters blind Roeh-Yoreh towers and bypass Trophy APS in 15 minutes?",
          "dive_actions": [
            {
              "type": "model",
              "target": "trophy_top_attack",
              "label": "Inspect Trophy & Mamad CAD"
            },
            {
              "type": "model",
              "target": "c4i_chain",
              "label": "Inspect C4I Severance"
            }
          ]
        },
        {
          "id": "s11",
          "act_id": "act-3",
          "time_label": "06:30 — 07:30",
          "title": "5,000 Fighters Pour Through 114 Breaches in the Gaps",
          "narrative": "Explosives and bulldozers tore 114 breaches (including 37 gates)—over fourteen times the <=8 design ceiling—as ~5,000 attackers poured straight through the unmanned soldier gaps while paragliders cleared the fence into Netiv HaAsara (06:39). At Nahal Oz (850m), ~215 fighters overwhelmed 81 combat troops, burning Unit 414's ops room (53 soldiers killed, incl. 16 Unit 414 observers; 10 abducted). Sderot's police station fell despite ~1,000 uncoordinated troops nearby, and Re'im HQ was stormed at 07:30, paralyzing divisional C2 for 10–12 hours.",
          "metrics": [
            {
              "value": "114",
              "label": "Breaches (37 Gates)",
              "tone": "danger"
            },
            {
              "value": "~5,000",
              "label": "Total Attackers (1:6.5)",
              "tone": "danger"
            },
            {
              "value": "10–12 h",
              "label": "Re'im HQ C2 Paralysis",
              "tone": "danger"
            }
          ],
          "hud": {
            "troops": "767 vs ~5,000",
            "c4i": "Re'im Paralyzed",
            "breaches": "114 Breaches",
            "attackers": "~5,000 Fighters"
          },
          "camera_preset": {
            "pos": [
              6,
              37,
              41
            ],
            "target": [
              1.0,
              0,
              3.5
            ],
            "stage": "assault",
            "closeUp": "reim",
            "compare2018": false,
            "substage": "breach_flow",
            "tick_code": "07:30",
            "layers": {
              "subterranean": false,
              "surface": true,
              "c4i": true,
              "forces": true,
              "anomalies": true
            }
          },
          "highlight_sectors": [
            "netiv-haasara",
            "erez",
            "sderot",
            "nahal-oz",
            "kfar-aza",
            "reim-hq"
          ],
          "highlight_nodes": [
            "nahal-oz",
            "sderot",
            "reim-hq",
            "kfar-aza",
            "tech-08"
          ],
          "linked_sources": [
            {
              "label": "IDF Feb–Apr 2025 Sector Probes",
              "epistemic": "official",
              "ref_type": "sector",
              "ref_id": "nahal-oz"
            },
            {
              "label": "Sderot & Re'im Command Probes",
              "epistemic": "official",
              "ref_type": "sector",
              "ref_id": "sderot"
            }
          ],
          "pov_notes": {
            "neutral": "First organized IAF strikes arrived at 07:11–07:15 without ground coordination; divisional command at Re'im was not cleared until 19:00.",
            "conceptzia": "With C2 decapitated, local cohesion fractured across Sderot, Kfar Aza, and Be'eri despite rapid ad-hoc troop arrivals.",
            "tech_neglect": "Once sensors died, the surface fence offered minutes—not hours—of delay against 114 simultaneous mechanical and explosive breaches.",
            "anomalies_accountability": "The spectacle of ~1,000 soldiers around Sderot lacking unified orders highlights the scale of command collapse."
          },
          "forensic_strip": {
            "force": "~5,000 attackers • 114 breaches (37 gates) • Paga 18 KIA • Nahal Oz 53 KIA",
            "decision_gap": "07:10 IAF war state; 07:15/07:22 first Zik strikes; Re'im HQ down 10–12h",
            "cable_ref": "CABLE-09"
          },
          "investigation_hook": "Why did Kibbutz Nir Am under Inbal Lieberman hold (0 breach) while neighboring sectors fell?",
          "dive_actions": [
            {
              "type": "scenario",
              "target": "oct7_actual",
              "label": "View 12 Breaches in 3D"
            },
            {
              "type": "model",
              "target": "zikim_maritime",
              "label": "Inspect Zikim Sea Breach"
            }
          ]
        },
        {
          "id": "s12",
          "act_id": "act-3",
          "time_label": "06:45 — 13:50",
          "title": "Zikim Sea Flank & Route 232 Ambush Choke",
          "narrative": "At sea, 7 speedboats approached Zikim (06:45): Navy vessels intercepted 5, while 2 landed ~16 fighters during a 40-hour Gaza Division–Navy communications blackout. Inland, Hamas ambushes choked Route 232, blocking Egoz reinforcements and leaving Kibbutz Nir Oz with zero IDF soldiers for ~6 hours until 13:50—after attackers had already left. Hundreds of troops waited outside Be'eri until 13:30, and attackers stumbled upon the unwarned Nova festival at 08:12, killing 378 and abducting 44.",
          "metrics": [
            {
              "value": "40 h",
              "label": "Navy–Division Blackout",
              "tone": "danger"
            },
            {
              "value": "13:50",
              "label": "First Troop in Nir Oz",
              "tone": "danger"
            },
            {
              "value": "378",
              "label": "Killed at Nova (44 Taken)",
              "tone": "danger"
            }
          ],
          "hud": {
            "troops": "Route 232 Cut",
            "c4i": "40h Navy Blackout",
            "breaches": "114 + 2 Boats",
            "attackers": "Active Ambushes"
          },
          "camera_preset": {
            "pos": [
              6,
              35,
              40
            ],
            "target": [
              1.5,
              0,
              5.5
            ],
            "stage": "assault",
            "closeUp": "route232",
            "compare2018": false,
            "substage": "sea_route232",
            "tick_code": "13:50",
            "layers": {
              "subterranean": false,
              "surface": true,
              "c4i": true,
              "forces": true,
              "anomalies": true
            }
          },
          "highlight_sectors": [
            "zikim",
            "beeri",
            "reim-hq",
            "nir-oz",
            "sufa",
            "kerem-shalom"
          ],
          "highlight_nodes": [
            "zikim",
            "beeri",
            "nir-oz",
            "kerem-shalom",
            "src-idf-probes"
          ],
          "linked_sources": [
            {
              "label": "Zikim Probe & 40h Blackout (May 2025)",
              "epistemic": "official",
              "ref_type": "sector",
              "ref_id": "zikim"
            },
            {
              "label": "Nir Oz Probe: Zero Troops Until 13:50",
              "epistemic": "official",
              "ref_type": "sector",
              "ref_id": "nir-oz"
            },
            {
              "label": "Be'eri & Nova Official Probes",
              "epistemic": "official",
              "ref_type": "sector",
              "ref_id": "beeri"
            }
          ],
          "pov_notes": {
            "neutral": "Official probes verify that Kerem Shalom and Sufa were stabilized mainly by local squads and Division 80/Shayetet 13 units rushing from the Egyptian border.",
            "conceptzia": "Absence of a shared operational picture diverted scarce southern reserves north while Nir Oz fought alone.",
            "tech_neglect": "A 40-hour blackout between ground division and Navy exposed severe inter-service C4I incompatibility.",
            "anomalies_accountability": "Six hours with zero troops in Nir Oz and hours of unorganized staging outside Be'eri anchor family demands for systemic accountability."
          },
          "forensic_strip": {
            "force": "7 boats (5 stopped, 2 landed ~16) • Route 232 ambushes • Nova 378 KIA",
            "decision_gap": "40h Navy–Division blackout; zero IDF soldiers in Nir Oz until 13:50",
            "cable_ref": "CABLE-09"
          },
          "investigation_hook": "Why did air support lag for hours while the General Staff learned invasion scale from WhatsApp & TV?",
          "dive_actions": [
            {
              "type": "cable",
              "target": "CABLE-10",
              "label": "Open Ramat David Basing"
            },
            {
              "type": "cable",
              "target": "CABLE-09",
              "label": "Open Apache Fire Record"
            }
          ]
        },
        {
          "id": "s13",
          "act_id": "act-3",
          "time_label": "2024–2026",
          "title": "Aftermath: 06:40 Minutes, Hannibal & Commission Deadlock",
          "narrative": "Controversy continued after Oct 7 across three legal and political fronts. Police unit Lahav 433 investigated PMO chief of staff Tzachi Braverman over efforts to alter Avi Gil's 06:40 call timestamp to 06:29, recommending indictments in late 2026 amid denials. Under the disputed Hannibal record, Haaretz documented 10:32 and 11:22 fire-closure orders, Gallant acknowledged tactical use 'in various places,' and UN COI estimated >=14 civilians killed by friendly fire—while the July 2024 Be'eri probe cleared tank shells in Bessie Cohen's home (13 of 15 hostages killed); meanwhile, on June 29, 2026 the High Court barred Comptroller strategic audits with no State Commission formed by December 2026 (AN8).",
          "metrics": [
            {
              "value": "06:40->06:29",
              "label": "Lahav 433 Transcript Probe",
              "tone": "warn"
            },
            {
              "value": "251",
              "label": "Total Hostages Taken",
              "tone": "danger"
            },
            {
              "value": "0",
              "label": "State Commissions (Dec 26)",
              "tone": "warn"
            }
          ],
          "hud": {
            "troops": "Post-Battle",
            "c4i": "2024–2026 Probes",
            "breaches": "114 Recorded",
            "attackers": "Legal & Audits"
          },
          "camera_preset": {
            "pos": [
              7,
              39,
              43
            ],
            "target": [
              1.5,
              0,
              3.5
            ],
            "stage": "assault",
            "closeUp": null,
            "compare2018": false,
            "substage": "postbattle",
            "tick_code": "19:00",
            "layers": {
              "subterranean": false,
              "surface": true,
              "c4i": true,
              "forces": true,
              "anomalies": true
            }
          },
          "highlight_sectors": [
            "erez",
            "beeri",
            "reim-hq",
            "nir-oz"
          ],
          "highlight_nodes": [
            "AN8",
            "w-12-gil-braverman",
            "src-lahav433",
            "src-un-hcj"
          ],
          "linked_sources": [
            {
              "label": "AN8: Commission Deadlock & HCJ Ruling",
              "epistemic": "official",
              "ref_type": "anomaly",
              "ref_id": "AN8"
            },
            {
              "label": "Hannibal Record vs. Be'eri Probe",
              "epistemic": "disputed",
              "ref_type": "audit",
              "ref_id": "2"
            },
            {
              "label": "Lahav 433 06:40 Minutes Probe",
              "epistemic": "disputed",
              "ref_type": "warning",
              "ref_id": "w-12-gil-braverman"
            }
          ],
          "pov_notes": {
            "neutral": "IDF internal probes, UN COI A/HRC/56, Haaretz reporting, and HCJ rulings must be read side by side with clear epistemic labels.",
            "conceptzia": "Internal military inquiries examined operational failures while executive political decisions remained outside an external commission.",
            "tech_neglect": "Post-war awards pivoted sharply toward C-UAS, the $500M Iron Beam laser, decentralized MARS/Tzayad C4I (>$100M), and a 700m–1 km buffer.",
            "anomalies_accountability": "The 06:40 minutes probe, blocked Comptroller audit, and three-year absence of a State Commission sustain public skepticism."
          },
          "forensic_strip": {
            "force": "Lahav 433 06:40->06:29 probe • 10:32/11:22 Hannibal • HCJ Jun 29, 2026",
            "decision_gap": "Comptroller strategic audit halted; no State Commission through Dec 2026",
            "cable_ref": "CABLE-12"
          },
          "investigation_hook": "What separates 0 holding sectors on Oct 7 from 5 (Normal 2021) and 10 (2018 High-Alert)?",
          "dive_actions": [
            {
              "type": "scenario",
              "target": "march_2018",
              "label": "Run 2018 Scenario (10/2/0)"
            },
            {
              "type": "scenario",
              "target": "normal_2021",
              "label": "Run 2021 Scenario (5/7/0)"
            }
          ]
        }
      ],
      "act": 3
    },
    {
      "id": "act-4",
      "act_number": 4,
      "title": "Stage 4: How It All Met Together & Competing POVs",
      "subtitle": "Forensic Synthesis • Tracing the Convergence & Switching Interpretive Lenses",
      "scenes": [
        {
          "id": "s14",
          "act_id": "act-4",
          "time_label": "Systems Synthesis",
          "title": "The Convergence Anatomy: Four Reinforcing Failures",
          "narrative": "No single breakdown explains October 7 alone; the collapse emerged where all four chains met at 06:29. Tunnel-focused investment (3.6:1 NDAA) left surface towers exposed without C-UAS; Gideon/Tnufa cuts, West Bank deployment, Huwara (AN1), and 50% leave (AN2) created multi-kilometer unmanned gaps; ignored blueprints (Jericho Wall, Sept 19 memo) and overnight paralysis (AN6) prevented mobilization; and commercial drones severed centralized C4I hubs before reserves could reach Route 232.",
          "metrics": [
            {
              "value": "4 Chains",
              "label": "Converging Failures",
              "tone": "warn"
            },
            {
              "value": "8",
              "label": "Documented Anomalies",
              "tone": "warn"
            },
            {
              "value": "12",
              "label": "Pre-Attack Warnings",
              "tone": "neutral"
            }
          ],
          "hud": {
            "troops": "767 vs ~5,000",
            "c4i": "4 Failure Chains",
            "breaches": "114 Breaches",
            "attackers": "Full System Map"
          },
          "camera_preset": {
            "pos": [
              7,
              40,
              44
            ],
            "target": [
              1.0,
              0,
              3.5
            ],
            "stage": "synthesis",
            "closeUp": null,
            "compare2018": false,
            "substage": "convergence",
            "tick_code": "06:45",
            "layers": {
              "subterranean": true,
              "surface": true,
              "c4i": true,
              "forces": true,
              "anomalies": true
            }
          },
          "highlight_sectors": [
            "zikim",
            "sderot",
            "nahal-oz",
            "beeri",
            "reim-hq",
            "nir-oz"
          ],
          "highlight_nodes": [
            "w-01-jericho",
            "w-07-sept19",
            "AN1",
            "AN2",
            "AN6",
            "ndaa-gap",
            "tech-16",
            "fc-20"
          ],
          "linked_sources": [
            {
              "label": "14 Counterfactual Variables (V1–V14)",
              "epistemic": "official",
              "ref_type": "variable",
              "ref_id": "V1"
            },
            {
              "label": "All 12 Warnings & 8 Anomalies",
              "epistemic": "official",
              "ref_type": "anomaly",
              "ref_id": "AN1"
            }
          ],
          "pov_notes": {
            "neutral": "Each chain is supported by primary official or investigative records; their simultaneous alignment produced catastrophic structural amplification.",
            "conceptzia": "Emphasizes how strategic misjudgment and Hamas hardwired tunnel OPSEC linked warnings directly to overnight non-mobilization.",
            "tech_neglect": "Emphasizes how Gideon/Tnufa manpower cuts, 3.6:1 funding bias, grounded aerostats, and centralized C4I built brittle dependence.",
            "anomalies_accountability": "Emphasizes how eight simultaneous anomalies (AN1–AN8) and delayed oversight demand unified judicial investigation."
          },
          "forensic_strip": {
            "force": "6 failed/partial defense layers • 9 outposts • 14 variables (V1–V14)",
            "decision_gap": "Four converging chains amplified 1:6.5 local deficit into systemic collapse",
            "cable_ref": "CABLE-11"
          },
          "investigation_hook": "How did 14 variables converge — and what did financial and Qatari-cash audits establish?",
          "dive_actions": [
            {
              "type": "cable",
              "target": "CABLE-14",
              "label": "Open Qatari $1.8B Cable"
            },
            {
              "type": "cable",
              "target": "CABLE-13",
              "label": "Open EIS / ISA Audit"
            }
          ]
        },
        {
          "id": "s15",
          "act_id": "act-4",
          "time_label": "3 POV Lenses",
          "title": "Evidence Connection Graph & Three Interpretive Lenses",
          "narrative": "Three competing schools interpret the same verified evidence—each with clear internal tensions. Conceptzia Failure stresses deterrence hubris and tunnel-phone secrecy yet struggles with why Jericho Wall and the Sept 19 memo went unacted upon; Tech Neglect links Gideon/Tnufa and 3.6:1 NDAA bias to rear-base tagging yet cannot alone explain hours of post-breach paralysis; Anomalies & Accountability connects AN1–AN8 and the blocked State Commission while facing zero documentary proof of any intentional stand-down order. Open Mode 02 to inspect all 51 linked nodes and test each POV Lens live.",
          "metrics": [
            {
              "value": "58 Nodes",
              "label": "Linked Evidence Graph",
              "tone": "good"
            },
            {
              "value": "3 POVs",
              "label": "Equal-Weight Lenses",
              "tone": "neutral"
            },
            {
              "value": "0 Proof",
              "label": "Of Stand-Down Order",
              "tone": "warn"
            }
          ],
          "hud": {
            "troops": "3 POV Lenses",
            "c4i": "58 Nodes • 93 Links",
            "breaches": "Strict Limits",
            "attackers": "Evidence Graph"
          },
          "camera_preset": {
            "pos": [
              7,
              41,
              45
            ],
            "target": [
              1.0,
              0,
              3.5
            ],
            "stage": "synthesis",
            "closeUp": null,
            "compare2018": false,
            "substage": "pov_synthesis",
            "tick_code": "19:00",
            "layers": {
              "subterranean": true,
              "surface": true,
              "c4i": true,
              "forces": true,
              "anomalies": true
            }
          },
          "highlight_sectors": [
            "nahal-oz",
            "reim-hq",
            "beeri",
            "sderot"
          ],
          "highlight_nodes": [
            "school-official-conceptzia",
            "school-critical-vacuum",
            "school-public-skepticism",
            "AN8"
          ],
          "linked_sources": [
            {
              "label": "School 1: Conceptzia Failure",
              "epistemic": "official",
              "ref_type": "school",
              "ref_id": "school-official-conceptzia"
            },
            {
              "label": "School 2: Tech Neglect & Defense Vacuum",
              "epistemic": "investigative",
              "ref_type": "school",
              "ref_id": "school-critical-vacuum"
            },
            {
              "label": "School 3: Anomalies & State Commission",
              "epistemic": "disputed",
              "ref_type": "school",
              "ref_id": "school-public-skepticism"
            }
          ],
          "pov_notes": {
            "neutral": "Switching the POV Lens re-weights analytical pathways across the 3D scene and graph without altering underlying epistemic grades.",
            "conceptzia": "Core lens: doctrinal surprise, tunnel-wire OPSEC, and benign reading of SIM bursts—constrained by exposed 2022–2023 blueprints.",
            "tech_neglect": "Core lens: Gideon/Tnufa cuts, 3.6:1 R&D skew, and unfortified forward hubs—constrained by post-2014 anti-tunnel mandates.",
            "anomalies_accountability": "Core lens: AN1–AN8 convergence and three-year State Commission deadlock—bounded strictly by zero documentary evidence of a stand-down order."
          },
          "forensic_strip": {
            "force": "58 graph nodes • 20 disclosed cables • 6 legal secrecy veils",
            "decision_gap": "All 9 circumstantial threads weighed against technical limits; 0 stand-down proof",
            "cable_ref": "CABLE-12"
          },
          "investigation_hook": "How do three analytical schools read the same 58 nodes without crossing evidentiary bounds?",
          "dive_actions": [
            {
              "type": "cable",
              "target": "CABLE-12",
              "label": "Open Commission Deadlock"
            },
            {
              "type": "model",
              "target": "decision_secrecy_funnel",
              "label": "Inspect Secrecy Funnel"
            }
          ]
        }
      ],
      "act": 4
    },
    {
      "id": "act-5",
      "act_number": 5,
      "act": 5,
      "title": "Act 5: Accountability, Secrecy & War Economics",
      "subtitle": "From the 15-officer ledger and Turgeman Red probes to PMO legal affairs, 7,900 censor cuts, defense economics, and debunking.",
      "scenes": [
        {
          "id": "s16",
          "act_id": "act-5",
          "scene_3d": "accountability_2025",
          "time_label": "2024–2026 | Command",
          "title": "15 Commanders Ledger, Haliva Audio & Turgeman's Five Red Probes",
          "narrative": "Following Herzi Halevi's resignation and Lt. Gen. Eyal Zamir's appointment (Mar 5, 2025), leaked Channel 12 audio of Aharon Haliva (Aug 2025) and Maj. Gen. (res.) Sami Turgeman's external audit (Nov 2025) exposed stark gaps: across 25 IDF probes, 10 graded Green, 10 Orange, and 5 Red (Gaza strategy, General Staff planning, Night of Oct 6–7, Operations Division, Navy). Zamir issued Nov 2025 reserve dismissals, censures, and active ousters amid a public clash with Defense Minister Israel Katz over frozen appointments.",
          "metrics": [
            {
              "value": "5 Red",
              "label": "Of 25 IDF Probes (Turgeman)",
              "tone": "danger"
            },
            {
              "value": "15 Officers",
              "label": "2023–2026 Command Ledger",
              "tone": "warn"
            },
            {
              "value": "2025-11",
              "label": "Zamir Dismissals & Censures",
              "tone": "neutral"
            }
          ],
          "hud": {
            "troops": "15 Senior Officers",
            "c4i": "10 Green • 10 Orange • 5 Red",
            "breaches": "Zamir vs. Katz Clash",
            "attackers": "Turgeman Panel"
          },
          "camera_preset": {
            "pos": [
              9,
              36,
              40
            ],
            "target": [
              4.5,
              0,
              -4.0
            ],
            "stage": "accountability_2025",
            "scene_3d": "accountability_2025",
            "closeUp": null,
            "compare2018": false,
            "substage": "accountability_2025",
            "tick_code": "19:00",
            "layers": {
              "subterranean": false,
              "surface": true,
              "c4i": true,
              "forces": true,
              "anomalies": true
            }
          },
          "highlight_sectors": [
            "reim-hq",
            "nahal-oz",
            "zikim"
          ],
          "highlight_nodes": [
            "ev-turgeman-zamir",
            "AN7",
            "src-idf-probes"
          ],
          "linked_sources": [
            {
              "label": "Sami Turgeman Panel (Nov 2025)",
              "epistemic": "official",
              "ref_type": "cable",
              "ref_id": "CABLE-19"
            },
            {
              "label": "Aharon Haliva Audio — Channel 12 (Aug 2025)",
              "epistemic": "investigative",
              "ref_type": "cable",
              "ref_id": "CABLE-19"
            },
            {
              "label": "15 Commanders Accountability Ledger",
              "epistemic": "official",
              "ref_type": "dossier",
              "ref_id": "commanders"
            }
          ],
          "pov_notes": {
            "neutral": "Documents concrete military dismissals and censures alongside the continuing absence of a political-echelon State Commission.",
            "conceptzia": "Centers on Aman and General Staff overnight Oct 6–7 errors flagged Red by Turgeman.",
            "tech_neglect": "Connects the Red-graded Navy and Operations probes to unhardened coastal and air-ground warning chains.",
            "anomalies_accountability": "Highlights the Zamir–Katz clash and the unpublished annexes of the five Red-graded inquiries."
          },
          "forensic_strip": {
            "force": "15 officers • 10 Green / 10 Orange / 5 Red (Turgeman Panel)",
            "decision_gap": "Military dismissals executed vs. Zamir–Katz appointment freeze clash",
            "cable_ref": "CABLE-19"
          },
          "investigation_hook": "Why did the Sami Turgeman Panel grade five core IDF Oct 7 inquiries Red (inadequate)?",
          "dive_actions": [
            {
              "type": "cable",
              "target": "CABLE-19",
              "label": "Open Haliva & Turgeman"
            },
            {
              "type": "model",
              "target": "decision_secrecy_funnel",
              "label": "Inspect Model 07 Funnel"
            }
          ]
        },
        {
          "id": "s17",
          "act_id": "act-5",
          "scene_3d": "pmo_secrecy_2025",
          "time_label": "2024–2026 | Secrecy",
          "title": "Qatargate, BibiLeaks, Ronen Bar HCJ Ruling & 7,900 Censor Cuts",
          "narrative": "Three legal-security affairs converged inside the Prime Minister's Office: 'BibiLeaks' / Bild indictments (Nov 2024), 'Qatargate' arrests (Mar 2025) transferred to prosecutors in Jan 2026, and the May 21, 2025 HCJ majority ruling voiding Shin Bet Chief Ronen Bar's dismissal as unlawful and tainted by conflict of interest. Simultaneously, FOIA disclosures showed IDF Military Censor interventions spiking to 7,900 in 2024 (~21.6/day) and 5,727 in 2025, set against PMO denials and Censor operational-security arguments.",
          "metrics": [
            {
              "value": "7,900",
              "label": "Censor Cuts (2024 FOIA)",
              "tone": "danger"
            },
            {
              "value": "2025-05-21",
              "label": "HCJ Ruling (Ronen Bar)",
              "tone": "warn"
            },
            {
              "value": "20 Cables",
              "label": "Paired with Rebuttals",
              "tone": "good"
            }
          ],
          "hud": {
            "troops": "Lahav 433 + HCJ",
            "c4i": "3,316 -> 7,900 -> 5,727",
            "breaches": "6 Secrecy Veils",
            "attackers": "Qatargate + Bild"
          },
          "camera_preset": {
            "pos": [
              11,
              24,
              24
            ],
            "target": [
              6.0,
              0.2,
              0.0
            ],
            "stage": "pmo_secrecy_2025",
            "scene_3d": "pmo_secrecy_2025",
            "closeUp": null,
            "compare2018": false,
            "substage": "pmo_secrecy_2025",
            "tick_code": "19:00",
            "layers": {
              "subterranean": false,
              "surface": true,
              "c4i": true,
              "forces": false,
              "anomalies": true
            }
          },
          "highlight_sectors": [
            "reim-hq",
            "nahal-oz"
          ],
          "highlight_nodes": [
            "ev-qatargate",
            "ev-bibileaks",
            "ev-ronen-bar-hcj",
            "ev-idf-censor"
          ],
          "linked_sources": [
            {
              "label": "Qatargate Probe (Lahav 433 / Jan 2026)",
              "epistemic": "official",
              "ref_type": "cable",
              "ref_id": "CABLE-16"
            },
            {
              "label": "HCJ Ronen Bar Dismissal Ruling (May 21, 2025)",
              "epistemic": "official",
              "ref_type": "cable",
              "ref_id": "CABLE-18"
            },
            {
              "label": "IDF Military Censor FOIA (+972)",
              "epistemic": "official",
              "ref_type": "cable",
              "ref_id": "CABLE-20"
            }
          ],
          "pov_notes": {
            "neutral": "Court records verify all three legal affairs and the censor spike while presenting PMO denials verbatim and stopping short of any stand-down inference.",
            "conceptzia": "Maintains that post-war legal disputes do not alter the documented Oct 6–7 intelligence misassessment.",
            "tech_neglect": "Notes how censorship delayed public scrutiny of 2–4 hr cellular battery blackouts and C4I vulnerabilities.",
            "anomalies_accountability": "Views the overlap of Qatargate, Bar's ouster attempt, and the June 2026 HCJ Comptroller freeze as sharpening the case for a State Commission."
          },
          "forensic_strip": {
            "force": "Qatargate • BibiLeaks • Bar HCJ Ruling • 7,900 Censor Cuts",
            "decision_gap": "Verified court records vs. PMO denials — zero proof of an Oct 7 stand-down",
            "cable_ref": "CABLE-18"
          },
          "investigation_hook": "How do Qatargate, BibiLeaks, and the Ronen Bar HCJ ruling intersect with 7,900 censor cuts?",
          "dive_actions": [
            {
              "type": "cable",
              "target": "CABLE-18",
              "label": "Open Ronen Bar HCJ Ruling"
            },
            {
              "type": "cable",
              "target": "CABLE-16",
              "label": "Open Qatargate Cable"
            },
            {
              "type": "cable",
              "target": "CABLE-20",
              "label": "Open 7,900 Censor FOIA"
            }
          ]
        },
        {
          "id": "s18",
          "act_id": "act-5",
          "scene_3d": "money_energy_proof",
          "time_label": "2023–2026 | Finance",
          "title": "Money, Energy & Proof: US Primes, Local TASE, OBR4 & What Is Debunked",
          "narrative": "Macro war costs reached ~NIS 250B (Bank of Israel) alongside the NIS 133B Nagel blueprint, record US prime backlogs (RTX $218B, Boeing $521.3B), Israeli TASE defense surges (NextVision to $168.4M, Aryt >NIS 1.3B backlog), and Oct 29, 2023 OBR4 gas licenses (Zone G 62% UNCLOS overlap and Eni's exit). Equally vital is what rigorous auditing debunks: no Ben-Gurion Canal exists, zero US congressional or EIS insider-trading charges were filed, and zero wartime Gaza-perimeter MoD contracts exist for NSO Group or Paragon Solutions.",
          "metrics": [
            {
              "value": "~NIS 250B",
              "label": "Macro War Cost (BoI)",
              "tone": "warn"
            },
            {
              "value": "$288M",
              "label": "NextVision Backlog",
              "tone": "neutral"
            },
            {
              "value": "6 / 6",
              "label": "Verified vs. Debunked",
              "tone": "good"
            }
          ],
          "hud": {
            "troops": "7 US Primes + 14 Local",
            "c4i": "OBR4 Zone G (62%)",
            "breaches": "0 SEC/DOJ Charges",
            "attackers": "Verified vs Debunked"
          },
          "camera_preset": {
            "pos": [
              5,
              48,
              52
            ],
            "target": [
              -3.0,
              0,
              8.0
            ],
            "stage": "money_energy_proof",
            "scene_3d": "money_energy_proof",
            "closeUp": null,
            "compare2018": false,
            "substage": "money_energy_proof",
            "tick_code": "19:00",
            "layers": {
              "subterranean": false,
              "surface": true,
              "c4i": true,
              "forces": false,
              "anomalies": true
            }
          },
          "highlight_sectors": [
            "zikim",
            "kerem-shalom",
            "reim-hq"
          ],
          "highlight_nodes": [
            "ev-obr4-imec",
            "ev-tase-surge",
            "fc-20"
          ],
          "linked_sources": [
            {
              "label": "Corporate, US Primes & Local TASE Ledger",
              "epistemic": "official",
              "ref_type": "dossier",
              "ref_id": "corporate"
            },
            {
              "label": "Energy & Corridors (OBR4 / IMEC / Gaza Marine)",
              "epistemic": "official",
              "ref_type": "dossier",
              "ref_id": "energy"
            },
            {
              "label": "Verified vs. Debunked Matrix (6 Cases)",
              "epistemic": "official",
              "ref_type": "vault",
              "ref_id": "debunking"
            }
          ],
          "pov_notes": {
            "neutral": "Financial audits verify wartime defense windfalls and OBR4 overlap with the exact same rigor used to debunk the Ben-Gurion Canal and 100x agorot error.",
            "conceptzia": "Treats defense-sector backlog surges as downstream effects of multi-front war rather than pre-Oct 7 causes.",
            "tech_neglect": "Points to Oct 2024 MAFAT C-UAS trials and NextVision/RADA demand as a reactive catch-up after drone-blinding failures.",
            "anomalies_accountability": "Draws a bright epistemic line between auditable facts ($149M lobbying, OBR4) and unproven conspiracy claims."
          },
          "forensic_strip": {
            "force": "~NIS 250B war cost • 7 primes • 14 domestic firms • OBR4",
            "decision_gap": "Verified contracts & backlogs paired with explicit debunks of Canal, EIS & STOCK Act",
            "cable_ref": "CABLE-13"
          },
          "investigation_hook": "What do defense filings ($218B), TASE booms, and OBR4 Zone G prove — and what is debunked?",
          "dive_actions": [
            {
              "type": "cable",
              "target": "CABLE-13",
              "label": "Open EIS / Agorot Debunk"
            },
            {
              "type": "model",
              "target": "asymmetry_visual",
              "label": "Inspect Defense Economics"
            }
          ]
        }
      ]
    }
  ],
  "evidence_graph": {
    "nodes": [
      {
        "id": "w-01-jericho",
        "type": "warning",
        "label": "Jericho Wall Blueprint (2022)",
        "short_label": "Jericho Wall",
        "epistemic": "official",
        "summary": "~40-page Hamas assault plan acquired by Unit 8200 detailing rocket saturation, drone blinding of towers, and base/kibbutz raids; dismissed as aspirational.",
        "sources": [
          "IDF Feb 2025 Probe",
          "NYT"
        ],
        "povs": [
          "conceptzia",
          "tech_neglect",
          "anomalies_accountability"
        ],
        "ref_tab": "warnings",
        "ref_id": "w-01-jericho"
      },
      {
        "id": "w-02-foia-letters",
        "type": "warning",
        "label": "4 Aman Warning Letters (2023 FOIA)",
        "short_label": "4 Aman Letters",
        "epistemic": "disputed",
        "summary": "Four strategic letters from Aman to Netanyahu (Mar–Jul 2023) warning of deterrence erosion; scope disputed between PMO and IDF/FOIA releases.",
        "sources": [
          "IDF FOIA (May 2024)",
          "Times of Israel"
        ],
        "povs": [
          "conceptzia",
          "tech_neglect",
          "anomalies_accountability"
        ],
        "ref_tab": "warnings",
        "ref_id": "w-02-foia-letters"
      },
      {
        "id": "w-03-gallant",
        "type": "warning",
        "label": "Defense Minister Gallant National Warning (Mar 25, 2023)",
        "short_label": "Gallant Mar 25",
        "epistemic": "official",
        "summary": "Televised national alert warning that internal rift and deterrence erosion posed a clear, immediate threat to national security; temporarily led to his dismissal.",
        "sources": [
          "Channel 12",
          "Times of Israel"
        ],
        "povs": [
          "conceptzia",
          "tech_neglect",
          "anomalies_accountability"
        ],
        "ref_tab": "warnings",
        "ref_id": "w-03-gallant"
      },
      {
        "id": "w-04-analyst-v",
        "type": "warning",
        "label": "Unit 8200 Analyst 'V' Escalation (Jul 2023)",
        "short_label": "Analyst 'V'",
        "epistemic": "investigative",
        "summary": "Veteran analyst flagged live Hamas exercises matching Jericho Wall and rejected claims it was imaginary; overruled by superiors.",
        "sources": [
          "Channel 12",
          "Times of Israel"
        ],
        "povs": [
          "conceptzia",
          "tech_neglect",
          "anomalies_accountability"
        ],
        "ref_tab": "warnings",
        "ref_id": "w-04-analyst-v"
      },
      {
        "id": "w-05-bar-halevi",
        "type": "warning",
        "label": "Shin Bet Chief 'Warning of War' (Jul 23, 2023)",
        "short_label": "Bar Jul 23",
        "epistemic": "investigative",
        "summary": "Shin Bet director Ronen Bar explicitly warned Netanyahu on July 23, 2023 of an impending war threat.",
        "sources": [
          "KAN",
          "Haaretz"
        ],
        "povs": [
          "conceptzia",
          "anomalies_accountability"
        ],
        "ref_tab": "warnings",
        "ref_id": "w-05-bar-halevi"
      },
      {
        "id": "w-06-unit414",
        "type": "warning",
        "label": "Unit 414 Observers & Sept 13 Blast",
        "short_label": "Unit 414 Logs",
        "epistemic": "official",
        "summary": "Female Tatzpitaniyot at Nahal Oz logged daily fence drills, mock breaching, and Sept 13 barrier blasts; repeatedly dismissed by brigade commanders.",
        "sources": [
          "IDF Mar 2025 Probe",
          "Times of Israel"
        ],
        "povs": [
          "tech_neglect",
          "anomalies_accountability"
        ],
        "ref_tab": "warnings",
        "ref_id": "w-06-unit414"
      },
      {
        "id": "w-07-sept19",
        "type": "warning",
        "label": "Sept 19 Memo: 200–250 Hostages Target",
        "short_label": "Sept 19 Memo",
        "epistemic": "investigative",
        "summary": "18 days pre-attack, Unit 8200 documented raid training and estimated a Hamas target of 200–250 hostages (251 were abducted).",
        "sources": [
          "KAN (Jun 2024)",
          "Times of Israel"
        ],
        "povs": [
          "conceptzia",
          "tech_neglect",
          "anomalies_accountability"
        ],
        "ref_tab": "warnings",
        "ref_id": "w-07-sept19"
      },
      {
        "id": "w-08-cia",
        "type": "warning",
        "label": "U.S. Intelligence Assessments (Sep 28–Oct 6)",
        "short_label": "CIA Signals",
        "epistemic": "investigative",
        "summary": "Pre-attack U.S. assessments warned of unusual Hamas activity without specifying an attack time or tactical H-hour.",
        "sources": [
          "CNN",
          "CBS"
        ],
        "povs": [
          "conceptzia"
        ],
        "ref_tab": "warnings",
        "ref_id": "w-08-cia"
      },
      {
        "id": "w-09-egypt",
        "type": "warning",
        "label": "Egyptian Warning Dispute (Kamel / McCaul)",
        "short_label": "Egypt Dispute",
        "epistemic": "disputed",
        "summary": "Rep. Michael McCaul confirmed an Egyptian alert prior to Oct 7; Netanyahu and NSA Hanegbi flatly denied receiving it.",
        "sources": [
          "AP",
          "Times of Israel"
        ],
        "povs": [
          "anomalies_accountability"
        ],
        "ref_tab": "warnings",
        "ref_id": "w-09-egypt"
      },
      {
        "id": "w-10-night-sim",
        "type": "warning",
        "label": "Overnight SIMs (21:00) & 03:03 Tequila Dispatch",
        "short_label": "SIMs & Tequila",
        "epistemic": "official",
        "summary": "Dozens of Israeli SIM activations in Gaza preceded a midnight deferral to 10:00 AM and a 03:03 Shin Bet 'Tequila' dispatch unshared with frontier units.",
        "sources": [
          "IDF Feb 2025 Probe",
          "Shin Bet Mar 2025 Probe"
        ],
        "povs": [
          "conceptzia",
          "tech_neglect",
          "anomalies_accountability"
        ],
        "ref_tab": "warnings",
        "ref_id": "w-10-night-sim"
      },
      {
        "id": "w-11-predawn-iaf",
        "type": "warning",
        "label": "04:45 Non-Urgent Air Orders & 05:15 Wrap-Up",
        "short_label": "04:45 Air Lag",
        "epistemic": "official",
        "summary": "IDF consultations ordered two Apaches from northern Ramat David at 04:45 for an 08:00 arrival without waking political leadership or raising border alert.",
        "sources": [
          "IDF Feb 2025 Probe",
          "Times of Israel"
        ],
        "povs": [
          "conceptzia",
          "tech_neglect",
          "anomalies_accountability"
        ],
        "ref_tab": "warnings",
        "ref_id": "w-11-predawn-iaf"
      },
      {
        "id": "w-12-gil-braverman",
        "type": "warning",
        "label": "06:13 Gil Call & 06:40 Minutes Alteration Probe",
        "short_label": "06:40 Probe",
        "epistemic": "disputed",
        "summary": "Avi Gil received first notice at 06:13 and briefed Netanyahu at 06:40; Lahav 433 investigated PMO pressure to alter minutes to 06:29.",
        "sources": [
          "Times of Israel",
          "Lahav 433"
        ],
        "povs": [
          "anomalies_accountability"
        ],
        "ref_tab": "warnings",
        "ref_id": "w-12-gil-braverman"
      },
      {
        "id": "AN1",
        "type": "anomaly",
        "label": "AN1: Two Commando Companies Sent to Huwara (Oct 5)",
        "short_label": "AN1 Huwara",
        "epistemic": "official",
        "summary": "48 hours before Oct 7, ~100 commando troops (incl. Egoz) were redeployed from the Gaza perimeter to Huwara in the West Bank.",
        "sources": [
          "Kan",
          "Times of Israel",
          "IDF Spokesperson"
        ],
        "povs": [
          "conceptzia",
          "tech_neglect",
          "anomalies_accountability"
        ],
        "ref_tab": "warnings",
        "ref_id": "AN1"
      },
      {
        "id": "AN2",
        "type": "anomaly",
        "label": "AN2: 50% Holiday Leave & Erez Reopening (767 Troops)",
        "short_label": "AN2 50% Leave",
        "epistemic": "official",
        "summary": "Erez reopened Sept 28 and ~50% holiday leave left just 767 combat troops on 65 km, atop Gideon/Tnufa cuts, on the 50th anniversary of 1973.",
        "sources": [
          "IDF Feb–Mar 2025 Probes"
        ],
        "povs": [
          "conceptzia",
          "tech_neglect",
          "anomalies_accountability"
        ],
        "ref_tab": "warnings",
        "ref_id": "AN2"
      },
      {
        "id": "AN3",
        "type": "anomaly",
        "label": "AN3: Sderot Pistol-Only Squad & Nahal Oz Armory Lock",
        "short_label": "AN3 Rifle Curbs",
        "epistemic": "official",
        "summary": "Rifles were withdrawn from Sderot's 22-person standby squad in 2022; power loss disabled Kibbutz Nahal Oz's electronic armory lock. (Control case: Nir Am / Inbal Lieberman broke lock protocol early -> 0 breach.)",
        "sources": [
          "IDF Apr 2025 Sderot Probe"
        ],
        "povs": [
          "tech_neglect",
          "anomalies_accountability"
        ],
        "ref_tab": "warnings",
        "ref_id": "AN3"
      },
      {
        "id": "AN4",
        "type": "anomaly",
        "label": "AN4: Nova Festival Relocation & Extension",
        "short_label": "AN4 Nova",
        "epistemic": "official",
        "summary": "Relocated to Re'im and extended into Saturday without alerting border troops or assigning an IDF liaison; >3,500 civilians exposed (378 killed).",
        "sources": [
          "IDF Apr 2025 Nova Probe"
        ],
        "povs": [
          "conceptzia",
          "anomalies_accountability"
        ],
        "ref_tab": "warnings",
        "ref_id": "AN4"
      },
      {
        "id": "AN5",
        "type": "anomaly",
        "label": "AN5: Contested 05:20 Dawn Patrol Order (Sheetrit)",
        "short_label": "AN5 05:20 Claim",
        "epistemic": "disputed",
        "summary": "Probes record routine 05:30 dawn stand-to; wounded soldier Shalom Sheetrit testified at Knesset (Jul 17, 2025) of a 05:20 order barring fence patrols until 09:00.",
        "sources": [
          "IDF Probes 2025",
          "Knesset Testimony Jul 2025"
        ],
        "povs": [
          "anomalies_accountability"
        ],
        "ref_tab": "warnings",
        "ref_id": "AN5"
      },
      {
        "id": "AN6",
        "type": "anomaly",
        "label": "AN6: Overnight Decision Paralysis (21:00–06:13)",
        "short_label": "AN6 Night Hold",
        "epistemic": "official",
        "summary": "Aman chief stayed in Eilat after 03:00 brief; PM/DefMin not woken; 04:45 Apaches scheduled for 08:00; review deferred to 10:00 AM.",
        "sources": [
          "IDF & Shin Bet 2025 Probes"
        ],
        "povs": [
          "conceptzia",
          "tech_neglect",
          "anomalies_accountability"
        ],
        "ref_tab": "warnings",
        "ref_id": "AN6"
      },
      {
        "id": "AN7",
        "type": "anomaly",
        "label": "AN7: Multi-Domain Gaps (Aerostat, 8200 Radio, Rear Bases)",
        "short_label": "AN7 Multi-Gaps",
        "epistemic": "official",
        "summary": "Nahal Oz aerostat offline for days; Unit 8200 halted handheld radio monitoring (~2022); 850m/6.5km posts labeled rear bases; 40h Navy blackout. Ramat David Apaches reflected Hezbollah priority; General Staff learned scale via WhatsApp/TV.",
        "sources": [
          "IDF 2025 Probes",
          "NYT"
        ],
        "povs": [
          "conceptzia",
          "tech_neglect",
          "anomalies_accountability"
        ],
        "ref_tab": "warnings",
        "ref_id": "AN7"
      },
      {
        "id": "AN8",
        "type": "anomaly",
        "label": "AN8: State Commission Deadlock & HCJ Ruling (2024–2026)",
        "short_label": "AN8 Commission",
        "epistemic": "official",
        "summary": "Three years without an independent State Commission; on June 29, 2026 the High Court barred the State Comptroller from auditing strategic issues.",
        "sources": [
          "Times of Israel",
          "HCJ Jun 29, 2026"
        ],
        "povs": [
          "anomalies_accountability"
        ],
        "ref_tab": "warnings",
        "ref_id": "AN8"
      },
      {
        "id": "tech-07",
        "type": "tech",
        "label": "Subterranean Slurry Wall & Seismic Grid",
        "short_label": "Slurry Wall",
        "epistemic": "official",
        "summary": "Deep concrete diaphragm wall with seismic/acoustic grid; achieved 100% design goal (0 cross-border tunnel breaches on Oct 7).",
        "sources": [
          "Israel MoD",
          "IDF Feb 2025 Probe"
        ],
        "povs": [
          "conceptzia",
          "tech_neglect",
          "anomalies_accountability"
        ],
        "ref_tab": "compare",
        "ref_id": "tech-07"
      },
      {
        "id": "tech-08",
        "type": "tech",
        "label": "6m Galvanized Smart Fence & PIDS",
        "short_label": "Smart Fence",
        "epistemic": "official",
        "summary": "Detection-and-delay surface obstacle scoped for <=8 breaches; breached at 114 points via explosives and bulldozers once blinded.",
        "sources": [
          "IDF Feb 2025 Probe",
          "Times of Israel"
        ],
        "povs": [
          "tech_neglect",
          "conceptzia"
        ],
        "ref_tab": "compare",
        "ref_id": "tech-08"
      },
      {
        "id": "tech-21",
        "type": "tech",
        "label": "Roeh-Yoreh Remote Weapon Stations",
        "short_label": "Roeh-Yoreh",
        "epistemic": "official",
        "summary": "Concrete-mounted remote turrets lacking point C-UAS defenses; disabled within minutes by commercial quadcopter munitions.",
        "sources": [
          "Washington Post",
          "ICCT",
          "INSS"
        ],
        "povs": [
          "tech_neglect"
        ],
        "ref_tab": "compare",
        "ref_id": "tech-21"
      },
      {
        "id": "tech-06",
        "type": "tech",
        "label": "SkyStar Tethered Aerostat (Nahal Oz Offline)",
        "short_label": "SkyStar",
        "epistemic": "official",
        "summary": "Gaza relied on tethered SkyStar balloons (Tal Shamayim was in northern Israel); Nahal Oz balloon was grounded for days before Oct 7.",
        "sources": [
          "IDF Mar 2025 Probe",
          "RT LTA"
        ],
        "povs": [
          "tech_neglect"
        ],
        "ref_tab": "compare",
        "ref_id": "tech-06"
      },
      {
        "id": "tech-16",
        "type": "tech",
        "label": "Hoshen / Vered Harim C4I Backbone",
        "short_label": "C4I Backbone",
        "epistemic": "official",
        "summary": "Centralized sensor-to-shooter network reliant on exposed cellular/RF masts, generators, and unfortified Nahal Oz/Re'im nodes—paralyzed at 06:29.",
        "sources": [
          "Washington Post",
          "INSS",
          "IDF Probes"
        ],
        "povs": [
          "tech_neglect"
        ],
        "ref_tab": "compare",
        "ref_id": "tech-16"
      },
      {
        "id": "tech-13",
        "type": "tech",
        "label": "Unit 8200 SIGINT (Exposed Files vs. Tunnel Wires)",
        "short_label": "Unit 8200",
        "epistemic": "official",
        "summary": "Held Jericho Wall and Sept 19 memo, yet stopped handheld radio monitoring (~2022) while Hamas used hardwired tunnel phones for H-hour.",
        "sources": [
          "NYT",
          "Kan",
          "IDF Probes"
        ],
        "povs": [
          "conceptzia",
          "tech_neglect"
        ],
        "ref_tab": "compare",
        "ref_id": "tech-13"
      },
      {
        "id": "fc-01",
        "type": "contractor",
        "label": "Shikun & Binui / Solel Boneh / Cementcal",
        "short_label": "Solel Boneh",
        "epistemic": "official",
        "summary": "860M NIS civil & geotechnical prime contractor constructing ~15 km of the subterranean slurry wall.",
        "sources": [
          "Globes",
          "ENR",
          "Cementcal"
        ],
        "povs": [
          "tech_neglect"
        ],
        "ref_tab": "contractors",
        "ref_id": "fc-01"
      },
      {
        "id": "fc-02",
        "type": "contractor",
        "label": "Danya Cebus & Geo Danya",
        "short_label": "Danya Cebus",
        "epistemic": "investigative",
        "summary": "~770M NIS subterranean wall contractor covering ~16.8 km across three southern/central sections.",
        "sources": [
          "Globes",
          "Who Profits"
        ],
        "povs": [
          "tech_neglect"
        ],
        "ref_tab": "contractors",
        "ref_id": "fc-02"
      },
      {
        "id": "fc-08",
        "type": "contractor",
        "label": "Elbit Systems (Smart Fence, Torch-X, $28.1B Backlog)",
        "short_label": "Elbit Systems",
        "epistemic": "official",
        "summary": "Prime fence/C4I integrator; backlog expanded from $17.8B (2023) to $28.1B (2025) alongside 2026 MARS/Tzayad edge-C4I contracts.",
        "sources": [
          "Elbit Form 20-F",
          "Globes"
        ],
        "povs": [
          "tech_neglect"
        ],
        "ref_tab": "contractors",
        "ref_id": "fc-08"
      },
      {
        "id": "fc-09",
        "type": "contractor",
        "label": "Rafael (Roeh-Yoreh, Iron Dome, 75B NIS Backlog)",
        "short_label": "Rafael",
        "epistemic": "official",
        "summary": "Supplier of Roeh-Yoreh turrets and Iron Dome; post-Oct 7 backlog reached ~75B NIS plus $500M Iron Beam laser production award.",
        "sources": [
          "Rafael Reports",
          "Breaking Defense"
        ],
        "povs": [
          "tech_neglect"
        ],
        "ref_tab": "contractors",
        "ref_id": "fc-09"
      },
      {
        "id": "fc-10",
        "type": "contractor",
        "label": "IAI / ELTA Systems (ELM-2112 Radar, $29B Backlog)",
        "short_label": "IAI / ELTA",
        "epistemic": "official",
        "summary": "Persistent ground/coastal radar developer whose unified backlog rose from ~$18B (2023) to ~$29B (2025).",
        "sources": [
          "IAI Reports",
          "Globes"
        ],
        "povs": [
          "tech_neglect"
        ],
        "ref_tab": "contractors",
        "ref_id": "fc-10"
      },
      {
        "id": "ndaa-gap",
        "type": "contractor",
        "label": "NDAA 3.6:1 Skew ($320M Anti-Tunnel vs. $88M C-UAS)",
        "short_label": "NDAA 3.6:1",
        "epistemic": "official",
        "summary": "CRS RL33222 documents a 3.6:1 pre-Oct 7 US–Israel R&D funding imbalance favoring tunnels over drones before C-UAS budgets doubled in FY24–25.",
        "sources": [
          "CRS Report RL33222",
          "Defense News"
        ],
        "povs": [
          "tech_neglect"
        ],
        "ref_tab": "contractors",
        "ref_id": "ndaa"
      },
      {
        "id": "fc-20",
        "type": "contractor",
        "label": "Site 512 — $35.8M Aug 2, 2023 Pentagon Contract (Negev)",
        "short_label": "Site 512 ($35.8M)",
        "epistemic": "investigative",
        "summary": "Pentagon awarded $35.8M on Aug 2, 2023 for a Life Support Facility at secretive U.S. AN/TPY-2 radar Site 512 on Mount Har Qeren (~20 mi from Gaza). Strict boundary: zero proven link to Oct 7.",
        "sources": [
          "The Intercept (Oct 2023)",
          "DoD Filings"
        ],
        "povs": [
          "tech_neglect",
          "anomalies_accountability"
        ],
        "ref_tab": "contractors",
        "ref_id": "fc-20"
      },
      {
        "id": "doc-gideon-tnufa",
        "type": "contractor",
        "label": "IDF Plan Gideon (2015–19) & Plan Momentum/Tnufa (2020)",
        "short_label": "Gideon & Tnufa",
        "epistemic": "official",
        "summary": "'Small, smart army' multi-year restructuring cutting standing infantry/armored battalions and service length in favor of tech and standoff fires, producing the 767-troop floor.",
        "sources": [
          "IDF Doctrinal Reviews",
          "INSS",
          "Haaretz"
        ],
        "povs": [
          "tech_neglect",
          "conceptzia"
        ],
        "ref_tab": "lab",
        "ref_id": "V1"
      },
      {
        "id": "zikim",
        "type": "sector",
        "label": "Zikim Beach & Bahad 4 (7 Boats / 40h Blackout)",
        "short_label": "Zikim",
        "epistemic": "official",
        "summary": "5 of 7 boats intercepted, ~16 fighters landed at 06:45; Golani 51 withdrew leaving 17 civilians exposed amid a 40h Gaza Division–Navy blackout.",
        "sources": [
          "IDF May 2025 Zikim Probe"
        ],
        "povs": [
          "tech_neglect",
          "conceptzia"
        ],
        "ref_tab": "sim",
        "ref_id": "zikim"
      },
      {
        "id": "sderot",
        "type": "sector",
        "label": "Sderot Police Station (22 Pistols / ~1,000 Troops)",
        "short_label": "Sderot",
        "epistemic": "official",
        "summary": "Standby squad lacked rifles (AN3); ~40 attackers seized police station despite ~1,000 IDF troops nearby lacking centralized C2.",
        "sources": [
          "IDF Apr 2025 Sderot Probe"
        ],
        "povs": [
          "tech_neglect",
          "anomalies_accountability"
        ],
        "ref_tab": "sim",
        "ref_id": "sderot"
      },
      {
        "id": "nahal-oz",
        "type": "sector",
        "label": "Nahal Oz Outpost & Unit 414 (850m, 53 Killed)",
        "short_label": "Nahal Oz",
        "epistemic": "official",
        "summary": "Classified as a rear base 850m from Gaza with offline aerostat; 215 attackers overran Unit 414 ops room (53 soldiers killed, 10 abducted).",
        "sources": [
          "IDF Mar 2025 Nahal Oz Probe"
        ],
        "povs": [
          "conceptzia",
          "tech_neglect",
          "anomalies_accountability"
        ],
        "ref_tab": "sim",
        "ref_id": "nahal-oz"
      },
      {
        "id": "kfar-aza",
        "type": "sector",
        "label": "Kfar Aza (64 Killed, Late Evacuation)",
        "short_label": "Kfar Aza",
        "epistemic": "official",
        "summary": "~250 attackers breached pre-07:00; 55 of 64 fatalities occurred before major relief arrival; full clearing took until Oct 10.",
        "sources": [
          "IDF Mar 2025 Kfar Aza Probe"
        ],
        "povs": [
          "conceptzia",
          "tech_neglect"
        ],
        "ref_tab": "sim",
        "ref_id": "kfar-aza"
      },
      {
        "id": "beeri",
        "type": "sector",
        "label": "Be'eri (Troops Stalled Until 13:30 / Bessie Cohen House)",
        "short_label": "Be'eri",
        "epistemic": "official",
        "summary": "Hundreds of troops massed outside gate for hours without unified command; 13 of 15 hostages died at Bessie Cohen house (tanks cleared by probe, UN COI disputed).",
        "sources": [
          "IDF Jul 2024 Be'eri Probe",
          "UN COI"
        ],
        "povs": [
          "conceptzia",
          "anomalies_accountability"
        ],
        "ref_tab": "sim",
        "ref_id": "beeri"
      },
      {
        "id": "reim-hq",
        "type": "sector",
        "label": "Camp Re'im HQ (6.5 km) & Nova Festival (378 Killed)",
        "short_label": "Re'im & Nova",
        "epistemic": "official",
        "summary": "143rd Division HQ paralyzed for 10–12h (07:30–19:00); attackers chanced upon unwarned >3,500-person Nova festival at 08:12 (378 killed, 44 abducted).",
        "sources": [
          "IDF 2025 Re'im & Nova Probes"
        ],
        "povs": [
          "conceptzia",
          "tech_neglect",
          "anomalies_accountability"
        ],
        "ref_tab": "sim",
        "ref_id": "reim-hq"
      },
      {
        "id": "nir-oz",
        "type": "sector",
        "label": "Kibbutz Nir Oz (Zero IDF Soldiers Until 13:50)",
        "short_label": "Nir Oz",
        "epistemic": "official",
        "summary": "300–500 attackers operated ~6 hours unopposed by IDF ground forces; Egoz relief stalled by Route 232 ambushes; troops entered 40+ min after attackers exited.",
        "sources": [
          "IDF Mar 2025 Nir Oz Probe"
        ],
        "povs": [
          "conceptzia",
          "tech_neglect",
          "anomalies_accountability"
        ],
        "ref_tab": "sim",
        "ref_id": "nir-oz"
      },
      {
        "id": "kerem-shalom",
        "type": "sector",
        "label": "Kerem Shalom & Sufa (Route 232 Interdiction)",
        "short_label": "Kerem Shalom",
        "epistemic": "official",
        "summary": "Main company pinned at Camp Amitai; local squad and Div 80 Caracal/Shayetet 13 units from Egypt border contained southernmost breaches.",
        "sources": [
          "IDF May 2025 Probe"
        ],
        "povs": [
          "tech_neglect",
          "conceptzia"
        ],
        "ref_tab": "sim",
        "ref_id": "kerem-shalom"
      },
      {
        "id": "src-idf-probes",
        "type": "source",
        "label": "IDF Operational Probes (Jul 2024 – May 2025)",
        "short_label": "IDF Probes",
        "epistemic": "official",
        "summary": "Official sector, General Staff, IAF, and Navy probes documenting 114 breaches, 767 troops, 40h blackout, and systemic 'false sense of security.'",
        "sources": [
          "IDF Spokesperson Releases"
        ],
        "povs": [
          "conceptzia",
          "tech_neglect",
          "anomalies_accountability"
        ],
        "ref_tab": "contractors",
        "ref_id": "audit:2"
      },
      {
        "id": "src-shinbet-probe",
        "type": "source",
        "label": "Shin Bet Internal Probe (March 2025)",
        "short_label": "Shin Bet Probe",
        "epistemic": "official",
        "summary": "Documented the 03:03 cable, 'Tequila' dispatch, HUMINT blindness, and pre-attack misreading of Hamas intentions.",
        "sources": [
          "Shin Bet Summary (Mar 2025)"
        ],
        "povs": [
          "conceptzia",
          "anomalies_accountability"
        ],
        "ref_tab": "warnings",
        "ref_id": "w-10-night-sim"
      },
      {
        "id": "src-crs-ndaa",
        "type": "source",
        "label": "CRS Report RL33222 / NDAA (FY2016–FY2025)",
        "short_label": "CRS RL33222",
        "epistemic": "official",
        "summary": "U.S. Congressional Record verifying $320M anti-tunnel vs. $88M C-UAS pre-Oct 7 appropriations (3.6:1 ratio).",
        "sources": [
          "Congressional Research Service"
        ],
        "povs": [
          "tech_neglect"
        ],
        "ref_tab": "contractors",
        "ref_id": "ndaa"
      },
      {
        "id": "src-investigative-press",
        "type": "source",
        "label": "Investigative Press (NYT, WaPo, Haaretz, Kan, The Intercept)",
        "short_label": "Investigative Press",
        "epistemic": "investigative",
        "summary": "Broke Jericho Wall specifics, Sept 19 memo, C4I tower attacks, Hannibal cables, and Aug 2, 2023 Site 512 Pentagon contract.",
        "sources": [
          "NYT",
          "Washington Post",
          "Haaretz",
          "Kan",
          "The Intercept"
        ],
        "povs": [
          "conceptzia",
          "tech_neglect",
          "anomalies_accountability"
        ],
        "ref_tab": "contractors",
        "ref_id": "fc-20"
      },
      {
        "id": "src-un-hcj",
        "type": "source",
        "label": "UN COI A/HRC/56 & Israel High Court (Jun 29, 2026)",
        "short_label": "UN COI & HCJ",
        "epistemic": "disputed",
        "summary": "UN report on 2018 casualties & Hannibal estimates alongside HCJ 2026 ruling halting State Comptroller audits pending State Commission.",
        "sources": [
          "UN HRC",
          "Israel High Court"
        ],
        "povs": [
          "anomalies_accountability"
        ],
        "ref_tab": "contractors",
        "ref_id": "audit:1"
      },
      {
        "id": "src-lahav433",
        "type": "source",
        "label": "Lahav 433 Minutes Probe & Knesset Caucus Testimony",
        "short_label": "Lahav 433 / Knesset",
        "epistemic": "disputed",
        "summary": "Police indictment recommendation over PMO 06:40 timestamp edits and Sheetrit's uncorroborated 05:20 testimony.",
        "sources": [
          "Times of Israel",
          "Knesset Caucus"
        ],
        "povs": [
          "anomalies_accountability"
        ],
        "ref_tab": "warnings",
        "ref_id": "w-12-gil-braverman"
      },
      {
        "id": "school-official-conceptzia",
        "type": "pov",
        "label": "School 1: Cognitive & Doctrinal Failure (HaKonceptzya)",
        "short_label": "POV: Conceptzia",
        "epistemic": "official",
        "summary": "Holds that deterrence hubris, Erez reopening, and Hamas tunnel-phone OPSEC drove catastrophic misjudgment without intentional negligence.",
        "sources": [
          "IDF & Shin Bet 2025 Probes",
          "INSS",
          "CSIS"
        ],
        "povs": [
          "conceptzia"
        ],
        "ref_tab": "contractors",
        "ref_id": "school-official-conceptzia"
      },
      {
        "id": "school-critical-vacuum",
        "type": "pov",
        "label": "School 2: Structural Neglect & Techno-Fix Hubris",
        "short_label": "POV: Tech Neglect",
        "epistemic": "investigative",
        "summary": "Connects Gideon/Tnufa cuts, NDAA 3.6:1 skew, rear-base tagging, downed aerostat, and dismissed Unit 414 alerts into a structural defense vacuum.",
        "sources": [
          "Brik",
          "Eiland",
          "ICCT",
          "CRS RL33222"
        ],
        "povs": [
          "tech_neglect"
        ],
        "ref_tab": "contractors",
        "ref_id": "school-critical-vacuum"
      },
      {
        "id": "school-public-skepticism",
        "type": "pov",
        "label": "School 3: Converging Anomalies & State Commission Demand",
        "short_label": "POV: Anomalies",
        "epistemic": "disputed",
        "summary": "Highlights AN1–AN8, 06:40 protocol probe, and blocked State Commission while maintaining strict boundary against unproven stand-down claims.",
        "sources": [
          "October Council",
          "IDI",
          "HCJ Jun 2026"
        ],
        "povs": [
          "anomalies_accountability"
        ],
        "ref_tab": "contractors",
        "ref_id": "school-public-skepticism"
      },
      {
        "id": "ev-qatargate",
        "type": "anomaly",
        "label": "'Qatargate' PMO Probe (Lahav 433 / 2025–2026)",
        "short_label": "Qatargate",
        "epistemic": "official",
        "summary": "Mar 31, 2025 arrests of PMO advisers Urich & Feldstein, Footlik/Birger conduit, and Jan 2026 transfer to State Attorney; denied by PMO.",
        "sources": [
          "Lahav 433",
          "Haaretz",
          "CABLE-16"
        ],
        "povs": [
          "anomalies_accountability"
        ],
        "ref_tab": "vault",
        "ref_id": "CABLE-16"
      },
      {
        "id": "ev-bibileaks",
        "type": "anomaly",
        "label": "'BibiLeaks' / Bild Classified Leak (2024–2025)",
        "short_label": "BibiLeaks",
        "epistemic": "official",
        "summary": "Nov 21, 2024 security indictments of Eli Feldstein & Aman reservist Ari Rosenfeld over leaking classified Aman file to Bild bypassing IDF Censor.",
        "sources": [
          "Tel Aviv District Court",
          "CABLE-17"
        ],
        "povs": [
          "anomalies_accountability"
        ],
        "ref_tab": "vault",
        "ref_id": "CABLE-17"
      },
      {
        "id": "ev-ronen-bar-hcj",
        "type": "source",
        "label": "Ronen Bar Sworn Affidavit & HCJ Ruling (May 2025)",
        "short_label": "Bar HCJ Ruling",
        "epistemic": "official",
        "summary": "May 21, 2025 HCJ majority declared Shin Bet chief's dismissal unlawful and tainted by conflict of interest; Bar resigned June 15, 2025.",
        "sources": [
          "High Court of Justice",
          "CABLE-18"
        ],
        "povs": [
          "conceptzia",
          "anomalies_accountability"
        ],
        "ref_tab": "vault",
        "ref_id": "CABLE-18"
      },
      {
        "id": "ev-turgeman-zamir",
        "type": "source",
        "label": "Sami Turgeman Panel (5 Red) & Zamir Dismissals",
        "short_label": "Turgeman Panel",
        "epistemic": "official",
        "summary": "Audited 25 IDF probes (10 Green / 10 Orange / 5 Red), prompting Nov 2025 reserve dismissals & censures by Eyal Zamir amid Katz clash.",
        "sources": [
          "Turgeman Panel (Nov 2025)",
          "CABLE-19"
        ],
        "povs": [
          "conceptzia",
          "tech_neglect",
          "anomalies_accountability"
        ],
        "ref_tab": "vault",
        "ref_id": "CABLE-19"
      },
      {
        "id": "ev-idf-censor",
        "type": "anomaly",
        "label": "IDF Military Censor Surge (7,900 Cuts in 2024)",
        "short_label": "Censor 7,900",
        "epistemic": "official",
        "summary": "FOIA (+972) recorded 3,316 (2023) -> 7,900 (2024) -> 5,727 (2025) censor cuts alongside major Hebrew press exposés.",
        "sources": [
          "+972 FOIA",
          "Movement for FOI",
          "CABLE-20"
        ],
        "povs": [
          "anomalies_accountability"
        ],
        "ref_tab": "vault",
        "ref_id": "CABLE-20"
      },
      {
        "id": "ev-obr4-imec",
        "type": "contractor",
        "label": "OBR4 Gas Licenses, IMEC & Gaza Marine",
        "short_label": "OBR4 / IMEC",
        "epistemic": "official",
        "summary": "Oct 29, 2023 12 offshore licenses (Zone G 62% UNCLOS overlap & Eni exit), strictly separated from the debunked 1963 canal myth.",
        "sources": [
          "Israel Energy Ministry",
          "Adalah/Al-Haq",
          "Reuters"
        ],
        "povs": [
          "tech_neglect",
          "anomalies_accountability"
        ],
        "ref_tab": "energy",
        "ref_id": "en-obr4"
      },
      {
        "id": "ev-tase-surge",
        "type": "contractor",
        "label": "US Primes ($218B) & Local TASE Defense Surge",
        "short_label": "TASE / Primes",
        "epistemic": "official",
        "summary": "Record backlogs at RTX ($218B), NextVision ($288M), Aryt (>NIS 1.3B), and MAFAT C-UAS trials paired with zero SEC/DOJ insider-trading charges.",
        "sources": [
          "TASE",
          "FY2024 10-K",
          "MAFAT"
        ],
        "povs": [
          "tech_neglect",
          "anomalies_accountability"
        ],
        "ref_tab": "corporate",
        "ref_id": "loc-nxsn"
      }
    ],
    "links": [
      {
        "source": "w-01-jericho",
        "target": "tech-13",
        "relation": "Documented by",
        "povs": [
          "conceptzia",
          "tech_neglect",
          "anomalies_accountability"
        ]
      },
      {
        "source": "w-01-jericho",
        "target": "w-04-analyst-v",
        "relation": "Corroborated by",
        "povs": [
          "conceptzia",
          "tech_neglect",
          "anomalies_accountability"
        ]
      },
      {
        "source": "w-04-analyst-v",
        "target": "school-official-conceptzia",
        "relation": "Contested / tension in",
        "povs": [
          "conceptzia",
          "anomalies_accountability"
        ]
      },
      {
        "source": "w-07-sept19",
        "target": "tech-13",
        "relation": "Documented by",
        "povs": [
          "conceptzia",
          "tech_neglect",
          "anomalies_accountability"
        ]
      },
      {
        "source": "w-07-sept19",
        "target": "school-official-conceptzia",
        "relation": "Contested / tension in",
        "povs": [
          "conceptzia",
          "anomalies_accountability"
        ]
      },
      {
        "source": "w-07-sept19",
        "target": "AN1",
        "relation": "Converged with",
        "povs": [
          "anomalies_accountability"
        ]
      },
      {
        "source": "w-02-foia-letters",
        "target": "school-critical-vacuum",
        "relation": "Cited by",
        "povs": [
          "tech_neglect",
          "anomalies_accountability"
        ]
      },
      {
        "source": "w-03-gallant",
        "target": "AN2",
        "relation": "Converged with",
        "povs": [
          "conceptzia",
          "anomalies_accountability"
        ]
      },
      {
        "source": "w-03-gallant",
        "target": "school-public-skepticism",
        "relation": "Cited by",
        "povs": [
          "anomalies_accountability"
        ]
      },
      {
        "source": "w-05-bar-halevi",
        "target": "AN6",
        "relation": "Converged with",
        "povs": [
          "conceptzia",
          "anomalies_accountability"
        ]
      },
      {
        "source": "w-06-unit414",
        "target": "nahal-oz",
        "relation": "Documented by",
        "povs": [
          "tech_neglect",
          "anomalies_accountability"
        ]
      },
      {
        "source": "w-06-unit414",
        "target": "school-critical-vacuum",
        "relation": "Cited by",
        "povs": [
          "tech_neglect"
        ]
      },
      {
        "source": "w-08-cia",
        "target": "AN6",
        "relation": "Converged with",
        "povs": [
          "conceptzia"
        ]
      },
      {
        "source": "w-09-egypt",
        "target": "src-investigative-press",
        "relation": "Documented by",
        "povs": [
          "anomalies_accountability"
        ]
      },
      {
        "source": "w-09-egypt",
        "target": "school-public-skepticism",
        "relation": "Cited by",
        "povs": [
          "anomalies_accountability"
        ]
      },
      {
        "source": "w-10-night-sim",
        "target": "AN6",
        "relation": "Corroborated by",
        "povs": [
          "conceptzia",
          "tech_neglect",
          "anomalies_accountability"
        ]
      },
      {
        "source": "w-10-night-sim",
        "target": "AN4",
        "relation": "Left unguarded",
        "povs": [
          "anomalies_accountability"
        ]
      },
      {
        "source": "w-11-predawn-iaf",
        "target": "AN6",
        "relation": "Corroborated by",
        "povs": [
          "conceptzia",
          "tech_neglect",
          "anomalies_accountability"
        ]
      },
      {
        "source": "w-11-predawn-iaf",
        "target": "reim-hq",
        "relation": "Left unguarded",
        "povs": [
          "tech_neglect",
          "anomalies_accountability"
        ]
      },
      {
        "source": "w-12-gil-braverman",
        "target": "AN8",
        "relation": "Converged with",
        "povs": [
          "anomalies_accountability"
        ]
      },
      {
        "source": "w-12-gil-braverman",
        "target": "src-lahav433",
        "relation": "Documented by",
        "povs": [
          "anomalies_accountability"
        ]
      },
      {
        "source": "doc-gideon-tnufa",
        "target": "AN2",
        "relation": "Driven by",
        "povs": [
          "tech_neglect",
          "conceptzia"
        ]
      },
      {
        "source": "doc-gideon-tnufa",
        "target": "school-critical-vacuum",
        "relation": "Cited by",
        "povs": [
          "tech_neglect"
        ]
      },
      {
        "source": "ndaa-gap",
        "target": "tech-21",
        "relation": "Skewed funding away from",
        "povs": [
          "tech_neglect"
        ]
      },
      {
        "source": "ndaa-gap",
        "target": "tech-07",
        "relation": "Skewed funding away from",
        "povs": [
          "tech_neglect"
        ]
      },
      {
        "source": "ndaa-gap",
        "target": "src-crs-ndaa",
        "relation": "Documented by",
        "povs": [
          "tech_neglect"
        ]
      },
      {
        "source": "ndaa-gap",
        "target": "school-critical-vacuum",
        "relation": "Cited by",
        "povs": [
          "tech_neglect"
        ]
      },
      {
        "source": "fc-01",
        "target": "tech-07",
        "relation": "Documented by",
        "povs": [
          "tech_neglect"
        ]
      },
      {
        "source": "fc-02",
        "target": "tech-07",
        "relation": "Documented by",
        "povs": [
          "tech_neglect"
        ]
      },
      {
        "source": "fc-08",
        "target": "tech-08",
        "relation": "Documented by",
        "povs": [
          "tech_neglect"
        ]
      },
      {
        "source": "fc-08",
        "target": "tech-16",
        "relation": "Documented by",
        "povs": [
          "tech_neglect"
        ]
      },
      {
        "source": "fc-09",
        "target": "tech-21",
        "relation": "Documented by",
        "povs": [
          "tech_neglect"
        ]
      },
      {
        "source": "fc-10",
        "target": "tech-08",
        "relation": "Documented by",
        "povs": [
          "tech_neglect"
        ]
      },
      {
        "source": "fc-20",
        "target": "src-investigative-press",
        "relation": "Documented by",
        "povs": [
          "tech_neglect",
          "anomalies_accountability"
        ]
      },
      {
        "source": "fc-20",
        "target": "kerem-shalom",
        "relation": "Regional context (no Oct 7 link)",
        "povs": [
          "anomalies_accountability"
        ]
      },
      {
        "source": "tech-07",
        "target": "school-official-conceptzia",
        "relation": "Cited by",
        "povs": [
          "conceptzia"
        ]
      },
      {
        "source": "tech-08",
        "target": "kfar-aza",
        "relation": "Collapsed at",
        "povs": [
          "tech_neglect",
          "conceptzia"
        ]
      },
      {
        "source": "tech-08",
        "target": "nir-oz",
        "relation": "Collapsed at",
        "povs": [
          "tech_neglect",
          "conceptzia"
        ]
      },
      {
        "source": "tech-21",
        "target": "nahal-oz",
        "relation": "Blinded / disabled",
        "povs": [
          "tech_neglect"
        ]
      },
      {
        "source": "tech-06",
        "target": "AN7",
        "relation": "Corroborated by",
        "povs": [
          "tech_neglect"
        ]
      },
      {
        "source": "tech-06",
        "target": "nahal-oz",
        "relation": "Blinded / disabled",
        "povs": [
          "tech_neglect"
        ]
      },
      {
        "source": "tech-16",
        "target": "nahal-oz",
        "relation": "Blinded / disabled",
        "povs": [
          "tech_neglect"
        ]
      },
      {
        "source": "tech-16",
        "target": "reim-hq",
        "relation": "Blinded / disabled",
        "povs": [
          "tech_neglect"
        ]
      },
      {
        "source": "tech-16",
        "target": "sderot",
        "relation": "Blinded / disabled",
        "povs": [
          "tech_neglect"
        ]
      },
      {
        "source": "tech-13",
        "target": "school-official-conceptzia",
        "relation": "Cited by",
        "povs": [
          "conceptzia"
        ]
      },
      {
        "source": "AN1",
        "target": "nir-oz",
        "relation": "Depleted defense at",
        "povs": [
          "conceptzia",
          "tech_neglect",
          "anomalies_accountability"
        ]
      },
      {
        "source": "AN1",
        "target": "kerem-shalom",
        "relation": "Depleted defense at",
        "povs": [
          "conceptzia",
          "tech_neglect",
          "anomalies_accountability"
        ]
      },
      {
        "source": "AN1",
        "target": "school-public-skepticism",
        "relation": "Cited by",
        "povs": [
          "anomalies_accountability"
        ]
      },
      {
        "source": "AN2",
        "target": "nahal-oz",
        "relation": "Depleted defense at",
        "povs": [
          "conceptzia",
          "tech_neglect",
          "anomalies_accountability"
        ]
      },
      {
        "source": "AN2",
        "target": "nir-oz",
        "relation": "Depleted defense at",
        "povs": [
          "conceptzia",
          "tech_neglect",
          "anomalies_accountability"
        ]
      },
      {
        "source": "AN2",
        "target": "school-official-conceptzia",
        "relation": "Cited by",
        "povs": [
          "conceptzia"
        ]
      },
      {
        "source": "AN3",
        "target": "sderot",
        "relation": "Left unguarded",
        "povs": [
          "tech_neglect",
          "anomalies_accountability"
        ]
      },
      {
        "source": "AN3",
        "target": "nahal-oz",
        "relation": "Left unguarded",
        "povs": [
          "tech_neglect",
          "anomalies_accountability"
        ]
      },
      {
        "source": "AN4",
        "target": "reim-hq",
        "relation": "Left unguarded",
        "povs": [
          "conceptzia",
          "anomalies_accountability"
        ]
      },
      {
        "source": "AN5",
        "target": "src-lahav433",
        "relation": "Documented by",
        "povs": [
          "anomalies_accountability"
        ]
      },
      {
        "source": "AN5",
        "target": "school-public-skepticism",
        "relation": "Contested / tension in",
        "povs": [
          "anomalies_accountability"
        ]
      },
      {
        "source": "AN6",
        "target": "reim-hq",
        "relation": "Left unguarded",
        "povs": [
          "conceptzia",
          "tech_neglect",
          "anomalies_accountability"
        ]
      },
      {
        "source": "AN6",
        "target": "school-official-conceptzia",
        "relation": "Cited by",
        "povs": [
          "conceptzia"
        ]
      },
      {
        "source": "AN6",
        "target": "school-public-skepticism",
        "relation": "Cited by",
        "povs": [
          "anomalies_accountability"
        ]
      },
      {
        "source": "AN7",
        "target": "zikim",
        "relation": "Blinded / disabled",
        "povs": [
          "tech_neglect",
          "conceptzia"
        ]
      },
      {
        "source": "AN7",
        "target": "nahal-oz",
        "relation": "Left unguarded",
        "povs": [
          "tech_neglect"
        ]
      },
      {
        "source": "AN7",
        "target": "reim-hq",
        "relation": "Left unguarded",
        "povs": [
          "tech_neglect"
        ]
      },
      {
        "source": "AN8",
        "target": "src-un-hcj",
        "relation": "Documented by",
        "povs": [
          "anomalies_accountability"
        ]
      },
      {
        "source": "AN8",
        "target": "school-public-skepticism",
        "relation": "Cited by",
        "povs": [
          "anomalies_accountability"
        ]
      },
      {
        "source": "zikim",
        "target": "src-idf-probes",
        "relation": "Documented by",
        "povs": [
          "conceptzia",
          "tech_neglect",
          "anomalies_accountability"
        ]
      },
      {
        "source": "sderot",
        "target": "src-idf-probes",
        "relation": "Documented by",
        "povs": [
          "conceptzia",
          "tech_neglect",
          "anomalies_accountability"
        ]
      },
      {
        "source": "nahal-oz",
        "target": "src-idf-probes",
        "relation": "Documented by",
        "povs": [
          "conceptzia",
          "tech_neglect",
          "anomalies_accountability"
        ]
      },
      {
        "source": "beeri",
        "target": "src-idf-probes",
        "relation": "Documented by",
        "povs": [
          "conceptzia",
          "tech_neglect",
          "anomalies_accountability"
        ]
      },
      {
        "source": "beeri",
        "target": "src-un-hcj",
        "relation": "Documented by",
        "povs": [
          "anomalies_accountability"
        ]
      },
      {
        "source": "reim-hq",
        "target": "src-idf-probes",
        "relation": "Documented by",
        "povs": [
          "conceptzia",
          "tech_neglect",
          "anomalies_accountability"
        ]
      },
      {
        "source": "nir-oz",
        "target": "src-idf-probes",
        "relation": "Documented by",
        "povs": [
          "conceptzia",
          "tech_neglect",
          "anomalies_accountability"
        ]
      },
      {
        "source": "src-shinbet-probe",
        "target": "school-official-conceptzia",
        "relation": "Cited by",
        "povs": [
          "conceptzia"
        ]
      },
      {
        "source": "src-idf-probes",
        "target": "school-official-conceptzia",
        "relation": "Cited by",
        "povs": [
          "conceptzia"
        ]
      },
      {
        "source": "src-idf-probes",
        "target": "school-critical-vacuum",
        "relation": "Cited by",
        "povs": [
          "tech_neglect"
        ]
      },
      {
        "source": "src-un-hcj",
        "target": "school-public-skepticism",
        "relation": "Cited by",
        "povs": [
          "anomalies_accountability"
        ]
      },
      {
        "source": "ev-qatargate",
        "target": "src-lahav433",
        "relation": "Investigated by",
        "povs": [
          "anomalies_accountability"
        ]
      },
      {
        "source": "ev-qatargate",
        "target": "ev-ronen-bar-hcj",
        "relation": "Intersected with firing",
        "povs": [
          "anomalies_accountability"
        ]
      },
      {
        "source": "ev-qatargate",
        "target": "AN8",
        "relation": "Deepens deadlock over",
        "povs": [
          "anomalies_accountability"
        ]
      },
      {
        "source": "ev-bibileaks",
        "target": "ev-idf-censor",
        "relation": "Bypassed authority of",
        "povs": [
          "anomalies_accountability"
        ]
      },
      {
        "source": "ev-bibileaks",
        "target": "src-lahav433",
        "relation": "Security indictments",
        "povs": [
          "anomalies_accountability"
        ]
      },
      {
        "source": "ev-ronen-bar-hcj",
        "target": "src-shinbet-probe",
        "relation": "Built on probe",
        "povs": [
          "conceptzia",
          "anomalies_accountability"
        ]
      },
      {
        "source": "ev-ronen-bar-hcj",
        "target": "src-un-hcj",
        "relation": "Supreme Court ruling",
        "povs": [
          "anomalies_accountability"
        ]
      },
      {
        "source": "ev-ronen-bar-hcj",
        "target": "school-public-skepticism",
        "relation": "Drives accountability calls",
        "povs": [
          "anomalies_accountability"
        ]
      },
      {
        "source": "ev-turgeman-zamir",
        "target": "src-idf-probes",
        "relation": "Audited 25 probes",
        "povs": [
          "conceptzia",
          "tech_neglect",
          "anomalies_accountability"
        ]
      },
      {
        "source": "ev-turgeman-zamir",
        "target": "AN7",
        "relation": "Graded Oct 6–7 Red",
        "povs": [
          "conceptzia",
          "anomalies_accountability"
        ]
      },
      {
        "source": "ev-turgeman-zamir",
        "target": "zikim",
        "relation": "Graded Navy probe Red",
        "povs": [
          "tech_neglect",
          "anomalies_accountability"
        ]
      },
      {
        "source": "ev-turgeman-zamir",
        "target": "school-official-conceptzia",
        "relation": "Exposed review gaps",
        "povs": [
          "conceptzia",
          "anomalies_accountability"
        ]
      },
      {
        "source": "ev-idf-censor",
        "target": "src-investigative-press",
        "relation": "Restricted reporting by",
        "povs": [
          "anomalies_accountability"
        ]
      },
      {
        "source": "ev-idf-censor",
        "target": "AN8",
        "relation": "Reinforced secrecy over",
        "povs": [
          "anomalies_accountability"
        ]
      },
      {
        "source": "ev-obr4-imec",
        "target": "src-un-hcj",
        "relation": "62% UNCLOS challenge",
        "povs": [
          "anomalies_accountability"
        ]
      },
      {
        "source": "ev-obr4-imec",
        "target": "fc-20",
        "relation": "Parallel regional track",
        "povs": [
          "tech_neglect",
          "anomalies_accountability"
        ]
      },
      {
        "source": "ev-tase-surge",
        "target": "ndaa-gap",
        "relation": "Late pivot from gap",
        "povs": [
          "tech_neglect"
        ]
      },
      {
        "source": "ev-tase-surge",
        "target": "fc-01",
        "relation": "Expanded defense backlog",
        "povs": [
          "tech_neglect",
          "anomalies_accountability"
        ]
      }
    ]
  },
  "classified_cables": [
    {
      "id": "CABLE-01",
      "code": "CABLE-01",
      "date": "2022-04 / 2022-05",
      "category": "intel",
      "classification_label": "TOP SECRET / UNIT 8200",
      "leak_source": "NYT (Nov 2023) & IDF Feb 2025 Probe",
      "title": "Jericho Wall (~40-Page Hamas Assault Blueprint)",
      "summary": "An approximately 40-page Hamas operational plan acquired by Unit 8200 outlining a mass rocket barrage, drone attacks blinding border cameras and Roeh-Yoreh turrets, motorized paragliders, and raids on bases and kibbutzim.",
      "disclosed_excerpts": [
        "Specified opening rocket saturation followed by low-cost drones knocking out border optical towers and remote guns.",
        "Mapped breaching routes into Gaza Division bases (incl. Re'im HQ) and envelope communities over a year before Oct 7."
      ],
      "redacted_gaps": [
        "Original Arabic source document and collection method inside Gaza remain classified.",
        "Internal Aman distribution list and full written command sign-off rejecting the plan remain withheld."
      ],
      "why_secret": "Protected under IDF Military Censor and Unit 8200 source-and-method secrecy rules.",
      "epistemic": "official",
      "linked_scene_id": "s07",
      "linked_graph_id": "w-01-jericho",
      "sources": [
        "IDF Feb 2025 Probe",
        "New York Times"
      ],
      "counter_position": "Aman and Southern Command officers (2022–2023) classified the blueprint as aspirational and beyond Hamas operational capacity, relying on the Iron Wall and deterrence."
    },
    {
      "id": "CABLE-02",
      "code": "CABLE-02",
      "date": "2023-03 to 2023-07",
      "category": "intel",
      "classification_label": "SECRET / AMAN FOIA PARTIAL",
      "leak_source": "IDF FOIA Response to Hatzlacha (May 2024)",
      "title": "Four Aman Strategic Warning Letters to Prime Minister Netanyahu",
      "summary": "Four formal written warnings sent by IDF Military Intelligence (Aman) between March 19 and July 16, 2023 alerting the Prime Minister that internal rift was eroding Israeli deterrence across adversaries.",
      "disclosed_excerpts": [
        "IDF FOIA confirmation (May 2024) verified the exact existence and dates of four written Aman warning letters.",
        "Letters warned adversaries perceived Israeli strategic weakness as an opportunity to strike."
      ],
      "redacted_gaps": [
        "Verbatim classified text of all four letters remains fully redacted.",
        "Exact annex wording weighting Gaza versus Hezbollah/Iran remains contested between PMO and intelligence officials."
      ],
      "why_secret": "Withheld under Israeli Freedom of Information Law (5758-1998, Sec. 14) national-security exemption.",
      "epistemic": "disputed",
      "linked_scene_id": "s07",
      "linked_graph_id": "w-02-foia-letters",
      "sources": [
        "IDF FOIA (May 2024)",
        "Times of Israel"
      ],
      "counter_position": "The Prime Minister's Office maintained that the four Research Division letters warned of broader regional deterrence erosion rather than an imminent Gaza tactical invasion."
    },
    {
      "id": "CABLE-03",
      "code": "CABLE-03",
      "date": "2023-07-06",
      "category": "intel",
      "classification_label": "SECRET / UNIT 8200 INTERNAL",
      "leak_source": "NYT & Channel 12 Investigative Leaks",
      "title": "Unit 8200 Veteran Analyst 'V' Escalation Email",
      "summary": "Internal escalation memo by veteran Unit 8200 non-commissioned officer 'V' warning that live Hamas brigade exercises matched the Jericho Wall blueprint step for step.",
      "disclosed_excerpts": [
        "Disclosed quote: 'I utterly refute that the scenario is imaginary... It is a plan designed to start a war.'",
        "Documented multi-axis Hamas rehearsals targeting kibbutzim and an IDF command hub."
      ],
      "redacted_gaps": [
        "Full raw SIGINT intercepts attached to Analyst 'V's email remain classified.",
        "Full reply thread of Gaza Division intelligence officers who labeled the warning 'imaginary' has not been released verbatim."
      ],
      "why_secret": "Classified to protect Unit 8200 tactical collection assets and internal personnel identities.",
      "epistemic": "investigative",
      "linked_scene_id": "s07",
      "linked_graph_id": "w-04-analyst-v",
      "sources": [
        "New York Times",
        "Channel 12",
        "Times of Israel"
      ],
      "counter_position": "Gaza Division intelligence officers judged Hamas drills to be routine propaganda exercises that did not cross formal escalation thresholds prior to Oct 7."
    },
    {
      "id": "CABLE-04",
      "code": "CABLE-04",
      "date": "2023-09-19",
      "category": "intel",
      "classification_label": "TOP SECRET / UNIT 8200",
      "leak_source": "KAN Public Broadcaster (June 2024)",
      "title": "Unit 8200 Memo: 'Detailed Raid Training' & 200–250 Hostages Estimate",
      "summary": "Intelligence memo circulated 18 days prior to October 7 summarizing elite Nukhba raid drills against military posts and kibbutzim and predicting a Hamas target of 200–250 hostages (251 were actually taken).",
      "disclosed_excerpts": [
        "Titled 'Detailed Raid Training from End to End,' detailing rehearsed capture of soldiers and civilians.",
        "Explicitly projected Hamas's abduction goal at 200 to 250 hostages 18 days before 251 were taken."
      ],
      "redacted_gaps": [
        "Raw technical collection sources documenting the Nukhba exercises remain redacted.",
        "Full escalation log explaining why the memo triggered zero change in Simchat Torah leave posture remains internal."
      ],
      "why_secret": "Restricted under Unit 8200 operational classification and pending independent inquiry subpoena authority.",
      "epistemic": "investigative",
      "linked_scene_id": "s07",
      "linked_graph_id": "w-07-sept19",
      "sources": [
        "KAN (Jun 2024)",
        "Times of Israel"
      ],
      "counter_position": "Senior intelligence chiefs assessed the Israeli SIM activations as a possible routine drill or defensive alert, declining to raise theater-wide readiness."
    },
    {
      "id": "CABLE-05",
      "code": "CABLE-05",
      "date": "2023-08-02",
      "category": "us_contracts",
      "classification_label": "OBSCURED FEDERAL MILCON",
      "leak_source": "The Intercept (Oct 27, 2023) & HigherGov/USACE",
      "title": "Pentagon Contract W912GB-23-C-0005 — Site 512 ($35,889,240, Bryan Ashush JV)",
      "summary": "Firm-fixed-price USACE contract awarded 66 days before Oct 7 to Bryan Ashush JV (Bryan Construction + Y.D. Ashush) to build a Life Support Facility expanding secretive U.S. Site 512 AN/TPY-2 radar base on Mount Har Qeren (~20 miles from Gaza), obscured in public budget filings as a 'classified worldwide project.' Also sits alongside Sec. 1279 NDAA border-tech sharing (Elbit x U.S. CBP).",
      "disclosed_excerpts": [
        "Contract W912GB-23-C-0005 ($35,889,240, Aug 2, 2023, USACE Europe/Middle East) expands personnel lodging toward ~1,000 U.S. troops at Site 512 (est. 2008, first expanded Sept 2017).",
        "Strict technical boundary: MILCON contracts run on 1–3 year congressional cycles and months of construction (unbuilt on Oct 7), while AN/TPY-2 faces east toward Iran (>1,000-mile ballistic missiles) and gave zero Gaza alert."
      ],
      "redacted_gaps": [
        "Exact troop billeting schedules, classified site blueprints, and operational rules of engagement at Site 512 remain classified.",
        "Classified annexes of U.S.–Israel missile-defense integration under CENTCOM (post-Sept 1, 2021) are not public."
      ],
      "why_secret": "Obscured via Pentagon MILCON 'classified worldwide project' budget masking and U.S.–Israel host-nation sensitivity.",
      "epistemic": "investigative",
      "linked_scene_id": "s08",
      "linked_graph_id": "fc-20",
      "sources": [
        "The Intercept (Oct 27, 2023)",
        "USACE / HigherGov",
        "CRS RL33222"
      ],
      "counter_position": "The IDF rejected any intentional stand-down claim, stating the dawn patrol hold was a temporary tactical precaution against ATGM ambushes and mortar fire."
    },
    {
      "id": "CABLE-06",
      "code": "CABLE-06",
      "date": "2023-09-28 / 2023-10-06",
      "category": "intel",
      "classification_label": "SECRET / FOREIGN INTEL",
      "leak_source": "CNN, CBS, AP & The Guardian (2013 Snowden MoU)",
      "title": "CIA Pre-Attack Cables, Disputed Egyptian Alert & 2009 NSA–8200 Context",
      "summary": "U.S. intelligence issued strategic assessments on Sept 28, Oct 5, and Oct 6 noting unusual Hamas activity without a tactical H-hour; separately, Rep. Michael McCaul confirmed an Egyptian warning (Abbas Kamel) denied by Netanyahu and Hanegbi, against post-9/11 U.S. reliance on Israel under the March 2009 NSA–Unit 8200 SIGINT MoU.",
      "disclosed_excerpts": [
        "Three U.S. strategic cables (Sept 28, Oct 5, Oct 6) flagged heightened Hamas readiness without predicting a mass ground invasion.",
        "WSJ and WaPo documented that CIA/NSA had largely halted independent HUMINT/tactical collection inside Gaza after 9/11, relying almost entirely on Israeli intel."
      ],
      "redacted_gaps": [
        "Full text of the Sept 28, Oct 5, and Oct 6 CIA intelligence briefs remains classified under U.S. NIP.",
        "Diplomatic transcripts of Egyptian–Israeli communications remain unpublished by both Cairo and Jerusalem."
      ],
      "why_secret": "Protected under U.S. National Intelligence Program (NIP) classification and bilateral foreign-liaison secrecy.",
      "epistemic": "disputed",
      "linked_scene_id": "s08",
      "linked_graph_id": "w-08-cia",
      "sources": [
        "CNN",
        "CBS",
        "AP",
        "Wall Street Journal",
        "The Guardian"
      ],
      "counter_position": "Military Intelligence and Shin Bet leadership cited incomplete overnight indicators and fear of 'burning sensitive intelligence sources' to explain why full mobilization was withheld."
    },
    {
      "id": "CABLE-07",
      "code": "CABLE-07",
      "date": "2023-10-06 21:00 – 05:15",
      "category": "night_ops",
      "classification_label": "TOP SECRET / OVERNIGHT OPS",
      "leak_source": "IDF Feb 2025 & Shin Bet Mar 2025 Probes",
      "title": "Overnight 03:03 Shin Bet Wire, 'Tequila' Team & 04:00 'Burning Sources' Restraint",
      "summary": "Following activation of dozens of Israeli SIM cards in Gaza at 21:00, Southern Command (Finkelman) and Chief of Staff Halevi (04:00 consult) restricted visible troop or drone mobilization to avoid 'burning intelligence sources,' while Shin Bet sent a 03:03 cable and its 'Tequila' counter-terror team south without warning border bases or Nova.",
      "disclosed_excerpts": [
        "Feb 2025 IDF probes confirmed Finkelman and senior officers withheld visible fence alerts fearing exposure ('burning sources') of Israeli SIM monitoring.",
        "04:45 orders requested Zik UAVs (unexecuted before 06:29) and two northern Apaches for 08:00; Aman chief Haliva stayed in Eilat after a 03:00 update; Netanyahu and Gallant were not woken."
      ],
      "redacted_gaps": [
        "Full verbatim transcripts of the 00:00, 03:03, and 04:00 secure conference calls remain classified.",
        "Technical mechanics of the Gaza SIM surveillance asset remain redacted by IDF Censor."
      ],
      "why_secret": "Restricted to protect live SIGINT collection methods ('burning sources') and internal General Staff records.",
      "epistemic": "official",
      "linked_scene_id": "s09",
      "linked_graph_id": "w-10-night-sim",
      "sources": [
        "IDF Feb 2025 Probe",
        "Shin Bet Mar 2025 Probe",
        "Jerusalem Post",
        "Israel Hayom"
      ],
      "counter_position": "The Prime Minister's Office denied unlawful alteration of war-cabinet minutes, describing timestamp reviews as routine clerical verification."
    },
    {
      "id": "CABLE-08",
      "code": "CABLE-08",
      "date": "2023-10-07 06:13 – 06:44",
      "category": "night_ops",
      "classification_label": "CRIMINAL PROBE / PMO RECORD",
      "leak_source": "Lahav 433 Police Investigation & Times of Israel",
      "title": "PMO 06:13 Avi Gil Notice & 06:40 -> 06:29 Transcript Alteration Probe",
      "summary": "Shin Bet alerted PM Military Secretary Maj. Gen. Avi Gil at 06:13 (T-16 min), who briefed Netanyahu at 06:40; Israel Police unit Lahav 433 investigated PMO Chief of Staff Tzachi Braverman for allegedly pressuring an officer to alter the recorded call timestamp from 06:40 to 06:29, recommending indictments in late 2026 amid denials.",
      "disclosed_excerpts": [
        "First official notice reached PMO military secretary Avi Gil at 06:13; Netanyahu's 'we are at war' call logged at 06:40–06:44.",
        "Lahav 433 recommended indictments over alleged tampering with classified war-outbreak minutes; Braverman and PMO denied wrongdoing."
      ],
      "redacted_gaps": [
        "Original stenographic war-room logbooks and full Lahav 433 witness interrogation files remain sealed.",
        "Complete phone metadata for senior PMO aides between 06:13 and 07:30 has not been published."
      ],
      "why_secret": "Sealed under active criminal-prosecution privacy rules and PMO classified stenography regulations.",
      "epistemic": "disputed",
      "linked_scene_id": "s13",
      "linked_graph_id": "w-12-gil-braverman",
      "sources": [
        "Lahav 433",
        "Times of Israel",
        "Haaretz"
      ],
      "counter_position": "Pentagon and defense analysts noted that Site 512 hosts a long-range AN/TPY-2 ballistic-missile radar whose physics cannot track low-flying quadcopters or fence breaches."
    },
    {
      "id": "CABLE-09",
      "code": "CABLE-09",
      "date": "2023-10-07 07:18 – 11:22",
      "category": "night_ops",
      "classification_label": "OPERATIONAL COMMS / DISPUTED",
      "leak_source": "Haaretz (Jul 7, 2024), Gallant (Feb 2025) & UN COI",
      "title": "Oct 7 10:32 & 11:22 Gaza Division Fire-Closure & Hannibal Comms",
      "summary": "Investigative reporting documented Gaza Division orders at 10:32 (mortar fire toward border) and 11:22 ('Not a single vehicle can return to Gaza') alongside earlier alerts at Erez, Re'im, and Nahal Oz; former Defense Minister Gallant confirmed tactical Hannibal use 'in various places,' while official probes and UN COI A/HRC/56 diverge on friendly-fire tolls.",
      "disclosed_excerpts": [
        "Haaretz (Jul 7, 2024) cited military comms logging the 11:22 order barring any vehicle from returning to Gaza.",
        "UN COI estimated at least 14 Israeli civilians likely killed by Israeli fire (incl. Efrat Katz helicopter incident acknowledged Apr 2024), whereas the Jul 2024 Be'eri probe cleared tank shells in Bessie Cohen's home (13 of 15 hostages killed).",
        "A Nov 2023 Haaretz report cited a leaked preliminary Israel Police assessment indicating an IDF combat helicopter targeting militants near the Nova perimeter may also have hit festival attendees; Police and IDF subsequently stated the probe did not adopt that conclusion while acknowledging friendly-fire risks amid C2 chaos."
      ],
      "redacted_gaps": [
        "Full Gaza Division radio audio logs and IAF helicopter gun-camera tapes from 07:15–14:00 remain classified.",
        "Complete cross-sector friendly-fire tally has never been published by an external judicial panel."
      ],
      "why_secret": "Withheld under IDF operational-security classification and ongoing legal/political sensitivity over hostage deaths.",
      "epistemic": "disputed",
      "linked_scene_id": "s13",
      "linked_graph_id": "beeri",
      "sources": [
        "Haaretz (Jul 2024)",
        "UN COI A/HRC/56",
        "IDF Jul 2024 Be'eri Probe",
        "Channel 12 (Gallant)"
      ],
      "counter_position": "The IDF and Israel Police stressed helicopter crews fired at armed militants amid severe C4I breakdown and zero ground-to-air picture, with no order to target civilians."
    },
    {
      "id": "CABLE-10",
      "code": "CABLE-10",
      "date": "2023-10 to 2024-03",
      "category": "us_contracts",
      "classification_label": "UNNOTIFIED FMS / BLACK BUDGET",
      "leak_source": "Washington Post (Mar 2024) & ODNI/CRS",
      "title": ">100 Below-Threshold NATO+5 U.S. FMS Sales & NIP/MIP Black Budget",
      "summary": "Under Israel's NATO+5 statutory status (22 U.S.C. § 2776), Congress requires public DSCA notification only above $25M (major defense equipment) or $100M (other items/services), enabling >100 separate U.S. Foreign Military Sales transfers after Oct 7 without public notice, alongside the classified U.S. NIP/MIP intelligence budget ($99.6B FY23 -> $106.3B FY24).",
      "disclosed_excerpts": [
        "Washington Post (Mar 2024) disclosed over 100 individual U.S. arms sales to Israel processed below statutory public-notification ceilings.",
        "ODNI and DoD publish top-line NIP+MIP figures only ($99.6B FY2023; $106.3B FY2024), hiding all bilateral intelligence sub-contracts."
      ],
      "redacted_gaps": [
        "Itemized manifest, unit pricing, and exact delivery dates of the >100 below-threshold FMS cases remain unpublished.",
        "Line-item bilateral intelligence cooperation contracts inside NIP/MIP are statutorily classified."
      ],
      "why_secret": "Shielded by 22 U.S.C. § 2776 NATO+5 notification thresholds and U.S. Title 50 intelligence budget secrecy.",
      "epistemic": "official",
      "linked_scene_id": "s03",
      "linked_graph_id": "ndaa-gap",
      "sources": [
        "Washington Post (Mar 2024)",
        "CRS RL33222",
        "ODNI"
      ],
      "counter_position": "IDF Air Force leadership stated Apache deployment at Ramat David reflected Northern Front (Hezbollah) prioritization under intelligence assessments ruling out a Gaza attack."
    },
    {
      "id": "CABLE-11",
      "code": "CABLE-11",
      "date": "2024-04 / 2025-09-25",
      "category": "legal_secrecy",
      "classification_label": "WHISTLEBLOWER / CORPORATE",
      "leak_source": "+972 Magazine, The Guardian & Microsoft (Sept 2025)",
      "title": "Lavender / Habsora AI Disclosures & Azure Netherlands Unit 8200 Cutoff",
      "summary": "Investigative disclosures detailed IDF AI targeting systems ('Lavender' and 'Habsora') and Unit 8200's storage of mass Palestinian call-intercept archives on Microsoft Azure servers in the Netherlands, prompting Microsoft President Brad Smith to revoke specific Unit 8200 cloud/AI services on September 25, 2025.",
      "disclosed_excerpts": [
        "Microsoft officially confirmed revoking specific Unit 8200 Azure storage and AI services on Sept 25, 2025 following internal review of Netherlands-hosted data.",
        "Disclosures illuminated how commercial hyperscale cloud contracts intersect with classified military intelligence pipelines."
      ],
      "redacted_gaps": [
        "Exact Azure contract values, Project Nimbus (Google/AWS) classified service annexes, and IDF AI model parameters remain undisclosed.",
        "Full audit findings of Microsoft's external legal review were not published verbatim."
      ],
      "why_secret": "Masked by commercial NDA clauses, consolidated vendor revenue reporting, and military intelligence classification.",
      "epistemic": "official",
      "linked_scene_id": "s14",
      "linked_graph_id": "tech-13",
      "sources": [
        "Microsoft Statement (Sept 25, 2025)",
        "The Guardian",
        "+972 Magazine"
      ],
      "counter_position": "Defense procurement officials stated FY2016–2023 funding priorities focused on subterranean tunnels and missile defense after 2014 lessons rather than deliberate C-UAS neglect."
    },
    {
      "id": "CABLE-12",
      "code": "CABLE-12",
      "date": "2026-06-29",
      "category": "legal_secrecy",
      "classification_label": "SUPREME COURT RULING",
      "leak_source": "Israel High Court of Justice (June 29, 2026)",
      "title": "HCJ Freeze of State Comptroller Core Audits & 3-Year Commission Deadlock",
      "summary": "Following Dec 31, 2025 interim injunctions, Israel's High Court of Justice ruled on June 29, 2026 that State Comptroller Matanyahu Englman exceeded statutory authority, barring him from auditing strategic policy, Qatari funding, border doctrine, and intelligence—while no independent State Commission of Inquiry existed through early December 2026.",
      "disclosed_excerpts": [
        "HCJ barred State Comptroller strategic audits pending a statutory State Commission of Inquiry (Va'adat Hakira Mamlachtit).",
        "In early December 2026, Netanyahu conditioned a compromise inquiry on a unity-government offer rejected by Gadi Eisenkot, leaving oversight deadlocked."
      ],
      "redacted_gaps": [
        "Draft State Comptroller audit chapters on Qatari funds, border defense concept, and overnight intelligence handling remain frozen and unpublished.",
        "Full Cabinet minutes from 2018–2023 on Gaza deterrence and Qatari transfers remain sealed."
      ],
      "why_secret": "Frozen by judicial jurisdictional ruling combined with three-year executive political refusal to establish a State Commission.",
      "epistemic": "official",
      "linked_scene_id": "s13",
      "linked_graph_id": "AN8",
      "sources": [
        "Israel High Court (Jun 29, 2026)",
        "Times of Israel",
        "Jerusalem Post"
      ],
      "counter_position": "The government argued a State Commission during active multi-front combat could impair command continuity; on June 29, 2026 the HCJ also froze the State Comptroller audit."
    },
    {
      "id": "CABLE-13",
      "code": "CABLE-13",
      "date": "2023-10-02 / 2023-12",
      "category": "us_contracts",
      "classification_label": "MARKET ANOMALY / ISA AUDIT",
      "leak_source": "Jackson (NYU) & Mitts (Columbia) vs. ISA / TASE",
      "title": "Pre-Oct 7 Short-Selling Study ('Trading on Terror?'), Agorot Correction & ISA Finding",
      "summary": "A December 2023 working paper by Robert Jackson (NYU) and Joshua Mitts (Columbia) flagged an October 2, 2023 spike in short interest on the MSCI Israel ETF (EIS) and Tel Aviv-listed Bank Leumi shares. The authors subsequently corrected a 100x shekel-versus-agorot unit error (reducing the estimated Bank Leumi profit to ~$8.6M), and an Israel Securities Authority (ISA) and Tel Aviv Stock Exchange (TASE) investigation concluded there was no evidence of foreknowledge trading.",
      "disclosed_excerpts": [
        "Paper identified unusual Oct 2, 2023 short volume in MSCI Israel ETF (EIS) and Bank Leumi prior to the Oct 7 attack.",
        "Counter-rebuttal: authors issued a 100x shekel-vs-agorot correction (~$8.6M) and the ISA/TASE regulatory probe found no illicit foreknowledge trading (citing normal institutional hedging by a known Israeli bank)."
      ],
      "redacted_gaps": [
        "Beneficial-owner brokerage account identities behind the Oct 2 EIS and TASE short positions remain confidential under market privacy rules.",
        "Full ISA forensic trade-matching ledger has not been published publicly."
      ],
      "why_secret": "Protected by Israeli and U.S. securities-regulator brokerage confidentiality statutes.",
      "epistemic": "disputed",
      "linked_scene_id": "s08",
      "linked_graph_id": "src-investigative-press",
      "sources": [
        "Jackson & Mitts (Dec 2023)",
        "ISA / TASE",
        "Reuters",
        "Times of Israel"
      ],
      "counter_position": "A 100x shekel-vs-agorot error was corrected (~$8.6M, not ~$860M); the Israel Securities Authority (ISA) and TASE found no foreknowledge, with zero SEC or FINRA charges."
    },
    {
      "id": "CABLE-14",
      "code": "CABLE-14",
      "date": "2018 – 2026-06-29",
      "category": "legal_secrecy",
      "classification_label": "CABINET / MOSSAD POLICY",
      "leak_source": "NYT, Times of Israel & HCJ June 29, 2026",
      "title": "Qatari Cash-for-Calm Channel (~$1.8B) & HCJ Comptroller Audit Freeze",
      "summary": "Israeli policy from 2018–2023 authorized roughly $1.8 billion in Qatari funds transferred into Gaza with Prime Minister's Office approval and coordination through the Mossad (under director Yossi Cohen) as a pillar of 'calm-for-cash' deterrence. That policy sits directly inside the strategic scope barred from State Comptroller Matanyahu Englman's audit by Israel's High Court of Justice on June 29, 2026 pending a statutory State Commission.",
      "disclosed_excerpts": [
        "NYT and Times of Israel documented PMO authorization and Mossad/Yossi Cohen coordination of ~$1.8B in Qatari transfers into Gaza.",
        "On June 29, 2026, the High Court explicitly barred the State Comptroller from auditing Qatari funding policy and grand strategy prior to an independent State Commission."
      ],
      "redacted_gaps": [
        "Full Cabinet protocols (2018–2023) evaluating security warnings against the Qatari cash channel remain classified.",
        "Frozen State Comptroller draft findings on Qatari funding oversight remain unpublished."
      ],
      "why_secret": "Sealed under Israeli Cabinet secrecy rules and halted judicially by the June 29, 2026 HCJ ruling.",
      "epistemic": "official",
      "linked_scene_id": "s13",
      "linked_graph_id": "AN8",
      "sources": [
        "New York Times",
        "Times of Israel",
        "Israel High Court (Jun 29, 2026)"
      ],
      "counter_position": "The Prime Minister's Office stated Qatari transfers were endorsed by security agencies to prevent humanitarian collapse and maintain quiet along the Gaza border."
    },
    {
      "id": "CABLE-15",
      "code": "CABLE-15",
      "date": "2022-09 / 2023-07 / 2024-10",
      "category": "intel",
      "classification_label": "SEIZED INTEL MINUTES",
      "leak_source": "The New York Times (Oct 2024)",
      "title": "Seized 'The Big Project' Minutes: Regional Coordination & 2023 Judicial Crisis",
      "summary": "Captured Hamas leadership minutes published by The New York Times (Oct 2024) document that the assault ('The Big Project') was postponed from September 2022 to October 2023 while seeking first-hour Iranian and Hezbollah participation. In July 2023, Khalil al-Hayya met IRGC Quds Force official Mohammed Said Izadi in Lebanon requesting opening strikes, receiving a reply that allies 'needed time to prepare' (Tehran officially denied foreknowledge), while minutes explicitly cited Israel's 2023 judicial overhaul crisis as a strategic window contradicting Aman's deterrence model.",
      "disclosed_excerpts": [
        "Minutes show Hamas postponed the operation from Sept 2022 to Oct 2023 and sought first-hour strikes via Khalil al-Hayya's July 2023 Lebanon meeting with IRGC commander Mohammed Said Izadi.",
        "Minutes explicitly identified Israel's 2023 internal judicial crisis as an exploitation window—directly contradicting Aman's assumption that Hamas was deterred; Iran's UN mission formally denied any role or advance knowledge."
      ],
      "redacted_gaps": [
        "Full seized Arabic minute books recovered by the IDF in Gaza remain under military classification.",
        "Complete Israeli intelligence post-mortem comparing seized minutes against pre-war Aman memos has not been released in full."
      ],
      "why_secret": "Restricted under IDF captured-document intelligence handling and military censorship.",
      "epistemic": "investigative",
      "linked_scene_id": "s07",
      "linked_graph_id": "w-01-jericho",
      "sources": [
        "New York Times (Oct 2024)",
        "Times of Israel"
      ],
      "counter_position": "Tehran officially denied foreknowledge or operational involvement in Oct 7, and US/Israeli assessments indicated Iranian and Hezbollah leaders were surprised by the timing."
    },
    {
      "id": "CABLE-16",
      "code": "CABLE-16 // LAHAV-433-QATARGATE-2025",
      "date": "2025-03-31 / 2026-01",
      "category": "legal_secrecy",
      "classification_label": "Joint Criminal-Security Probe (Lahav 433 + Shin Bet)",
      "leak_source": "Israel Police filings, Central District Court, Channel 12, Haaretz",
      "title": "'Qatargate': PMO Adviser Arrests, Conduit Trail & State Attorney Transfer",
      "summary": "Joint Lahav 433 and Shin Bet probe into alleged illicit payments channeled via US and Israeli intermediaries to promote Qatari messaging from inside the Prime Minister's inner circle during wartime.",
      "disclosed_excerpts": [
        "Mar 31, 2025: Arrest of PMO advisers Jonatan Urich and Eli Feldstein, while third suspect Srulik Einhorn remained in Serbia.",
        "Investigators traced a payment conduit via US lobbyist Jay Footlik (Third Circle) and Israeli businessman Gil Birger aimed at bolstering Qatar's mediation image.",
        "Mar 31, 2025: PM Benjamin Netanyahu gave open police testimony; in Jan 2026 investigators transferred the file to the State Attorney for indictment review."
      ],
      "redacted_gaps": [
        "Full interrogation transcripts, encrypted communications, and Shin Bet's classified national-security damage assessment remain under partial court gag orders."
      ],
      "why_secret": "Ongoing criminal-security prosecution procedures and protection of Lahav 433 and Shin Bet investigative sources.",
      "counter_position": "Netanyahu and the PMO dismissed the investigation as a 'political witch hunt' to topple the government; Urich and Feldstein's defense maintained their PR work was lawful and harmed no state security interest.",
      "epistemic": "official",
      "linked_scene_id": "s17",
      "linked_graph_id": "ev-qatargate",
      "sources": [
        "Israel Police (Lahav 433)",
        "Haaretz",
        "Channel 12",
        "Times of Israel"
      ]
    },
    {
      "id": "CABLE-17",
      "code": "CABLE-17 // BILD-AMAN-LEAK-2024",
      "date": "2024-09-06 / 2024-11-21 / 2025-12",
      "category": "legal_secrecy",
      "classification_label": "Security Indictments (BibiLeaks / Bild Affair)",
      "leak_source": "Tel Aviv District Court Indictment, Shin Bet, Bild",
      "title": "'BibiLeaks': Classified Aman Document Leaked to Bild Bypassing IDF Censor",
      "summary": "Unauthorized extraction of a raw Military Intelligence document from IDF databases and its publication in German daily Bild in Sept 2024 after the IDF Censor blocked domestic release.",
      "disclosed_excerpts": [
        "Sept 6, 2024: Bild published an article built on a leaked Aman document describing Hamas negotiating posture, bypassing the IDF Military Censor.",
        "Nov 21, 2024: Prosecutors indicted former PMO spokesperson Eli Feldstein and Aman reservist NCO Ari Rosenfeld for transferring classified material with intent to harm state security.",
        "Dec 2025: House-arrest restrictions were lifted while criminal proceedings continued."
      ],
      "redacted_gaps": [
        "The raw intelligence document's full text, collection sensors, and Unit 8200 verification channels remain strictly classified."
      ],
      "why_secret": "Court gag order and military censorship protecting live intelligence sources and collection methods in Gaza.",
      "counter_position": "The PMO denied Netanyahu had prior knowledge of the Bild leak; defense counsel argued the document was shared to inform leadership and the public with zero intent to harm national security.",
      "epistemic": "official",
      "linked_scene_id": "s17",
      "linked_graph_id": "ev-bibileaks",
      "sources": [
        "Tel Aviv District Court",
        "Bild",
        "Haaretz",
        "Ynet"
      ]
    },
    {
      "id": "CABLE-18",
      "code": "CABLE-18 // HCJ-RONEN-BAR-2025",
      "date": "2025-03-04 / 2025-04-21 / 2025-05-21",
      "category": "legal_secrecy",
      "classification_label": "Sworn HCJ Affidavit + Supreme Court Majority Ruling",
      "leak_source": "High Court of Justice (HCJ), Shin Bet Oct 7 Probe, Attorney General Memo",
      "title": "Shin Bet Chief Ronen Bar Sworn Affidavit, Firing Freeze & Unlawful Dismissal Ruling",
      "summary": "Constitutional clash between Shin Bet Chief Ronen Bar and PM Netanyahu following Shin Bet's March 4, 2025 probe, culminating in a May 21, 2025 HCJ majority ruling voiding his dismissal.",
      "disclosed_excerpts": [
        "Mar 4, 2025: Shin Bet Oct 7 inquiry faulted both the agency's operational failure and government Qatari-cash policy (~$1.8B) for enabling Hamas buildup.",
        "Mar 21 HCJ froze Bar's firing; on Apr 21 Bar filed an 8-page public + 31-page classified sworn affidavit alleging demands for personal loyalty and tying his firing to Qatargate, backed by AG Gali Baharav-Miara's conflict-of-interest memo.",
        "May 21, 2025: HCJ majority ruled the dismissal unlawful and tainted by conflict of interest; Bar resigned voluntarily effective June 15, 2025."
      ],
      "redacted_gaps": [
        "Bar's 31-page classified annex detailing closed-door constitutional exchanges and trial-security requests remains sealed by the High Court."
      ],
      "why_secret": "Supreme Court security seal over the 31-page classified annex covering Shin Bet internal deliberations and protection assessments.",
      "counter_position": "Netanyahu filed a sworn counter-affidavit denying any demand for personal loyalty, asserting dismissal was legally justified by loss of professional trust after Shin Bet's Oct 7 failure.",
      "epistemic": "official",
      "linked_scene_id": "s17",
      "linked_graph_id": "ev-ronen-bar-hcj",
      "sources": [
        "High Court of Justice (May 21, 2025)",
        "Shin Bet Probe (Mar 4, 2025)",
        "Attorney General Office",
        "Haaretz"
      ]
    },
    {
      "id": "CABLE-19",
      "code": "CABLE-19 // HALIVA-AUDIO-TURGEMAN-2025",
      "date": "2025-08-15 / 2025-11",
      "category": "night_ops",
      "classification_label": "Leaked Audio + External Review Panel (Turgeman)",
      "leak_source": "Channel 12, Maj. Gen. (res.) Sami Turgeman Panel, IDF General Staff",
      "title": "Aharon Haliva Leaked Audio, Turgeman Panel (5 Red Probes) & Zamir Dismissals",
      "summary": "Leaked private recordings of former Aman chief Aharon Haliva and the Nov 2025 Sami Turgeman external audit of 25 IDF probes exposed five 'Red / inadequate' core inquiries and triggered command dismissals.",
      "disclosed_excerpts": [
        "Aug 15–16, 2025: Channel 12 broadcast leaked private recordings of Aharon Haliva acknowledging multi-year military and political failure leading into Oct 7.",
        "Nov 2025: Sami Turgeman's panel graded 25 IDF probes: 10 Green (adequate), 10 Orange (partial), and 5 Red (inadequate: Gaza strategy, General Staff planning, Night of Oct 6–7, Operations Division, Navy).",
        "CoS Lt. Gen. Eyal Zamir (appointed Mar 5, 2025) issued Nov 2025 reserve dismissals, active censures, and ousters, sparking a public clash with Defense Minister Israel Katz over frozen appointments."
      ],
      "redacted_gaps": [
        "Full operational annexes for the five Red-graded inquiries (including the Night of Oct 6–7, Operations Division, and Navy probes) remain unpublished."
      ],
      "why_secret": "Operational classification over command logs and defense plans pending re-investigation recommended by the Turgeman Panel.",
      "counter_position": "The PMO criticized the Haliva audio leak and stressed Aman's direct responsibility for Oct 7 overnight warnings; Defense Minister Katz defended freezing appointments pending Comptroller review.",
      "epistemic": "official",
      "linked_scene_id": "s16",
      "linked_graph_id": "ev-turgeman-zamir",
      "sources": [
        "Channel 12",
        "Sami Turgeman Panel (Nov 2025)",
        "IDF Spokesperson",
        "Ynet"
      ]
    },
    {
      "id": "CABLE-20",
      "code": "CABLE-20 // FOIA-IDF-CENSOR-2023-2025",
      "date": "2023–2025 FOIA",
      "category": "legal_secrecy",
      "classification_label": "Official FOIA Release (IDF Military Censor)",
      "leak_source": "+972 Magazine, Movement for Freedom of Information, Hebrew Press",
      "title": "IDF Military Censor Surge (7,900 Cuts in 2024) & Hebrew Press Exposé Ledger",
      "summary": "Official FOIA disclosures revealed a historic spike in IDF Military Censor bars and redactions after Oct 7, even as Hebrew investigative outlets drove most public accountability revelations.",
      "disclosed_excerpts": [
        "2023: 3,316 interventions (613 barred, 2,703 redacted) -> 2024: surged to 7,900 (1,635 barred, 6,265 redacted ≈ 21.6/day).",
        "2025: 5,727 interventions (753 barred, 4,974 redacted ≈ 15.7/day) per official FOIA responses to +972 Magazine and the Movement for Freedom of Information.",
        "Parallel Hebrew reporting (Channel 12/Uvda, KAN 11, Haaretz, Yedioth/Ynet, Channel 13 Raviv Drucker, Shomrim, Calcalist, Globes) uncovered key command, contract, and secrecy records."
      ],
      "redacted_gaps": [
        "FOIA tables disclose aggregate counts only and withhold titles, outlets, and subject matter of the 1,635 items fully barred in 2024."
      ],
      "why_secret": "1945 Defense (Emergency) Regulations empower prior review and suppression without publishing an index of barred reporting.",
      "counter_position": "The IDF Military Censor states it applies the 'near-certainty of severe harm to state security' standard strictly to protect operations and sources, not to suppress political criticism.",
      "epistemic": "official",
      "linked_scene_id": "s17",
      "linked_graph_id": "ev-idf-censor",
      "sources": [
        "+972 Magazine (FOIA)",
        "Movement for Freedom of Information",
        "Haaretz",
        "Shomrim / Calcalist / Globes"
      ]
    }
  ],
  "secrecy_architecture": [
    {
      "id": "sec-01",
      "mechanism": "Knesset Joint Defense Budget Closed Subcommittee & FOIA Sec. 14",
      "jurisdiction": "Israel (Parliamentary / Statutory)",
      "what_is_hidden": "MoD/IDF/Shin Bet/Mossad classified line items, barrier maintenance contracts, 65 km subcontractor registries, and unit pricing.",
      "public_boundary": "Approved entirely behind closed doors; Freedom of Information Law (5758-1998, Sec. 14) exempts defense procurement from public release.",
      "sources": [
        "Israeli FOIA 5758-1998",
        "Times of Israel",
        "Globes"
      ],
      "epistemic": "official"
    },
    {
      "id": "sec-02",
      "mechanism": "U.S. Intelligence Black Budget (NIP + MIP)",
      "jurisdiction": "United States (Title 50 / ODNI / DoD)",
      "what_is_hidden": "All bilateral intelligence R&D sub-contracts, raw SIGINT sharing annexes (Mar 2009 NSA–8200 MoU), and Site 512 classified operations.",
      "public_boundary": "ODNI/DoD disclose top-line totals only: FY2023 $99.6B ($71.7B NIP + $27.9B MIP) and FY2024 $106.3B ($76.5B NIP + $29.8B MIP).",
      "sources": [
        "ODNI",
        "DoD Budget Filings",
        "The Guardian"
      ],
      "epistemic": "official"
    },
    {
      "id": "sec-03",
      "mechanism": "U.S. NATO+5 FMS Threshold Exemption (22 U.S.C. § 2776)",
      "jurisdiction": "United States (Arms Export Control Act)",
      "what_is_hidden": "Over 100 individual U.S. Foreign Military Sales transfers to Israel after Oct 7 processed without public DSCA congressional notifications.",
      "public_boundary": "Elevated thresholds ($25M Major Defense Equipment / $100M other items & services; 15-day review) legally bypass public notices.",
      "sources": [
        "22 U.S.C. § 2776",
        "Washington Post (Mar 2024)",
        "CRS RL33222"
      ],
      "epistemic": "official"
    },
    {
      "id": "sec-04",
      "mechanism": "Corporate Consolidated Masking (SEC Form 20-F & TASE)",
      "jurisdiction": "Financial Markets (U.S. / Israel)",
      "what_is_hidden": "Specific Gaza perimeter contract values, classified system names, and MoD unit prices across Elbit ($6,826.5M FY24), IAI ($6.112B), Rafael ($4.8B), Solel Boneh, and Danya Cebus.",
      "public_boundary": "Audited filings legally aggregate classified contracts under 'military groups' or 'undisclosed customer' lines.",
      "sources": [
        "Elbit Form 20-F (Mar 2025)",
        "IAI / Rafael TASE Filings",
        "Senstar 20-F"
      ],
      "epistemic": "official"
    },
    {
      "id": "sec-05",
      "mechanism": "HCJ June 29, 2026 Audit Freeze, IDF Censor & 3-Year Commission Block",
      "jurisdiction": "Israel (Judicial / Executive)",
      "what_is_hidden": "Draft State Comptroller strategic audits (Qatari funds, border doctrine, overnight intel), raw Unit 8200/Shin Bet logs, and Cabinet minutes.",
      "public_boundary": "HCJ barred Comptroller strategic audits pending a statutory State Commission that remained unformed through Dec 2026.",
      "sources": [
        "Israel High Court (Jun 29, 2026)",
        "Times of Israel",
        "IDF Censor"
      ],
      "epistemic": "official"
    },
    {
      "id": "sec-06",
      "mechanism": "IDF Military Censor FOIA Engine (7,900 Cuts) & 2–4 hr Telecom Grid-Battery Collapse",
      "jurisdiction": "IDF Military Censor (1945 Regulations) + Ministry of Communications / Local Carriers",
      "what_is_hidden": "1,635 fully barred items and 6,265 redactions in 2024 alone (plus 5,727 in 2025), compounded on Oct 7 morning by physical blackout when Bezeq/Pelephone, Cellcom, and Partner tower backup batteries depleted within 2–4 hours of grid loss.",
      "public_boundary": "Aggregate censor counts are disclosed via FOIA (+972 & Movement for Freedom of Information), while the telecom outage triggered post-Oct 7 mandates for 12/24/48-hour tower batteries and Starlink backup links.",
      "sources": [
        "+972 / Movement for Freedom of Information (FOIA)",
        "Israel Ministry of Communications",
        "Calcalist / Globes"
      ],
      "epistemic": "official"
    }
  ],
  "stand_down_dossier": {
    "framing_note": "Neutral analytical confrontation: places every verified circumstantial thread cited by proponents of the 'stand-down / intentional-laxity / external-role' hypothesis directly beside documented technical, legal, and timeline counter-constraints, without endorsement or fabrication.",
    "circumstantial_threads": [
      {
        "id": "sd-01",
        "title": "Exposed Blueprint & Exact Hostage Target",
        "detail": "Unit 8200 held Jericho Wall (40p, 2022), Analyst 'V's July 2023 alert, and the Sept 19 memo predicting 200–250 hostages (251 actual).",
        "cable_ref": "CABLE-01",
        "epistemic": "official"
      },
      {
        "id": "sd-02",
        "title": "Four Strategic Aman Letters & Foreign Signals",
        "detail": "Four Aman letters to Netanyahu (FOIA), CIA Sept 28/Oct 5–6 cables, and Rep. McCaul's disputed Egyptian warning preceded Oct 7.",
        "cable_ref": "CABLE-02",
        "epistemic": "disputed"
      },
      {
        "id": "sd-03",
        "title": "Oct 5 Huwara Commando Pullout (MK Zvi Sukkot)",
        "detail": "48 hours prior, two commando companies (~100 troops incl. Egoz) shifted from Gaza to Huwara after MK Sukkot erected a highway sukkah.",
        "cable_ref": "CABLE-04",
        "epistemic": "official"
      },
      {
        "id": "sd-04",
        "title": "50% Leave, Disarmed Standby Squads & Nova Extension",
        "detail": "Border dropped to 767 troops on the 1973 anniversary, Sderot held pistols only, Nahal Oz's armory lock failed, and Nova (>3,500) was extended without informing units.",
        "cable_ref": "CABLE-07",
        "epistemic": "official"
      },
      {
        "id": "sd-05",
        "title": "03:03 'Tequila' Team vs. Zero Frontier Alert",
        "detail": "Shin Bet dispatched an armed counter-terror squad south while Halevi/Finkelman withheld visible fence alerts citing 'burning sources' and set review for 10:00 AM.",
        "cable_ref": "CABLE-07",
        "epistemic": "official"
      },
      {
        "id": "sd-06",
        "title": "Contested 05:20 Dawn No-Patrol Testimony",
        "detail": "Wounded Golani soldier Shalom Sheetrit testified at Knesset (Jul 17, 2025) of a 05:20 order barring fence patrols until 09:00.",
        "cable_ref": "CABLE-07",
        "epistemic": "disputed"
      },
      {
        "id": "sd-07",
        "title": "PMO 06:40 -> 06:29 Transcript Tampering Probe",
        "detail": "Police unit Lahav 433 investigated PMO Chief of Staff Tzachi Braverman over altering the war-outbreak call timestamp and recommended indictments.",
        "cable_ref": "CABLE-08",
        "epistemic": "disputed"
      },
      {
        "id": "sd-08",
        "title": "Pentagon Site 512 Expansion 66 Days Prior",
        "detail": "USACE awarded $35,889,240 (W912GB-23-C-0005, Bryan Ashush JV) on Aug 2, 2023 under 'classified worldwide project' ~20 miles from Gaza.",
        "cable_ref": "CABLE-05",
        "epistemic": "investigative"
      },
      {
        "id": "sd-09",
        "title": "Three-Year State Commission Block & HCJ Audit Freeze",
        "detail": "No independent State Commission formed through Dec 2026, while the High Court froze State Comptroller core audits on June 29, 2026.",
        "cable_ref": "CABLE-12",
        "epistemic": "official"
      }
    ],
    "counter_constraints": [
      {
        "id": "cc-01",
        "title": "Zero Documentary Proof of a Stand-Down Order",
        "detail": "Across every official IDF/Shin Bet probe and major investigative outlet (NYT, WaPo, Haaretz, WSJ, Reuters) through Dec 2026, zero written or audio evidence shows an intentional stand-down or internal complicity.",
        "sources": [
          "IDF 2025 Probes",
          "NYT",
          "Haaretz"
        ]
      },
      {
        "id": "cc-02",
        "title": "Common-Cause Doctrine (Not 9 Independent Coincidences)",
        "detail": "One core assumption (HaKonceptzya + Sept 28 Erez reopening) simultaneously drove West Bank focus, 50% leave, Nova approval, rear-base tags, and low IAF standby, while 04:00 'burning sources' drove night restraint.",
        "sources": [
          "IDF Feb 2025 Probe",
          "Jerusalem Post",
          "INSS"
        ]
      },
      {
        "id": "cc-03",
        "title": "Site 512 MILCON Timeline & Eastward AN/TPY-2 Physics",
        "detail": "Federal $35.89M MILCON barracks require 1–3 years of congressional budgeting and months to build (unbuilt on Oct 7); AN/TPY-2 tracks >1,000-mile ballistic missiles from Iran, not Gaza fences, and U.S./CENTCOM holds zero Gaza Division command.",
        "sources": [
          "The Intercept (Oct 2023)",
          "USACE",
          "CRS RL33222"
        ]
      },
      {
        "id": "cc-04",
        "title": "Post-9/11 U.S. Intelligence Dependence on Israel",
        "detail": "WSJ and WaPo confirmed CIA/NSA largely stopped independent HUMINT/tactical Gaza collection after 9/11 and relied on Israeli assessments; NSA Sullivan called the region the 'quietest in two decades' on Sept 29.",
        "sources": [
          "Wall Street Journal",
          "Washington Post"
        ]
      },
      {
        "id": "cc-05",
        "title": "Sheetrit Testimony Uncorroborated vs. 05:30/05:34 Logs",
        "detail": "Operational logs at Paga, Kissufim, and Nahal Oz document routine dawn stand-to at 05:30–05:34; no official probe or independent newspaper has corroborated a 05:20 order barring fence patrols.",
        "sources": [
          "IDF Feb–May 2025 Probes",
          "Times of Israel"
        ]
      }
    ],
    "unresolved_questions": [
      {
        "id": "uq-01",
        "question": "Why did Shin Bet dispatch the armed 'Tequila' team at 03:03 while 'burning sources' prevented even a silent heightened watch inside forward outposts 300–850m from the fence?",
        "status": "Open — no independent external inquiry"
      },
      {
        "id": "uq-02",
        "question": "How did three multi-domain technical failures coincide on the same morning: Nahal Oz SkyStar grounded for days, Unit 8200 radio monitoring halted a year prior, and a 40-hour Navy–Division comms blackout?",
        "status": "Partially logged in IDF probes; inter-service cause unresolved"
      },
      {
        "id": "uq-03",
        "question": "What explains Golani soldier Shalom Sheetrit's July 2025 Knesset testimony of a 05:20 no-patrol message against official 05:30/05:34 dawn stand-to logs?",
        "status": "Disputed — uninvestigated by independent judicial body"
      },
      {
        "id": "uq-04",
        "question": "Why were Sderot's 22 standby defenders left with pistols only for a full year and Kibbutz Nahal Oz's rifle armory left without a mechanical off-grid override?",
        "status": "Acknowledged as administrative failure; no personal accountability"
      },
      {
        "id": "uq-05",
        "question": "Why was pressure allegedly applied inside the PMO to change the 06:40 war-outbreak call timestamp to 06:29 (Lahav 433 probe), alongside a three-year block on a State Commission?",
        "status": "Active police indictment recommendation / political deadlock (Dec 2026)"
      }
    ]
  },
  "defense_failure_layers": [
    {
      "id": "dfl-01",
      "layer": "1. Subterranean Slurry Wall & Seismic Grid",
      "pre_oct7_posture": "Deep concrete diaphragm wall (3.5B NIS barrier; $320M pre-Oct 7 NDAA R&D) spanning 65 km.",
      "oct7_outcome": "100% HELD — 0 cross-border tunnel infiltrations.",
      "failure_mechanism": "Succeeded in narrow design scope, but produced strategic tunnel obsession and surface complacency.",
      "epistemic": "official",
      "sources": [
        "Israel MoD",
        "IDF Feb 2025 Probe",
        "CRS RL33222"
      ]
    },
    {
      "id": "dfl-02",
      "layer": "2. 6m Surface Smart Fence & Automated Towers",
      "pre_oct7_posture": "Detection-and-delay fence scoped for <=8 breaches; Roeh-Yoreh & Controp masts with 0 point C-UAS.",
      "oct7_outcome": "COLLAPSED — 114 breaches (37 gates) within minutes.",
      "failure_mechanism": "Commercial DJI quadcopters dropped PG-7 munitions on turrets/generators; snipers hit lenses; explosives and bulldozers cleared 114 gaps.",
      "epistemic": "official",
      "sources": [
        "IDF Feb 2025 Probe",
        "Washington Post",
        "ICCT"
      ]
    },
    {
      "id": "dfl-03",
      "layer": "3. Intelligence & C4I Command Network",
      "pre_oct7_posture": "Centralized feeds to unfortified Nahal Oz (850m) & Re'im (6.5 km); grounded SkyStar; 8200 radio monitoring halted.",
      "oct7_outcome": "DECAPITATED — 10–12h Division C2 paralysis.",
      "failure_mechanism": "Assault teams destroyed Kissufim cellular/RF towers; Unit 414 ops room burned; Re'im HQ stormed at 07:30 until cleared at 19:00. With C4I severed, the General Staff relied on WhatsApp groups and TV broadcasts to gauge the scale of the attack.",
      "epistemic": "official",
      "sources": [
        "IDF Mar 2025 Probes",
        "Washington Post",
        "INSS"
      ]
    },
    {
      "id": "dfl-04",
      "layer": "4. Air Force (IAF) Standby & Strike Chain",
      "pre_oct7_posture": "Minimum alert: 2 fighters + 2 Apaches based north at Ramat David; 04:45 Zik order unexecuted pre-06:29.",
      "oct7_outcome": "DELAYED — War state 07:10; first Zik strikes 07:15/07:22.",
      "failure_mechanism": "Transit lag from north, strategic-asset holding priority, and total ground-air target blindness delayed heavy helicopter/jet waves until 08:30–09:30+.",
      "epistemic": "official",
      "sources": [
        "IDF/IAF Feb 2025 Probe",
        "Times of Israel"
      ]
    },
    {
      "id": "dfl-05",
      "layer": "5. Navy & Zikim Maritime Barrier",
      "pre_oct7_posture": "200m Olenik stone breakwater, DSIT AquaShield sonar, ELM-2226 radar, Squadron 916 patrols.",
      "oct7_outcome": "PARTIAL — 5/7 boats stopped; 2 landed ~16 fighters; 40h blackout.",
      "failure_mechanism": "Total 40-hour comms blackout between Gaza Division and Navy (06:29 Oct 7 – ~22:00 Oct 8) plus early Golani 51 beach withdrawal left 17 civilians exposed.",
      "epistemic": "official",
      "sources": [
        "IDF May 2025 Zikim Probe",
        "JNS"
      ]
    },
    {
      "id": "dfl-06",
      "layer": "6. Ground Forces (9 Outposts) & Civil Defense",
      "pre_oct7_posture": "767 combat troops, ~12–14 Merkava Mk 4 tanks, 50% leave, pistol-only Sderot squad, Mamad safe rooms built without interior locks.",
      "oct7_outcome": "OVERRUN — 1:6.5 deficit; 0 troops in Nir Oz until 13:50.",
      "failure_mechanism": "06:29 Tzeva Adom rocket-shelter reflex emptied outpost ramparts; Route 232 ambushes blocked relief; Mamad doors lacked locks against armed breach. Control case: Kibbutz Nir Am (Inbal Lieberman, 26) broke protocol early to open the armory and held with 0 breach.",
      "epistemic": "official",
      "sources": [
        "IDF 2024–2025 Sector Probes",
        "Times of Israel"
      ]
    }
  ],
  "outposts_ledger": [
    {
      "id": "op-01",
      "outpost": "1. Zikim Beach & Bahad 4 Base",
      "unit_force": "Golani 51 detachment + Home Front Command Bahad 4 + Navy Sq. 916",
      "time_window": "06:30 – 06:45+",
      "event_outcome": "5/7 fast boats stopped; 2 landed ~16 fighters; early Golani beach withdrawal left 17 civilians killed; Bahad 4 held; 40h Navy–Division blackout.",
      "epistemic": "official",
      "sources": [
        "IDF May 2025 Zikim Probe"
      ]
    },
    {
      "id": "op-02",
      "outpost": "2. Yiftach Outpost / Erez Crossing (DCO)",
      "unit_force": "5 MoD crossing guards + support/reserve platoon (77th Armored sector)",
      "time_window": "06:30 – 12:15",
      "event_outcome": "Zero mobile battalion reserve; rocket-shelter reflex under ~120 attackers; Namer APC crew trapped from 08:23 until evacuated by tank at 12:15.",
      "epistemic": "official",
      "sources": [
        "IDF 2025 Erez Probe"
      ]
    },
    {
      "id": "op-03",
      "outpost": "3. Nahal Oz Outpost (~850m from Fence)",
      "unit_force": "162 soldiers (81 combat troops, Golani 13 + tank crew + Unit 414; 50% leave)",
      "time_window": "06:29 – 17:00",
      "event_outcome": "Rear-base posture, offline SkyStar, empty towers; ~215 fighters overran & burned Unit 414 ops room (53 KIA incl. 16 observers, 10 abducted).",
      "epistemic": "official",
      "sources": [
        "IDF Mar 2025 Nahal Oz Probe"
      ]
    },
    {
      "id": "op-04",
      "outpost": "4. Paga Outpost / Magen Be'eri (~300m)",
      "unit_force": "Golani 13 company + 77th Armored tank platoon + tracker (~40–50 troops)",
      "time_window": "05:30 – 07:30+",
      "event_outcome": "Postured for border riots, no air coordination; stormed at 06:29 by 60–80 attackers: 18 soldiers KIA (14 Golani, 3 Armor, 1 tracker), 22 wounded, 2 bodies abducted.",
      "epistemic": "official",
      "sources": [
        "IDF 2025 Paga Probe",
        "Times of Israel"
      ]
    },
    {
      "id": "op-05",
      "outpost": "5. Kissufim Outpost",
      "unit_force": "Golani 51 garrison (logged routine 05:34 dawn stand-to)",
      "time_window": "05:34 – 13:45",
      "event_outcome": "Nearby cellular/RF relay masts destroyed immediately; ~150 attackers split between outpost and kibbutz; outpost held with ambush losses until Egoz arrived ~13:45.",
      "epistemic": "official",
      "sources": [
        "IDF May 2025 Kissufim Probe",
        "Washington Post"
      ]
    },
    {
      "id": "op-06",
      "outpost": "6. Mars Outpost (Kissufim – Ein HaShlosha)",
      "unit_force": "77th Armored tank detachment & local garrison (part of 12–14 operational tanks)",
      "time_window": "06:29 – 07:30+",
      "event_outcome": "Immediate comms degradation upon 06:29 barrage; tank crews deployed directly into isolated close-range engagements along breach approaches.",
      "epistemic": "official",
      "sources": [
        "IDF 2025 Armor & Sector Probes"
      ]
    },
    {
      "id": "op-07",
      "outpost": "7. Magen / Nirim Sector & Camp Re'im HQ (6.5 km)",
      "unit_force": "143rd Gaza Division HQ staff (Brig. Gen. Rosenfeld) + southern sector elements",
      "time_window": "06:29 – 19:00",
      "event_outcome": "Unfortified rear-base HQ stormed at 07:30, paralyzing C2 ~10–12h (4 KIA, 7 wounded); IAF declared war 07:10, Zik strikes 07:15/07:22; Shaldag landed 10:18, cleared 19:00.",
      "epistemic": "official",
      "sources": [
        "IDF 2025 Re'im & IAF Probes"
      ]
    },
    {
      "id": "op-08",
      "outpost": "8. Sufa Outpost",
      "unit_force": "Nahal 50 infantry & 77th Armored elements",
      "time_window": "06:30 – midday",
      "event_outcome": "Sector C2 collapsed; rocket-shelter reflex & assault trapped soldiers inside dining hall; relieved by external Div 80 Caracal tank company & Shayetet 13.",
      "epistemic": "official",
      "sources": [
        "IDF 2025 Sufa Probes",
        "Jerusalem Post"
      ]
    },
    {
      "id": "op-09",
      "outpost": "9. Kerem Shalom & Camp Amitai",
      "unit_force": "Main company at Camp Amitai + Nahal Recon (934) detachment & kibbutz squad",
      "time_window": "06:30 – afternoon",
      "event_outcome": "Simultaneous strike on Camp Amitai pinned main company amid severe IAF lag; local squad and recon detachment repelled ~100 attackers (6 security KIA, 0 civilians).",
      "epistemic": "official",
      "sources": [
        "IDF May 2025 Kerem Shalom Probe",
        "The Media Line"
      ]
    }
  ],
  "scenario_3d_profiles": {
    "oct7_actual": {
      "id": "oct7_actual",
      "label": "Oct 7 Actual",
      "epistemic": "official",
      "holding": 0,
      "contested": 0,
      "breached": 12,
      "outcome_summary": "0 holding · 0 contested · 12/12 sectors breached",
      "breach_depth": "Deep penetration to Re'im, Sderot, Be'eri & Nir Oz",
      "c2_status": "C4I severed (14%) — Re'im HQ down 10–12h",
      "route232_status": "Blocked by mobile ambushes (Nir Oz 0 troops 6h)",
      "diff_vs_oct7": "Documented baseline: 767 troops, 0 C-UAS, 114 breaches"
    },
    "normal_2021": {
      "id": "normal_2021",
      "label": "Normal Day 2021",
      "epistemic": "counterfactual",
      "holding": 5,
      "contested": 7,
      "breached": 0,
      "outcome_summary": "5 holding · 7 contested · 0 overrun (structural model)",
      "breach_depth": "Localized breaches contained before deep envelope collapse",
      "c2_status": "Partial C4I (62%) — SkyStar active, battalion reserves intact",
      "route232_status": "Contested / partially open for armored relief",
      "diff_vs_oct7": "2x troops (~1,500+), Nir Oz manned, SkyStar active; gaps cut ~55%"
    },
    "march_2018": {
      "id": "march_2018",
      "label": "2018 High-Alert",
      "epistemic": "counterfactual",
      "holding": 10,
      "contested": 2,
      "breached": 0,
      "outcome_summary": "10 holding · 2 border-contested · 0 breached (structural model)",
      "breach_depth": "Assault contained at the 65 km barrier line",
      "c2_status": "C4I intact (88%) — continuous sensor fans & southern IAF",
      "route232_status": "Open — rapid armored & air intercept corridors",
      "diff_vs_oct7": "~2,500+ troops (+3 bdes), 0 unmanned gaps, southern IAF & armed squads"
    }
  },
  "commanders_ledger": {
    "title": "Commanders Accountability Ledger (15 Officers) & Sami Turgeman Panel",
    "subtitle": "Tracked post-Oct 7 record (2023–2026) of key IDF officers, the Nov 2025 Turgeman audit of 25 probes, and CoS Eyal Zamir actions.",
    "turgeman_panel": {
      "title": "Maj. Gen. (res.) Sami Turgeman External Review Panel (Nov 2025)",
      "summary": "Audited 25 IDF operational Oct 7 inquiries and flagged structural deficiencies across five core strategic and command probes graded Red (inadequate).",
      "green": 10,
      "orange": 10,
      "red": 5,
      "red_probes": [
        "1. Multi-year Gaza Strategy & Threat Management",
        "2. General Staff Planning & Defense Posture",
        "3. Night of Oct 6–7, 2023 Command Decisions",
        "4. Operations Division (Amats) Probe",
        "5. Israel Navy Probe (Zikim Maritime Incursion)"
      ],
      "zamir_vs_katz": "Incoming CoS Lt. Gen. Eyal Zamir (appointed Mar 5, 2025) enacted Nov 2025 reserve dismissals, active censures, and ousters, triggering a public clash with Defense Minister Israel Katz who froze senior appointments pending Comptroller review."
    },
    "officers": [
      {
        "id": "cmd-halevi",
        "name": "Lt. Gen. Herzi Halevi",
        "role_oct7": "IDF Chief of General Staff",
        "status_2023_2026": "Resigned Mar 2025; succeeded by Lt. Gen. Eyal Zamir on Mar 5, 2025.",
        "turgeman_action": "Top command accountability for C2 breakdown",
        "epistemic": "official",
        "key_record": "Accepted overall responsibility for the Oct 7 failure and stepped down early.",
        "source": "IDF Spokesperson"
      },
      {
        "id": "cmd-haliva",
        "name": "Maj. Gen. Aharon Haliva",
        "role_oct7": "Chief of Military Intelligence (Aman)",
        "status_2023_2026": "Resigned Apr 2024, departed Aug 2024; private recordings leaked to Channel 12 in Aug 2025.",
        "turgeman_action": "Dismissed from reserve duty (Nov 2025)",
        "epistemic": "official",
        "key_record": "First senior officer to resign; leaked audio cited multi-year military and political failure.",
        "source": "Channel 12; Turgeman Panel"
      },
      {
        "id": "cmd-sariel",
        "name": "Brig. Gen. Yossi Sariel",
        "role_oct7": "Commander, Unit 8200",
        "status_2023_2026": "Identity exposed by The Guardian (Apr 2024); resigned Sept 2024.",
        "turgeman_action": "Dismissed from reserve duty (Nov 2025)",
        "epistemic": "official",
        "key_record": "Unit held Jericho Wall blueprint and Analyst V warnings that did not trigger alert.",
        "source": "The Guardian; Turgeman Panel"
      },
      {
        "id": "cmd-finkelman",
        "name": "Maj. Gen. Yaron Finkelman",
        "role_oct7": "Head of Southern Command",
        "status_2023_2026": "Assumed command Jul 2023; resigned Jan 2025.",
        "turgeman_action": "Dismissed from reserve duty (Nov 2025)",
        "epistemic": "official",
        "key_record": "Cut vacation short overnight Oct 6–7 to reach command bunker but did not raise full alert.",
        "source": "IDF Operational Probes (2025)"
      },
      {
        "id": "cmd-basiuk",
        "name": "Maj. Gen. Oded Basiuk",
        "role_oct7": "Head of Operations Directorate",
        "status_2023_2026": "Served through wartime then retired; Operations probe graded Red.",
        "turgeman_action": "Dismissed from reserve duty (Nov 2025)",
        "epistemic": "official",
        "key_record": "Operations Directorate failed to convert overnight indicators into troop surges or border warning.",
        "source": "Turgeman Panel (Nov 2025)"
      },
      {
        "id": "cmd-rosenfeld",
        "name": "Brig. Gen. Avi Rosenfeld",
        "role_oct7": "Commander, Gaza Division",
        "status_2023_2026": "Resigned June 2024 acknowledging failure to defend the Gaza envelope.",
        "turgeman_action": "Dismissed from reserve duty (Nov 2025)",
        "epistemic": "official",
        "key_record": "Directed defense from besieged Re'im HQ while C4I links collapsed.",
        "source": "IDF Probes; Ynet"
      },
      {
        "id": "cmd-amidror",
        "name": "Lt. Col. 'A' -> Aryeh Amidror",
        "role_oct7": "Gaza Division Intelligence Officer",
        "status_2023_2026": "Dismissed from IDF; full name cleared for publication by HCJ in late 2026.",
        "turgeman_action": "Dismissed from military service",
        "epistemic": "official",
        "key_record": "Dismissed Analyst V and spotter warnings, labeling Jericho Wall an imaginary scenario.",
        "source": "HCJ; KAN 11"
      },
      {
        "id": "cmd-saar",
        "name": "Brig. Gen. Amit Saar",
        "role_oct7": "Head of Aman Research Division",
        "status_2023_2026": "Resigned Apr 2024 due to illness; died Jan 1, 2026.",
        "turgeman_action": "Recorded author of 4 strategic warning letters (2023)",
        "epistemic": "official",
        "key_record": "Signed four 2023 warning letters to the PM detailing severe deterrence erosion.",
        "source": "FOIA Release (May 2024)"
      },
      {
        "id": "cmd-cohen",
        "name": "Col. Haim Cohen",
        "role_oct7": "Commander, Northern Brigade (Gaza Div)",
        "status_2023_2026": "Resigned Mar 2025 acknowledging defensive collapse in northern sector.",
        "turgeman_action": "Resignation and Northern Brigade command review",
        "epistemic": "official",
        "key_record": "Sector covered Nahal Oz outpost, Kfar Aza, and Sderot where breaches overwhelmed defenses.",
        "source": "IDF Probes (2025)"
      },
      {
        "id": "cmd-hamami",
        "name": "Col. Asaf Hamami",
        "role_oct7": "Commander, Southern Brigade (Gaza Div)",
        "status_2023_2026": "Killed in action Oct 7, 2023; remains returned Nov 2–3, 2025.",
        "turgeman_action": "Documented combat record (first to declare war on radio)",
        "epistemic": "official",
        "key_record": "Deployed forward to Kibbutz Nirim at dawn Oct 7 and broadcast war declaration across command net.",
        "source": "IDF Spokesperson"
      },
      {
        "id": "cmd-tomer-bar",
        "name": "Maj. Gen. Tomer Bar",
        "role_oct7": "Commander, Israeli Air Force",
        "status_2023_2026": "Remained in post amid sharp scrutiny over delayed helicopter response.",
        "turgeman_action": "Formal command censure (Nov 2025)",
        "epistemic": "official",
        "key_record": "Apache squadrons based at Ramat David delayed sustained southern air support for hours.",
        "source": "Turgeman Panel; Haaretz"
      },
      {
        "id": "cmd-salama",
        "name": "Vice Adm. David Sa'ar Salama",
        "role_oct7": "Commander, Israeli Navy",
        "status_2023_2026": "Retired Apr 2026, succeeded by Vice Adm. Eyal Harel; Navy probe graded Red.",
        "turgeman_action": "Formal command censure (Nov 2025)",
        "epistemic": "official",
        "key_record": "Naval patrols failed to prevent amphibious skiff landing at Zikim beach.",
        "source": "Turgeman Panel; Ynet"
      },
      {
        "id": "cmd-fox",
        "name": "Maj. Gen. Yehuda Fox",
        "role_oct7": "Head of Central Command",
        "status_2023_2026": "Retired Jul 2024 upon completing term.",
        "turgeman_action": "Context of pre-Oct 7 West Bank force shift (V1)",
        "epistemic": "official",
        "key_record": "Central Command absorbed two commando companies shifted from Gaza envelope to Huwara before Oct 7.",
        "source": "IDF Probes; Haaretz"
      },
      {
        "id": "cmd-hiram",
        "name": "Brig. Gen. Barak Hiram",
        "role_oct7": "Commander, 99th Division (Be'eri)",
        "status_2023_2026": "Cleared in Be'eri probe; commanded Gaza Div late 2024, handed over Feb 2026 to Liron Betito, named Operations Div head Jun 2026.",
        "turgeman_action": "Controversial promotion; no criminal indictment",
        "epistemic": "disputed",
        "key_record": "Tank-shell order in Be'eri sparked major public debate but military probe cleared him of misconduct.",
        "source": "Be'eri Probe (2024); Ynet"
      },
      {
        "id": "cmd-binder-gimmel",
        "name": "Maj. Gen. Shlomi Binder (+ Brig. Gen. 'Gimmel')",
        "role_oct7": "Head of Operations Division (Oct 7), later Aman Chief",
        "status_2023_2026": "Appointed Aman chief; censured Nov 2025 while Brig. Gen. 'Gimmel' was ousted from active service.",
        "turgeman_action": "Command censure for Binder + active ouster of Brig. Gen. 'Gimmel'",
        "epistemic": "official",
        "key_record": "Led Operations Division overnight Oct 6–7 within the directorate later graded Red by Turgeman.",
        "source": "Turgeman Panel; Channel 12"
      }
    ]
  },
  "corporate_and_financial_ledger": {
    "title": "War Economics, US Defense Primes, Lobbying/STOCK Act & Local TASE Firms",
    "subtitle": "Audited macro costs, FY2024 prime filings, Israeli TASE surge, and strict epistemic boundaries on insider trading and spyware.",
    "macro_war_costs": [
      {
        "id": "mc-boi",
        "entity": "Bank of Israel (Macro War Cost)",
        "figure": "~NIS 250B",
        "scope": "Direct and indirect cumulative economic cost through late 2025.",
        "source": "Bank of Israel"
      },
      {
        "id": "mc-tkuma",
        "entity": "Tkuma Directorate (Gaza Envelope)",
        "figure": "NIS 19B",
        "scope": "Five-year reconstruction and hardening budget for Gaza-border communities.",
        "source": "Israel Ministry of Finance"
      },
      {
        "id": "mc-nagel",
        "entity": "Nagel Committee Defense Expansion",
        "figure": "NIS 133B / 10-yr (NIS 42B mid-2025 deal)",
        "scope": "Recommended 10-year defense budget buildup yielding a NIS 42B mid-2025 Finance/MoD compromise.",
        "source": "Nagel Report; Globes"
      }
    ],
    "us_primes": [
      {
        "id": "up-rtx",
        "company": "RTX Corporation",
        "ticker": "NYSE: RTX",
        "fy2024_revenue": "$80.7B",
        "backlog": "$218B",
        "oct7_nexus": "Tamir Iron Dome interceptors (with Rafael) and precision munitions.",
        "source": "RTX FY2024 10-K"
      },
      {
        "id": "up-lmt",
        "company": "Lockheed Martin",
        "ticker": "NYSE: LMT",
        "fy2024_revenue": "$71.0B",
        "backlog": "$176B",
        "oct7_nexus": "F-35I aircraft, precision guidance kits, and Hellfire missiles.",
        "source": "LMT FY2024 10-K"
      },
      {
        "id": "up-ba",
        "company": "Boeing",
        "ticker": "NYSE: BA",
        "fy2024_revenue": "$66.5B",
        "backlog": "$521.3B",
        "oct7_nexus": "JDAM guidance kits, AH-64 Apache helicopters, and F-15 fighters.",
        "source": "BA FY2024 10-K"
      },
      {
        "id": "up-gd",
        "company": "General Dynamics",
        "ticker": "NYSE: GD",
        "fy2024_revenue": "$47.7B",
        "backlog": "$90.6B",
        "oct7_nexus": "155mm artillery shells, MK-84 bomb bodies, and 120mm tank rounds.",
        "source": "GD FY2024 10-K"
      },
      {
        "id": "up-noc",
        "company": "Northrop Grumman",
        "ticker": "NYSE: NOC",
        "fy2024_revenue": "$41.0B",
        "backlog": "$91.5B",
        "oct7_nexus": "Early-warning radars and missile-defense subsystems.",
        "source": "NOC FY2024 10-K"
      },
      {
        "id": "up-eslt",
        "company": "Elbit Systems",
        "ticker": "NASDAQ/TASE: ESLT",
        "fy2024_revenue": "$6.83B",
        "backlog": "$28.1B",
        "oct7_nexus": "Hermes UAVs, artillery munitions, C4I suites, and smart-border sensors.",
        "source": "Elbit FY2024 Filing"
      },
      {
        "id": "up-pltr",
        "company": "Palantir Technologies",
        "ticker": "NYSE: PLTR",
        "fy2024_revenue": "$2.87B",
        "backlog": "Jan 2024 MoD partnership",
        "oct7_nexus": "Strategic partnership with Israel MoD for battlefield analytics.",
        "source": "Palantir 10-K; Bloomberg"
      }
    ],
    "lobbying_and_stock_act": {
      "title": "Defense & Political Lobbying (OpenSecrets / AIPAC) & STOCK Act Record",
      "opensecrets_2023": "~$141M",
      "opensecrets_2024": "~$149M",
      "aipac_udp_2024": "~$126.9M",
      "stock_act_note": "Congressional disclosures show Sen. Markwayne Mullin purchased $1K–$15K of RTX stock on Oct 3, 2023 through a third-party managed account.",
      "zero_charges_note": "Strict epistemic boundary: zero SEC or DOJ insider-trading charges have been filed against any US lawmaker in connection with Oct 7.",
      "source": "OpenSecrets; Senate STOCK Act Disclosures; SEC/DOJ"
    },
    "local_tase_and_domestic": [
      {
        "id": "loc-nxsn",
        "firm": "NextVision Stabilized Systems",
        "ticker_or_sector": "TASE: NXSN",
        "financial_or_contract": "$51.9M -> $114.9M -> $168.4M ($103.6M net / $288M backlog)",
        "role_or_note": "Stabilized micro-gimbals for tactical drones; record post-Oct 7 revenue surge.",
        "epistemic": "official",
        "source": "TASE; Calcalist"
      },
      {
        "id": "loc-aryt",
        "firm": "Aryt Industries / Reshef (Sderot)",
        "ticker_or_sector": "TASE: ARYT",
        "financial_or_contract": "NIS 126.54M -> NIS 523.79M (>NIS 1.3B backlog)",
        "role_or_note": "Electronic artillery and mortar fuzes manufactured in Sderot.",
        "epistemic": "official",
        "source": "TASE; Globes"
      },
      {
        "id": "loc-asho",
        "firm": "Ashot Ashkelon",
        "ticker_or_sector": "TASE: ASHO",
        "financial_or_contract": "Expanded MoD drivetrain orders",
        "role_or_note": "Transmissions and armor components for Merkava tanks and Namer APCs.",
        "epistemic": "official",
        "source": "TASE; Globes"
      },
      {
        "id": "loc-rada",
        "firm": "DRS RADA Technologies",
        "ticker_or_sector": "MHR Tactical Radars",
        "financial_or_contract": "C-UAS & active-protection radar deliveries",
        "role_or_note": "MHR tactical radars for low-altitude drone and rocket detection.",
        "epistemic": "official",
        "source": "Leonardo DRS; Defense News"
      },
      {
        "id": "loc-sk",
        "firm": "SK Group / IWI / Meprolight",
        "ticker_or_sector": "Small Arms & Optics",
        "financial_or_contract": "~$31M wartime contracts",
        "role_or_note": "Rifles and sights supplied to rapid-response squads and infantry units.",
        "epistemic": "official",
        "source": "Calcalist; MoD"
      },
      {
        "id": "loc-plasan",
        "firm": "Plasan Sasa",
        "ticker_or_sector": "Vehicle Armor",
        "financial_or_contract": "Tactical armored vehicle contracts",
        "role_or_note": "Composite ballistic armor for patrol and combat vehicles.",
        "epistemic": "official",
        "source": "Globes"
      },
      {
        "id": "loc-fbrt",
        "firm": "FMS Migun (FBRT)",
        "ticker_or_sector": "TASE: FBRT",
        "financial_or_contract": "Surge in ballistic plate orders",
        "role_or_note": "Composite armor materials for personal vests and vehicle hulls.",
        "epistemic": "official",
        "source": "TASE"
      },
      {
        "id": "loc-bsen",
        "firm": "Bet Shemesh Engines (BSEN)",
        "ticker_or_sector": "TASE: BSEN",
        "financial_or_contract": "Expanded military jet-engine work",
        "role_or_note": "Jet engine components and MRO overhaul for IAF aircraft.",
        "epistemic": "official",
        "source": "TASE"
      },
      {
        "id": "loc-imco",
        "firm": "Imco Industries (IMCO)",
        "ticker_or_sector": "TASE: IMCO",
        "financial_or_contract": "Armored vehicle power & harnesses",
        "role_or_note": "Electrical power and control harnesses for Merkava, Namer, and Eitan.",
        "epistemic": "official",
        "source": "TASE"
      },
      {
        "id": "loc-mafat-cuas",
        "firm": "Oct 2024 MAFAT C-UAS Trials",
        "ticker_or_sector": "XTEND / Robotican / General Robotics / Airobotics-Ondas / ThirdEye / BlueBird",
        "financial_or_contract": "MoD R&D & procurement awards",
        "role_or_note": "Counter-drone interceptors developed to close the DJI + PG-7 vulnerability.",
        "epistemic": "official",
        "source": "Israel MoD (MAFAT)"
      },
      {
        "id": "loc-corsight",
        "firm": "Corsight AI (vs. NSO/Paragon Boundary)",
        "ticker_or_sector": "Facial Recognition / AI",
        "financial_or_contract": "NYT Mar 27, 2024 report + company denials",
        "role_or_note": "Explicit boundary: zero documented wartime Gaza-perimeter MoD contracts for NSO Group or Paragon Solutions.",
        "epistemic": "disputed",
        "source": "NYT (Mar 27, 2024); Official Denials"
      },
      {
        "id": "loc-ravbariach",
        "firm": "Rav-Bariach",
        "ticker_or_sector": "Mamad Door Retrofits",
        "financial_or_contract": "Post-Oct 7 surge in interior lock kits",
        "role_or_note": "Interior locking retrofits addressing the 1992 residential Mamad code gap.",
        "epistemic": "official",
        "source": "Calcalist; Globes"
      },
      {
        "id": "loc-telecom",
        "firm": "Local Telecoms (Bezeq/Pelephone, Cellcom, Partner)",
        "ticker_or_sector": "Gaza Envelope Cellular Grid",
        "financial_or_contract": "2–4 hr Oct 7 battery outage -> 12/24/48-hr + Starlink mandate",
        "role_or_note": "Grid-power loss depleted cell-tower batteries within 2–4 hrs, deepening Oct 7 isolation.",
        "epistemic": "official",
        "source": "Ministry of Communications; Calcalist"
      },
      {
        "id": "loc-crimson",
        "firm": "Eastern Border 'Crimson Thread' (Hut HaShani)",
        "ticker_or_sector": "Jordan Border Barrier",
        "financial_or_contract": "Undisclosed subcontractors",
        "role_or_note": "New eastern smart barrier whose subcontractor list and sensor vendors remain undisclosed.",
        "epistemic": "undisclosed",
        "source": "Israel MoD; Globes"
      }
    ]
  },
  "energy_and_corridors": {
    "title": "Energy & Strategic Corridors (Documented Record vs. Counter-Context)",
    "subtitle": "Separating verifiable 2023–2025 offshore gas licensing and regional corridors from debunked canal myths.",
    "items": [
      {
        "id": "en-gaza-marine",
        "date": "2023-06-18",
        "title": "Gaza Marine Offshore Gas Field Preliminary Approval (~1 TCF)",
        "details": "Israeli PMO granted preliminary approval to develop the ~1 TCF Gaza Marine field in coordination with Egypt and the Palestinian Authority.",
        "counter_context": "The project remained at preliminary agreement stage with zero extraction and stalled completely after Oct 7.",
        "epistemic": "official",
        "source": "Israel PMO; Reuters"
      },
      {
        "id": "en-imec",
        "date": "2023-09-09",
        "title": "G20 India–Middle East–Europe Economic Corridor (IMEC)",
        "details": "India, US, Saudi Arabia, UAE, and the EU signed an MOU linking Gulf ports through Jordan and Haifa Port to Europe.",
        "counter_context": "While diplomatic assessments noted Hamas sought to disrupt regional normalization, zero evidence links IMEC partners to Oct 7 operations.",
        "epistemic": "official",
        "source": "White House; G20 New Delhi"
      },
      {
        "id": "en-obr4",
        "date": "2023-10-29",
        "title": "4th Offshore Bid Round (OBR4): 12 Mediterranean Gas Licenses",
        "details": "Israel Energy Ministry awarded 12 exploration licenses: Zone G to Eni/Dana/Ratio and Zone I to SOCAR/BP/NewMed.",
        "counter_context": "Legal groups (Adalah, Al-Haq, Al Mezan) cited 62% UNCLOS overlap between Zone G and Palestinian maritime waters; Eni subsequently froze and withdrew from exploration.",
        "epistemic": "official",
        "source": "Israel Energy Ministry; Adalah/Al-Haq; Reuters"
      },
      {
        "id": "en-llnl-1963",
        "date": "1963 (LLNL)",
        "title": "1963 LLNL Project Plowshare Memo Separation (Ben-Gurion Canal)",
        "details": "Declassified 1963 Lawrence Livermore memo theorized excavating a Negev canal with peaceful nuclear explosives and was never adopted.",
        "counter_context": "No modern Israeli budget, government blueprint, or engineering study exists for a 'Ben-Gurion Canal'; linking it to Oct 7 is fully debunked.",
        "epistemic": "official",
        "source": "LLNL Archive (1963); Fact-Check Audits"
      }
    ]
  },
  "contradictions_and_debunking": {
    "title": "Official Narrative Contradictions & Forensic Debunking Matrices",
    "subtitle": "Six documented official contradictions paired with a six-case verified vs. debunked vs. unresolved forensic ledger.",
    "official_contradictions": [
      {
        "id": "con-01",
        "topic": "Netanyahu March 2019 Likud Faction Remark",
        "official_statement": "Netanyahu later denied making the remark and dismissed reports of it as political fabrication.",
        "contradicting_record": "Jerusalem Post and Haaretz cited faction attendees quoting him as saying anyone wishing to thwart a Palestinian state should support bolstering Hamas and funding transfers.",
        "epistemic": "disputed",
        "source": "Jerusalem Post; Haaretz"
      },
      {
        "id": "con-02",
        "topic": "Bezalel Smotrich October 2015 'Asset' Interview",
        "official_statement": "Later framed by supporters as an outdated political commentary eight years before Oct 7.",
        "contradicting_record": "Recorded Knesset Channel television interview (Oct 2015) calling the Palestinian Authority a 'burden' and Hamas an 'asset' internationally.",
        "epistemic": "official",
        "source": "Knesset Channel (Oct 2015)"
      },
      {
        "id": "con-03",
        "topic": "Deleted Oct 29, 2023 Midnight Tweet vs. Written Warnings",
        "official_statement": "Netanyahu posted a midnight tweet denying he received any warning of Hamas war intentions prior to Oct 7, later deleting it and apologizing.",
        "contradicting_record": "May 2024 FOIA disclosure confirmed four Aman Research warning letters, and Ronen Bar's sworn record cited a direct warning on July 23, 2023.",
        "epistemic": "official",
        "source": "FOIA Release (May 2024); Ronen Bar Affidavit"
      },
      {
        "id": "con-04",
        "topic": "March 4, 2025 Shin Bet Probe vs. PMO Rebuttal",
        "official_statement": "The PMO countered that Shin Bet itself recommended continuing Qatari cash and economic calm measures.",
        "contradicting_record": "Shin Bet's official March 4, 2025 inquiry directly linked government Qatari-cash policy (~$1.8B) alongside agency failure to Hamas military buildup.",
        "epistemic": "disputed",
        "source": "Shin Bet Probe (Mar 4, 2025); PMO"
      },
      {
        "id": "con-05",
        "topic": "Wartime Media Verification Corrections",
        "official_statement": "Unverified early accounts circulated widely across briefings and broadcasts in the immediate aftermath of Oct 7.",
        "contradicting_record": "Official bodies and Israeli/international outlets subsequently corrected or retracted several initial claims unsupported by forensic and civil records.",
        "epistemic": "official",
        "source": "Haaretz; Reuters; Verification Audits"
      },
      {
        "id": "con-06",
        "topic": "Turgeman Red-Graded Probes vs. Early Briefings",
        "official_statement": "Initial Feb–Mar 2025 military briefings presented the 25 internal inquiries as thorough and complete.",
        "contradicting_record": "Maj. Gen. (res.) Sami Turgeman's Nov 2025 external panel graded five core inquiries (Night of Oct 6–7, General Staff, Operations, Navy, Gaza strategy) Red / inadequate.",
        "epistemic": "official",
        "source": "Sami Turgeman Panel (Nov 2025)"
      }
    ],
    "debunking_matrix": [
      {
        "id": "deb-01",
        "topic": "Ben-Gurion Canal Through Gaza",
        "verdict_status": "debunked",
        "verdict_label": "Debunked",
        "claim": "Viral claim that the war aimed to excavate a 'Ben-Gurion Canal' across Gaza.",
        "verified_record_and_rebuttal": "Originates in a declassified 1963 LLNL Project Plowshare theoretical memo never adopted; zero modern Israeli blueprint or budget exists.",
        "source": "LLNL (1963); Fact-Check Audits"
      },
      {
        "id": "deb-02",
        "topic": "Crypto Funding (WSJ vs. Elliptic & US Treasury OFAC)",
        "verdict_status": "debunked",
        "verdict_label": "Debunked / Overstated",
        "claim": "Claim that Hamas raised $93M in crypto to finance Oct 7.",
        "verified_record_and_rebuttal": "Elliptic and WSJ clarified broker wallets held unrelated volume and direct donations totaled ~$21,000, whereas US Treasury OFAC documents a ~$500M traditional Hamas real-estate/corporate portfolio.",
        "source": "Elliptic; WSJ; US Treasury OFAC"
      },
      {
        "id": "deb-03",
        "topic": "'Trading on Terror?' Paper (EIS / Bank Leumi)",
        "verdict_status": "debunked",
        "verdict_label": "Debunked by Regulators",
        "claim": "Allegation of ~$860M short-selling windfall indicating Oct 7 foreknowledge.",
        "verified_record_and_rebuttal": "Initial draft had a 100x shekel-vs-agorot error (actual ~$8.6M); Israel Securities Authority (ISA) and TASE found zero foreknowledge, with zero SEC or FINRA charges.",
        "source": "ISA; TASE; Jackson & Mitts Revised"
      },
      {
        "id": "deb-04",
        "topic": "STOCK Act Disclosure (Sen. Mullin / RTX)",
        "verdict_status": "debunked",
        "verdict_label": "Debunked — Zero Charges",
        "claim": "Link between Sen. Markwayne Mullin's Oct 3, 2023 RTX purchase and foreknowledge.",
        "verified_record_and_rebuttal": "The $1K–$15K trade occurred in a third-party managed account; zero SEC or DOJ insider-trading charges exist against any US lawmaker.",
        "source": "Senate STOCK Act; SEC/DOJ"
      },
      {
        "id": "deb-05",
        "topic": "Pentagon Site 512 Contract (W912GB-23-C-0005)",
        "verdict_status": "disputed",
        "verdict_label": "Contract Verified / Causal Link Unproven",
        "claim": "Attempt to tie Aug 2, 2023 $35.89M life-support contract to Oct 7 operations.",
        "verified_record_and_rebuttal": "Contract is verified on USASpending, but Site 512's AN/TPY-2 radar physics track high-altitude ballistic missiles, not low quadcopters or fence breaches.",
        "source": "USASpending.gov; The Intercept"
      },
      {
        "id": "deb-06",
        "topic": "Qatargate, BibiLeaks & Bar HCJ Ruling vs. Stand-Down Thesis",
        "verdict_status": "unresolved",
        "verdict_label": "Cases Verified / Stand-Down Unproven",
        "claim": "Inference of an intentional Oct 7 stand-down order from PMO legal scandals.",
        "verified_record_and_rebuttal": "Qatargate arrests, BibiLeaks indictments, and the May 21, 2025 HCJ ruling voiding Bar's dismissal are established legal facts, yet they do not prove an intentional Oct 7 stand-down order; full resolution awaits an independent State Commission.",
        "source": "HCJ (May 21, 2025); Lahav 433"
      }
    ]
  }
};
