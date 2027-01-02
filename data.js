// Dates: "YYYY-MM-DD". Every item needs a unique id (used to remember "done").
// module: 1-5. Leave arrays empty if nothing yet.
const SUBJECTS = [
  {
    id: "pol101", name: "EDSD 510: Ecology and Environment",
    assignments: [
      { id: "pol-a1", module: 1, title: "Write down a 600-800 words reflection report on how understanding the basics of ecology including population ecology (structure, dynamics), community ecology (structure, dynamics), ecological relationships/interactions and interdependence and anthropogenic determinants of ecological imbalance have applied relevance to sustainable development. Shape your write-up based on the discussions in the class.", link: "https://kusoede.edu.np/mod/assign/view.php?id=96402", done: true },
      { id: "pol-a2", module: 2, title: "Assignment 2: Select a local ecosystem (e.g., a river, forest patch, wetland, or agricultural landscape) and identify its producers, consumers, and decomposers (around 50 words). Write around 250 words analysis of the ecosystem services it provides (categorizing them in all four categories) including their significance for the surrounding community. Now choose any real development project or policy (e.g., a dam, a highway, an agricultural expansion, an urban plan (hospital, airport, shopping complex, school)) happened or happening there. Analyze it (within 500 words) through an ecosystem services lens: - Which ecosystem services are affected? - How were they (or weren't they) valued? - Who are the winners and losers? - Propose an alternative decision-making process that better accounts for ecosystem services and justice. | Click here for details.", due: "2026-12-06", time: "23:59", link: "https://kusoede.edu.np/mod/assign/view.php?id=99413", done: true },
      { id: "pol-a3", module: 4, title: "Assignment 3: Individual Presentaion | Prepare a 7–10 slides presentation profiling the environmental and biodiversity status, ecological importance, and conservation challenges of any selected district or region of Nepal and proposing two actionable, community-based conservation strategies that simultaneously protect wild biodiversity and local livelihoods. Cite at least one national report or database.", due: "2026-12-21", time: "17:30", done: true },
      { id: "pol-a4", module: 5, title: "Assignment 5 (capstone) course\n\nPrepare a presentation (15 minutes) analyzing environmental challenges — pollution, resource crisis, climate change, or human encroachment — in a selected Nepali context, drawing on and integrating concepts from Modules 1–5.", text: "Presentation will be on Jan 4-5 in alphabetical order.", due: "2027-01-05", link: "https://kusoede.edu.np/mod/assign/view.php?id=102090" }
    ],
readings: [
      { id: "pol-r1", module: 1, title: "Principles of Environmental Science - Inquiry and Applications by William P. Cunningham, Mary Ann Cunningham, Catherine M. OReilly (10th edition)", link: "https://drive.google.com/file/d/1zMizpSzkb7RxLHBkmfuA2pQr2Lg3mKT9/view" },
      { id: "pol-r2", module: 2, title: "Elements of Ecology by Thomas M. Smith and Robert Leo Smith (9th edition)", link: "https://drive.google.com/file/d/1SwOKdGSxtxOXQqG9MdonUOEzlAwCFQ-u/view" },
      { id: "pol-r3", module: 4, title: "Nepal's National Biodiversity Strategy and Action Plan (NBSAP) for 2026–2030", link: "https://drive.google.com/file/d/1QFTJxKSbpHVzUbYcsJC9RevSjJiW2SGc/view" }  
],
    notes: [
      { id: "pol-n1", module: 1, title: "Module 1.0 Basics of Environment and its Importance", link: "https://docs.google.com/presentation/d/1LeBKo2KLYQ7hDLOb7kjO5xE5otVqq3_q/edit" },
      { id: "pol-n2", module: 1, title: "Module 1.1 Basic Concept of Ecology", link: "https://drive.google.com/file/d/1pBsIo5IwGRIPMFM1o9KTW3hfZp4HLam1/view" },
      { id: "pol-n3", module: 1, title: "Module 1.2 Community Ecology", link: "https://drive.google.com/file/d/1W1fGDrDZaAS7ezNGdE99yzRWrFEkK1K_/view" },
      { id: "pol-n4", module: 1, title: "Module 1.3 Ecological Interactions", link: "https://drive.google.com/file/d/1m_DzABMLI4y7RaQj5thlvieKa1urFMNm/view" },
      { id: "pol-n5", module: 1, title: "Module 1.4 Ecological Balance and Determinants", link: "https://drive.google.com/file/d/1cPo61u9jKtT_NT7n4HtogRThqD83aF40/view" },
      { id: "pol-n6", module: 2, title: "Module 2.1: Ecosystems attributes", link: "https://drive.google.com/file/d/1EvqXXIgpfrIa2YnbkyY5UlIu1EhLXFki/view" },
      { id: "pol-n7", module: 2, title: "Module 2.2: Ecosystem Structure and Function", link: "https://drive.google.com/file/d/1NxElrSFUi-13WZSlukg5N4J2qtCdz-7f/view" },
      { id: "pol-n8", module: 2, title: "Module 2.3 Ecosystem Services", link: "https://drive.google.com/file/d/1ZmG5jFZoGiaakE1Rhfh5upD9QCjAXwX4/view" },
      { id: "pol-n9", module: 4, title: "Module 4.1 Environment facets, biodiveristy", link: "https://drive.google.com/file/d/1Hba10sb2NYS0gX3_WavHSVYj3azbASI2/view" },
      { id: "pol-n10", module: 4, title: "Module 4.2 Biodiversity of Nepal", link: "https://drive.google.com/file/d/1Qggt7zl_B7vzVqcZPk_5FdKJhDpwq2kV/view" },
      { id: "pol-n11", module: 3, title: "Module 3: Biogeochemical Cycles", link: "https://drive.google.com/file/d/1lREmGpjaNqr4nkA0UAh1I-nG7SiHOxk_/view" },
      { id: "pol-n12", module: 5, title: "Module 5.1 - Environmental Challenges (Pollution)", link: "https://drive.google.com/file/d/18quBHGEa2vYgodaz433yroTjtDJ5CY5k/view" },
      { id: "pol-n13", module: 5, title: "Module 5.2 - Environmental Challenges (Other Challenges)", link: "https://drive.google.com/file/d/1mAjFeAtEx7mPbTe3NGC1BafLZdnqm9uS/view" }
    ]
  },
  { id: "subj2", name: "EDSD 512: Fundamentals of Sustainable Development", assignments: [
    { id: "fsd-a1", module: 1, title: "Community Engagement 2026", link: "https://drive.google.com/file/d/1e6h_cu_luMan6sABGRYJ0KwEjgI8POsi/view", due: "2026-12-23", notify: "all", done: true },
    { id: "fsd-a2", module: 2, title: "Individual Assignment: Environmental Issues in Nepal (2026)", link: "https://drive.google.com/file/d/1hzDeERv8ONANkicXdH33BdIHLaty2yzi/view", due: "2026-10-16", email: "ashish.sinha@kusoed.edu.np", done: true },
    { id: "fsd-a3", module: 2, title: "Group Assignment: Measure ‘Social Sustainability’ Among Marginalized Communities of Nepal, Under Social Inclusion, Cohesion, Resiliency Indicators | Presentation in next class | Click here for more details.", link: "https://drive.google.com/file/d/1rNUS_tvz2_rOBH8TZELM0c14NadQl4K9/view", due: "2026-11-17", time: "17:30", notify: "all", done: true },
    { id: "fsd-a4", module: 3, title: "Field Visit Reflection Assignment | Submit on Moodle | Click here for details", link: "https://drive.google.com/file/d/1XZ9quKWsrDTAQSYo9HBH4zoI-d4vBZfX/view", due: "2026-11-17", done: true },
    { id: "fsd-a5", module: 2, title: "Environmental Issues SWOT Assignment resubmission | Submit on Moodle | Click here for submission", link: "https://kusoede.edu.np/mod/assign/view.php?id=99854", due: "2026-12-07", time: "24:00", done: true },
    { id: "fsd-a6", module: 3, title: "Presentation on HKH Winter Outlook 2026 before the guest lecture by Anshu and Chimi", due: "2026-12-01", time: "17:30", done: true },
    { id: "fsd-a7", module: 3, title: "Carbon Footprint Assignment", link: "https://kusoede.edu.np/mod/assign/view.php?id=99644", due: "2026-12-21", time: "23:59", done: true },    
  ], readings: [
    { id: "fsd-r1", module: 2, title: "Bista, D. B. (1991). Fatalism and development: Nepal's struggle for modernization. Orient Blackswan." },
    { id: "fsd-r2", module: 2, title: "Harris, J. (2000). Basic principles of sustainable development (Global Development and Environment Institute Working Paper 00-04). Global Development and Environment Institute." },
    { id: "fsd-r3", module: 2, title: "McKinlay, R. (2016, August 16). A non-boring definition of sustainable development [Video]. YouTube.", link: "https://www.youtube.com/watch?v=8lckqTcbydc" },
    { id: "fsd-r4", module: 2, title: "Nada, R. M., Abo-Hegazy, S. E., Budran, E. G., & Abogadallah, G. M. (2019). The interaction of genes controlling root traits is required for the developmental acquisition of deep and thick root traits and improving root architecture in response to low water or nitrogen content in rice (Oryza sativa L.) cultivars. Plant Physiology and Biochemistry, 141, 122–132." },
    { id: "fsd-r5", module: 2, title: "Sachs, J. J. (2015). The Age of Sustainable Development (pp. 1–42). Columbia University Press.", link: "https://drive.google.com/file/d/1IgJt-QgQzjzkb-r3iKpLccWArC9s1bAM/view" },
    { id: "fsd-r6", module: 2, title: "United Nations Development Programme. (n.d.). Sustainable development goals.", link: "https://www.undp.org/sustainable-development-goals" },
    { id: "fsd-r7", module: 2, title: "Robert W. Kates, Thomas M. Parris, and Anthony A. Leiserowitz, 2005. What is Sustainable Development? Environment: Science and Policy for Sustainable Development, Volume 47, Number 3, pages 8–21" },    
    { id: "fsd-r8", module: 3, title: "Dile, E. (2017). Green metrics: Common measures for sustainable economic development. International Economic Development Council." },
    { id: "fsd-r9", module: 3, title: "European Union. (2020). Social sustainability – Concepts and benchmarks (pp. 18–39).", link: "https://www.europarl.europa.eu/RegData/etudes/STUD/2020/648782/IPOL_STU(2020)648782_EN.pdf" },
    { id: "fsd-r10", module: 3, title: "National Planning Commission. (2017). Nepal sustainable development goals: Status and roadmap 2016–2030." },
    { id: "fsd-r11", module: 3, title: "Purvis, B., Mao, Y., & Robinson, D. (2018). Three pillars of sustainability: In search of conceptual origins. Sustainability Science.", link: "https://eprints.whiterose.ac.uk/136715/7/Purvis2018_Article_ThreePillarsOfSustainabilityIn.pdf" },
    { id: "fsd-r12", module: 3, title: "Short reports to browse. (n.d.). Nepal Economic Forum.", link: "Short reports to browse. (n.d.). Nepal Economic Forum." },
    { id: "fsd-r13", module: 3, title: "Solin, J. (n.d.). Principles for economic sustainability: Summary." },
    { id: "fsd-r14", module: 3, title: "Sutton, P. (2004). A perspective on environmental sustainability? A paper for the Victorian Commissioner for Environmental Sustainability.", link: "https://www.donboscogozo.org/images/pdfs/energy/A-Perspective-on-Environmental-Sustainability.pdf" },
    { id: "fsd-r15", module: 3, title: "Widok, A. (2009). Social sustainability: Theories, concepts, practicability (pp. 43–50). Shaker Verlag." },
    { id: "fsd-r16", module: 3, title: "World Bank. (2021). The fiscal policy for sustainable development Nepal (Executive summary and Chapter 4, pp. 53–64)." },
    { id: "fsd-r17", module: 3, title: "Younis, F., & Chaudhary, M. A. (2017). Sustainable development: Economic, social, and environmental sustainability in Asian economies. Munich Personal RePEc Archive, 98–108." },
    { id: "fsd-r18", module: 3, title: "3 Ps of Sustainability. (n.d.). [Video]. YouTube.", link: "https://youtu.be/vNNo_fSISyI?si=wddSOG-u_XfSv_4O" },
    { id: "fsd-r19", module: 4, title: "Mind the Gap: Inequalities in Nepal - Country Inequality Report 2026", link: "https://drive.google.com/file/d/1MxOrXICxlPnzWjd_bx-iqUTKSPBUG0U5/view" }   
  ], notes: [
    { id: "fsd-n1", module: 1, title: "Module 0 and 1, Week 1-3 Complete Lectures Slides", link: "https://drive.google.com/file/d/1XrbfI4friEV9r65EVqeO_IyEPUa5U_Dk/view" },
    { id: "fsd-n2", module: 2, title: "Module 2, Week 4 Three Pillars", link: "https://drive.google.com/file/d/1bhnHLn1yc_vUEoe1RaRy_srAcRAuYTfH/view" },
    { id: "fsd-n3", module: 2, title: "Module 2, Week 5 Environmental Sustainability", link: "https://drive.google.com/file/d/1c5Jkr2F13cmxUFH0DlrEOhfEKZf0MERs/view" },
    { id: "fsd-n4", module: 1, title: "Community Engagement General Implementation Directives", link: "https://docs.google.com/document/d/1hIQpVbFYvbi1jqSU8hSf1JplTqv_i1Tq/edit" },
    { id: "fsd-n5", module: 1, title: "Community Engagement Report Format", link: "https://drive.google.com/file/d/1CljLSKVJOncarWzXQeZyUAgK9Kmwlosm/view" },    
    { id: "fsd-n6", module: 2, title: "Individual Assignment: Environmental Issues in Nepal (2026)", link: "https://drive.google.com/file/d/1hzDeERv8ONANkicXdH33BdIHLaty2yzi/view" },
    { id: "fsd-n7", module: 2, title: "Module 2, Week 6 Social Sustainability", link: "https://drive.google.com/file/d/16aOxcJrtvo4yhmAGEB-W8ZV70I2THZNV/view" },
    { id: "fsd-n8", module: 4, title: "Module 4 Week12 Euity continued", link: "https://drive.google.com/file/d/1J1K8SaoVg_2PKENgjNr5OCRrX0HAX6YN/view" }    
  ] },
{ id: "subj3", name: "EDSD 516: Global Change and Sustainable Technology",
  assignments: [
    { id: "gcst-a1", module: 1, title: "Article Reviews", link: "https://kusoede.edu.np/mod/assign/view.php?id=75341", done: true },
    { id: "gcst-a2", module: 2, title: "Certificate/Final Page Snapshot Upload", due: "2026-09-30", time: "17:00", link: "https://kusoede.edu.np/mod/assign/view.php?id=62420", done: true },
    { id: "gcst-a3", module: 2, title: "Mind Map", due: "2026-10-16", time: "22:07", link: "https://kusoede.edu.np/mod/assign/view.php?id=57991", done:true },
    { id: "gcst-a4", module: 3, title: "Assignment Three: Record a video where you must be visible in the whole frame or side by side with your narration explaining why climate change is just an one tip of coupled changes, how we should act to minimise its negative consequences to humankind. The video must have three to four minutes of narration/video where you should be visible at least for 30 seconds; the rest you can add animations if you wish, but not extending five minutes in total. Share it through Google Drive or a YouTube link in Moodle.", link: "https://kusoede.edu.np/mod/assign/view.php?id=57992", due: "2026-11-16", time: "20:45", notify: "all", done: true },
    { id: "gcst-a5", module: 3, title: "Paper Review: Identifying Effective Climate Change Education Strategies: A Systematic Rreview of the Research", link: "https://drive.google.com/file/d/1DPC5KbReFgahpnHpoNWeUmhn8kIv9VDH/view", due: "2026-11-18", time: "17:30", notify: "all", done: true },
    { id: "gcst-a6", module: 5, title: "Assignment 5: Complete the given GIS project. Project 1 is compulsary for all. Project 2 is optional, there is some real data, and see how you can practice and learn more for yourself. | Submit on Moodle | Click here for details", link: "https://kusoede.edu.np/mod/assign/view.php?id=57994", due: "2026-12-20", time: "23:59", notify: "all", done: true }
  ],
  readings: [
    { id: "gcst-r1", module: 1, title: "Sustainable Development (1987-2005) - An Oxymoron Comes of Age", link: "https://drive.google.com/file/d/1Zmt_098z7ScZWiXegy0BZetYhoJVlrFE/view" },
    { id: "gcst-r2", module: 1, title: "Conception of time, socioeconomic development and cultural values by Hamid Yeganeh", link: "https://drive.google.com/file/d/1moSm7MmNIxu50XcTLS7_CMvPl1RXwHMx/view" },
    { id: "gcst-r3", module: 1, title: "Observed trends in Earth System behavior by WIll Steffen", link: "https://drive.google.com/file/d/1A1L__4GEhANJH9MyT5EVCfIap0kOXgnm/view" },
    { id: "gcst-r4", module: 2, title: "The Impacts of Climate Change by Trevor M. Letcher, Chapter 21 (pg. 491-499)", link: "https://drive.google.com/file/d/1vnGAH4kvY-da2qiB979t7ayhFILU5Gbs/view" },
    { id: "gcst-r5", module: 3, title: "The Age of Sustainable Development by Jefferey Sachs, Chapter 12: Climate Change (pg. 393-440)", link: "https://drive.google.com/file/d/1IgJt-QgQzjzkb-r3iKpLccWArC9s1bAM/view?usp=drive_link" },
    { id: "gcst-r6", module: 5, title: "Discover QGIS 3.x by Kurt Menke (2nd edition) (Locate Press) (pg. 15-95)", link: "https://drive.google.com/file/d/1l7POhphFiuYeBXVctm00vfIz9Gyrj1Fp/view" },
    { id: "gcst-r7", module: 4, title: "Unit: 1 - Introduction to Sustainable Development (pages 1-42); Unit 14 - Sustainable Development Goals (pages 481-505), from The Age of Sustainable Development, Jeffrey D Sachs, 2015", link: "https://drive.google.com/file/d/1IgJt-QgQzjzkb-r3iKpLccWArC9s1bAM/view" }    
  ],
  notes: [
    { id: "gcst-n1", module: 1, title: "Course Outline", link: "https://drive.google.com/file/d/1Zmt_098z7ScZWiXegy0BZetYhoJVlrFE/view" },
    { id: "gcst-n2", module: 1, title: "Lecture 1: Introduction", link: "https://docs.google.com/presentation/d/1G8k5T0TIETgO6Ckt09mLjx_xp3_yQu-o/edit?usp=drive_link&ouid=118012022294365404947&rtpof=true&sd=true" },
    { id: "gcst-n3", module: 1, title: "Lecture 2: Global Change, Natural System and Changes", link: "https://drive.google.com/file/d/1O22jSrk9sIkH2dyzajZiBIhkfJbpMeI9/view" },
    { id: "gcst-n4", module: 1, title: "Lecture 2: Global Change, Natural System and Changes (contd...)", link: "https://drive.google.com/file/d/1cvckCsOo-VMoVNzbsfN5nD0lV44qNLID/view" },
    { id: "gcst-n5", module: 2, title: "Lecture: Global Changes, Climate Change Interactions and Impacts", link: "https://docs.google.com/presentation/d/1NxaZ35ndhO7pN3wtOFLZ1_n6dZipShAJ/edit?usp=drive_link&ouid=118012022294365404947&rtpof=true&sd=true" },
    { id: "gcst-n6", module: 2, title: "Lecture: Social Impacts of Global Changes including CC", link: "https://docs.google.com/presentation/d/11OgCxSq-van5XlMprZT0X361T81XgNNm/edit?usp=drive_link&ouid=118012022294365404947&rtpof=true&sd=true" },
    { id: "gcst-n7", module: 3, title: "Getting Deeper in Climate Science", link: "https://docs.google.com/presentation/d/12Dg2tkDYfiVKn0PhrO_53kPQmrRccby2/edit?usp=drive_link&ouid=118012022294365404947&rtpof=true&sd=true" }
  ] },
{ id: "subj4", name: "EDSD 518: Sociology and Local Cosmology of Sustainable Development", assignments: [
      { id: "soc-a1", module: 1, title: "Assignment 1: Choose a topic of your interests related to human-ecology relations, and write a reflective piece of 500-800 words from the perspective of sustainability.", done: true },
      { id: "soc-a2", module: 2, title: "Write a short reflective note on the relationship between consumerism and ecology, focusing on sustainability and human responsibility.", done: true },
      { id: "soc-a3", module: 2, title: "Assignment 2: Update Assignment 1 with relevant sociological theories in 500-800 words. | For those who asked for an extension.", due: "2026-11-01", email: "sujit_phdds2025@kusoed.edu.np", notify: "all", done: true },
      { id: "soc-a4", module: 3, title: "Individual Presentation: Anurag Kafle, Asmita Parajuli, Reeya Pradhan", due: "2026-10-29", notify: "all", done: true },
      { id: "soc-a5", module: 3, title: "Individual Presentation: Anshu Pandey, Bibek Acharya", due: "2026-11-19", notify: "all", done: true },
      { id: "soc-a6", module: 3, title: "Assignment 3: Write at least 500 words on how local cosmology and wisdom tradition deepen our understanding of environmental sustainability. Use this reflection to update Assignment 2. | This is the last extension. | Send via email", due: "2026-12-03", email: "sujit_phdds2025@kusoed.edu.np", notify: "all", done: true },
      { id: "soc-a7", module: 4, title: "Reading Work for next class: WHAT ARE SOCIAL MOVEMENTS? (page 4-5 from the book in this link)", link: "https://drive.google.com/file/d/11k4vKHAzSs-EUxkZot-HVrab8fBG241p/view", due: "2026-11-26", notify: "all", done: true },
      { id: "soc-a8", module: 3, title: "Individual Presentation: Prasan Rai", due: "2026-12-03", notify: "all", done: true },
      { id: "soc-a9", module: 3, title: "Individual Presentation: Anshu Pandey, Sapana Chaudhary", due: "2026-12-10", notify: "all", done: true },
      { id: "soc-a10", module: 4, title: "Assignment 4: Develop and submit a coherent research paper on sustainable development, utilizing knowledge from sociological theories and local wisdom traditions in 3500-5000 words. | Submit by email.", due: "2027-01-02", notify: "all", done: true }
], notes: [
      { id: "soc-n1", module: 2, title: "Symbolic Interactionism", link: "https://docs.google.com/presentation/d/1DC8uugo1vI2Mg02Ry3icznllOvoA4B-K/edit" },
      { id: "soc-n2", module: 2, title: "Weber Sociological Thinking", link: "https://docs.google.com/presentation/d/1R71jjDUvF2zcivdGJxkif8lRlRR24fV2/edit" },
      { id: "soc-n3", module: 1, title: "Writings - Sociology and Local Cosmology of Sustainable Development", link: "https://docs.google.com/document/d/1T9k9rEHjt7H2g2rpdmppLCiKos3CM_XXRE56hzSHJc8/edit" }
],
  readings: [
    { id: "soc-r1", module: 1, title: "Moran, E. F. (2006). People and Nature: An introduction to human ecological relations (pp. 1-23). Blackwell Publishing.", link: "https://drive.google.com/file/d/1PQnQkBL_Wuwl1aRekmNAePffPIhc_PyD/view" },
    { id: "soc-r2", module: 1, title: "Seghezzo, L. (2009). The Five Dimensions of Sustainability. Environmental Politics, 18(4), 539-556.", link: "https://drive.google.com/file/d/1RT_dLWCxwfPTvGthlJsGqKSttr9sPPzb/view" },
    { id: "soc-r3", module: 1, title: "Billson, J. M. (2020). Sociology and the Sustainable Development Goals: Or, Do We Really Have a Role in Changing the World? Journal of Applied Social Science, 14(2), 127-144.", link: "https://drive.google.com/file/d/1vJ1mAfoxcJw55drSHFKzIE9r_uNxrLdM/view" },
    { id: "soc-r4", module: 1, title: "Passerini, E. (1998). Sustainability and sociology. American Sociologist, 29(3), 59-70.", link: "https://drive.google.com/file/d/10tGWaSdI6fseJoQdS_g6wGe_vLKYjzDq/view" },
    { id: "soc-r5", module: 2, title: "Mills, C. W. (2005). The Sociological Imagination. In R. Matson (Ed.), The Spirit of Sociology: A Reader (pp. 11-20). Pearson Education, Indian Reprint.", link: "https://drive.google.com/file/d/1M-rnqXW3_SsUIALb3Jpuo0dP7hM0rjih/view" },
    { id: "soc-r6", module: 2, title: "Giddens, A. & Sutton, P. (2016). Sociology (Chapter 5: The Environment, pp. 157-203). Polity.", link: "https://drive.google.com/file/d/1J8hYFKsCcKUBRLn-qX3cZcD7TkEcxEdw/view" },
    { id: "soc-r7", module: 2, title: "Hannigan, J. (2014). Environmental Sociology: Key perspectives and controversies. In Environmental Sociology (3rd ed., pp. 19-52). Routledge.", link: "https://drive.google.com/file/d/1W_4PKCq1WMnKmHpfGDdVDQTvPkhG1y-e/view" },
    { id: "soc-r8", module: 2, title: "Curry, T., Jiobu, R., & Schwirian, K. (2008). Sociological Analysis of Stratification and Class. In Sociology: For the Twenty First Century (5th ed., pp. 191-197). Pearson.", link: "https://drive.google.com/file/d/19lft9Yo9lVJOT_n9e2GGRhoFk2fg8Afr/view" },
    { id: "soc-r9", module: 2, title: "Baer, H. A. (2020). Climate Change and Capitalism. In S. A. H. Hosseini, J. Goodman, S. C. Motta & B. K. Gills (Eds.), The Routledge Handbook of Transformative Global Studies (pp. 312-329). Routledge.", link: "https://drive.google.com/file/d/1fUnt5VZAWxCk-D1pzHqjNkOt8_9wKY5P/view" },
    { id: "soc-r10", module: 2, title: "Marcuse, H. (2022). One-Dimensional Society. In One-Dimensional Man: Studies in the ideology of advanced industrial society (pp. 3-87). Routledge.", link: "https://drive.google.com/file/d/1v_0-33T26PgZJZ58rL851bH7uZoTo4Hx/view" },
    { id: "soc-r11", module: 2, title: "Kellner, D. (2023). Jean Baudrillard. In G. Ritzer (Ed.), The Blackwell Companion to Major Contemporary Social Theorists (pp. 310-332). Blackwell Publishing.", link: "https://drive.google.com/file/d/1nw1JMxnWwZYy5bL4zZqc6OKjIvTjv1q2/view" },
    { id: "soc-r12", module: 2, title: "Ritzer, G. (2010). Sociological Theory (8th ed.). McGraw Hill.", link: "https://drive.google.com/file/d/1mCNxJBV_CMK9lfVbwMpVPxlpPVyOiH0h/view" },
    { id: "soc-r13", module: 3, title: "Kaza, S. (2010). How much is enough?: Buddhist perspectives on consumerism. In R. K. Payne (Ed.), How much is enough? Buddhism, consumerism, and the human environment (pp. 39-57). Wisdom Publications.", link: "https://drive.google.com/file/d/1ZwAAq1JxgtJ3epzI6ww4Gdlrzq7SX8rg/view" },
    { id: "soc-r14", module: 3, title: "Whyte, K. (2017). What do Indigenous knowledge do for Indigenous peoples? In M. K. Nelson & D. Shilling (Eds.), Keepers of the Green World: Traditional Ecological Knowledge and Sustainability (Forthcoming). SSRN-Elsevier.", link: "https://drive.google.com/file/d/1lM22IZgaH7LO6m9oj1U0_A4DODeZclw8/view" },
    { id: "soc-r15", module: 3, title: "Whyte, K. P. (2020). Indigenous realism and climate change. In M. Gabriel & K. Illingworth (Eds.), Climate Realism (pp. 69-81). Routledge.", link: "https://drive.google.com/file/d/1DV84isXRlGFCoFAz4bFm3XaqHQXzOypx/view" },
    { id: "soc-r16", module: 3, title: "Acharya, K. K., & Zafarullah, H. (2017). Service delivery and development at the grassroots: The evolution and contribution of community-based organisations in Nepal. Asia Pacific Journal of Public Administration, 39(4), 276-286.", link: "https://drive.google.com/file/d/1L34ypsWtzlP9AZyjxKZW5LT0g6-aMLyW/view" },
    { id: "soc-r17", module: 3, title: "Sharma, S., Bajracharya, R., & Sitaula, B. (2009). Indigenous technology knowledge in Nepal: A review. Indian Journal of Traditional Knowledge, 8(4), 569-576.", link: "https://drive.google.com/file/d/10ARg8b3YyU11eUn3z7dvOHBDwFbtek3h/view" },
    { id: "soc-r18", module: 3, title: "Magni, G. (2017). Indigenous knowledge and implications for the sustainable development agenda. European Journal of Education, 52(4), 437-447.", link: "https://drive.google.com/file/d/1rGqcuNgIhM-WKyvn3LQtWjfI_On5kkCL/view" },
    { id: "soc-r19", module: 4, title: "Environmental Sustainability in Transatlantic Perspective (Edited by Manuela Achilles, Dana Elzey) (2013)", link: "https://drive.google.com/file/d/1HjMslZnUZTd5DQMTT8L_Ik5_RwjQxf_3/view" },
    { id: "soc-r20", module: 4, title: "Environmental Justice in Nepal - Origins, Struggles, and Prospects (Edited by Jonathan K London, Jagannath Adhikari, and Thomas Robertson) (2025)", link: "https://drive.google.com/file/d/19TrCM6uYdlHHkoQaH6CJPG23DOmASTfJ/view" }    
  ] },
  { id: "subj5", name: "EDSD 508: Theory and Practice in Education", assignments: [
    { id: "tpe-a2", module: 1, title: "Journal 1: Reflective Writing (Part 1 and 2) | This is the FINAL-EST deadline | Submit on Moodle", link: "https://kusoede.edu.np/mod/assign/view.php?id=43093", due: "2026-11-22", notify: "all", done: true },
    { id: "tpe-a3", module: 1, title: "Individual Presentation: Rohit", due: "2026-12-04", notify: "all", done: true },
    { id: "tpe-a4", module: 1, title: "Individual Presentation: Asmita Parajuli, Bibek Koirala, Bimal BK, Reeya Pradhan, Sapana Chaudhary", due: "2026-12-18", notify: "all", done: true },    
    { id: "tpe-a5", module: 4, title: "End Semester Assessment", text: "Reflecting on your educational journey, philosophical and theoretical insights gained, and the exploration of education's role in sustainability during the course,\n\n- reflect briefly on your initial expectations of the course and what you anticipated learning regarding education's role in sustainability. (250-300 words)\n\n- summarise on the journey throughout this module and highlight how the discussions and readings have influenced your ways of thinking and perception of education's role in advancing sustainable development. How this learning journey has impacted your worldview and shaped your approach to integrating sustainability into your personal and professional practices. (600-700 words)\n\n- analyse how you can apply these understandings to innovate within your personal-professional sphere to make your practices more sustainable and/or to address educational development, social injustices, environmental challenges, and economic sustainability in your community. (800-1000 words)\n\nWhile responding to these questions, try providing concrete examples drawn from your personal-professional experiences and refer to at least 5-6 scholarly sources (key reading materials and/or your readings) to enrich and support your reflections.\n\nPlease include a references section at the end of your paper, listing all cited sources.", link: "https://kusoede.edu.np/mod/assign/view.php?id=49974", due: "2027-01-19", time: "23:59" },
    { id: "tpe-a6", module: 1, title: "5 Paper Reflections", text: "Click on the title to access the list of all papers.\n\nLink to the reflection template here:\nhttps://docs.google.com/document/d/1WsjgnW8nTOkoTXtQVaYZsThj1Dn3RKHE/edit", link: "https://docs.google.com/spreadsheets/u/1/d/1IQ6pBiIIifTz6LG0RerQAzwuWTOQnnh_/edit", due: "2027-01-03", time: "23:59" }
  ], readings: [
    { id: "tpe-r1", module: 1, title: "Dewey, J. (1938). Experience and Education. Kappa Delta Pi.", link: "https://drive.google.com/file/d/12eonJ5Fn4MzYIu2QHdBoElxk9ry9y72N/view" },
    { id: "tpe-r2", module: 1, title: "Freire, P. (1970). Pedagogy of the Oppressed (30th anniversary ed.). Continuum.", link: "https://drive.google.com/file/d/1IXirxggMQSngh7blwSuG5MOFpv4IeVyU/view" },
    { id: "tpe-r3", module: 1, title: "Schön, D. A. (1983). The Reflective Practitioner: How Professionals Think in Action. Basic Books.", link: "https://drive.google.com/file/d/1L0fGI02_fTisTnCCLR7_5h3LqTmFe8mz/view" },
    { id: "tpe-r4", module: 1, title: "RSA ANIMATE: Changing Education Paradigms. (2010, October 14). YouTube.", link: "https://www.youtube.com/watch?v=zDZFcDGpL4" },
    { id: "tpe-r5", module: 1, title: "Three Domains of Learning - Cognitive, Affective and Psychomotor", link: "https://drive.google.com/file/d/1W_ay61iOVZebWQLhjNpg3VZzJPwtBPlW/view" },
    { id: "tpe-r6", module: 1, title: "Taylor Constructivism", link: "https://drive.google.com/file/d/1E6M0BkE9X7DjYmjarzUcpKEaNObkUSFy/view" },
    { id: "tpe-r7", module: 1, title: "Transforming MENtalities -  gender equality and masculinities in India", link: "https://drive.google.com/file/d/1-xR0GbYVuosOdcjwak7dbht66zUWbVgo/view" },
    { id: "tpe-r8", module: 1, title: "Cracking the code - girls' and women's education in science, technology, engineering and mathematics (STEM)", link: "https://drive.google.com/file/d/1gTctW3F7rhI1WZin9AYTIOIXM-iHZpXw/view" },
    { id: "tpe-r9", module: 1, title: "Rethinking Quality Science Education for Climate Action: Transdisciplinary Education for Transformative Learning and Engagement", link: "https://drive.google.com/file/d/1bkTqUaaXqr2WA3adacTqQJgvJ6Du5tF9/view" },
    { id: "tpe-r10", module: 1, title: "Transformative learning theory: a neurobiological perspective of the role of emotions and unconscious ways of knowing", link: "https://drive.google.com/file/d/1bO-QZNQBpWDn-z-0boLCNimbnCQRwM-I/view" }    
  ], notes: [
    { id: "tpe-n1", module: 1, title: "Week 1 Presentation", link: "https://docs.google.com/presentation/d/1yNDxNlI9RE-5JKFtpVx5oFsi4a07Aepm/edit" },
    { id: "tpe-n2", module: 1, title: "Week 3 Presentation", link: "https://docs.google.com/presentation/d/1FwTdGEsH8BVr_cmCBJ_IlxHyQvW3mrVS/edit" },
    { id: "tpe-n3", module: 1, title: "Week 4-8 Presentation", link: "https://docs.google.com/presentation/d/1H2p4Vb3aJGZ7O8yTicqNSIlG6kaIM76E/edit" },
    { id: "tpe-n4", module: 1, title: "Week 9 Presentation - Reflective Writing", link: "https://docs.google.com/presentation/d/1faeNqJCZ5-OP4dCli5echjBxT9xqohxz/edit" },
    { id: "tpe-n5", module: 1, title: "Week 10 Presentation - Education and Sustainable Development", link: "https://docs.google.com/presentation/d/1iBo5mZ-evJC4XqpVuw42HHBN7sVy8QSh/edit" },
    { id: "tpe-n6", module: 1, title: "Week 10 ESD Lens Review Tool (Mapping Issues)", link: "https://docs.google.com/spreadsheets/d/1kdBB4poENQvlc2z3XGYnvfIFx96vPkeU/edit" },    
    { id: "tpe-n7", module: 1, title: "List of Academic Papers for Discussion", link: "https://docs.google.com/spreadsheets/d/1IQ6pBiIIifTz6LG0RerQAzwuWTOQnnh_/edit" },
    { id: "tpe-n8", module: 1, title: "Paper Reflection template", link: "https://docs.google.com/document/d/1WsjgnW8nTOkoTXtQVaYZsThj1Dn3RKHE/edit" }    
  ] }
];
const GENERAL = [
  { id: "gen-a1", title: "Writing Task. URGENT! Tuesday Deadline.", due: "2026-10-06" },
  { id: "gen-a2", title: "Exam Registration Form Submission. Deadline today.", due: "2026-10-07" }
];
const NOTICES = [
  { id: "n1", date: "2026-10-24", title: "Regular online class resumes", text: "Regular online class resumes from Tuesday, October 27.", on: "2026-10-27" },
  { id: "n2", date: "2026-10-24", title: "Physical classes: Nov 2-6", text: "Physical classes will be held from Monday, Nov 2 to Friday, Nov 6.\nSession 1: 10:00 am - 12:30 pm\nBreak: 12:30 pm - 1:30 pm\nSession 2: 1:30 pm - 4:00 pm", on: "2026-11-02", until: "2026-11-06", link: "https://docs.google.com/spreadsheets/d/1fGV9O6pGidDKvVu4W3HHls-7v8XAxobK/edit" },
  { id: "n3", title: "Exam Routine - Semester I", text: "EDSD 510: Ecology and Environment - Jan 4, 5\nEDSD 512: Fundamentals of Sustainable Development - Jan 6, 7\nEDSD 517: Global Change and Sustainable Technology - Jan 10, 11\nEDSD 518: Sociology and Local Cosmology in Sustainable Development - Jan 12, 13\nEDUC 508: Theory and Practice in Education - Jan 18, 19", date: "2026-12-25", until: "2027-01-19", pin: true, urgent: true }
];
const MODULE_COUNT = 5;
const PICTURES_URL = "https://script.google.com/a/macros/kusoed.edu.np/s/AKfycby3BDeeO7D6uA3xtPrV_taEdqGaWS2vmJbaMYa8kDYiM8_kbUscvylGvCvYn3aYmPX1/exec";
// Removed ids (never reused): tpe-a1
