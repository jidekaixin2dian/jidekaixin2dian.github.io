// Sunset on the Huangpu. Run node scripts/shanghai.mjs to regenerate the poster.
import {writeFileSync} from 'node:fs';
let seed = 1327;
const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const repeat = (n,fn) => Array.from({length:n},(_,i)=>fn(i)).join('');
const grad = (id,colors,type='y',params='') => {
 const tag = type==='r'?'radialGradient':'linearGradient';
 const v = type==='y'?'x2="0" y2="1"':type==='x'?'x2="1" y2="0"':'';
 return `<${tag} id="${id}" ${v} ${params}>`+colors.map(([at,c,a=1])=>`<stop offset="${at}" stop-color="#${c}"${a!==1?' stop-opacity="'+a+'"':''}/>`).join('')+`</${tag}>`;
};
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" width="1000" height="1000">
<defs>
${grad('sky',[[0,'ffeada'],[.29,'ffdcc0'],[.54,'ffa279'],[.82,'ff765c'],[1,'e15360']])}
${grad('dusk',[[0,'ffffbf'],[.36,'ffe194',.95],[.72,'ffb272',.45],[1,'ff9c79',0]],'r')}
${grad('sun',[[.2,'fffdea'],[.72,'fff5c7'],[1,'ffd787']])}
${grad('horizon',[[0,'f08065'],[1,'ff9872']])}
${grad('cloud',[[0,'fff2c5',0],[.5,'fff2cd',.85],[1,'fff3c4',0]],'x')}
${grad('mid',[[0,'bd4e61'],[1,'f98070']])}
${grad('plum',[[0,'693360'],[.7,'913867'],[1,'be4a68']])}
${grad('tower',[[0,'fe8e51'],[.18,'f16958'],[.57,'b13f66'],[1,'542954']],'x')}
${grad('glass',[[0,'9d395e'],[.36,'7c3063'],[1,'572457']],'x')}
${grad('pearl',[[0,'fff7ab'],[.25,'ffb258'],[.55,'fe6750'],[.86,'bb3560'],[1,'612458']],'r','cx=".03" cy=".3" r=".88"')}
${grad('river',[[0,'ec4869'],[.14,'f77b6b'],[.38,'bc4d73'],[.68,'6e3567'],[1,'241840']])}
${grad('light',[[0,'fffbc5',0],[.21,'ff9953',.32],[.48,'ffca64',.8],[.71,'ff615c',.4],[1,'ff6971',0]],'x')}
${grad('shine',[[0,'fff8bf',0],[.5,'fff8b5'],[1,'fff8bf',0]],'x')}
${grad('bank',[[0,'512050'],[.55,'55224d'],[1,'341c48']])}
${grad('wings',[[0,'48244d'],[1,'a94b5a']],'x')}
<pattern id="ribs" width="25" height="7" patternUnits="userSpaceOnUse"><path d="M0 0H25" stroke="#ffcc92" stroke-opacity=".45" stroke-width="1.8"/></pattern>
<pattern id="facade" width="10" height="8" patternUnits="userSpaceOnUse"><path d="M0 0h7v6H0z" fill="#fc987c" opacity=".24"/></pattern>
<pattern id="grid" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M0 0 12 12M0 12 12 0" stroke="#ffce85" stroke-width=".9" opacity=".62"/></pattern>
<pattern id="arc" width="16" height="48" patternUnits="userSpaceOnUse"><path d="M0 0h16v48H0z" fill="#ed735d"/><path d="M2 48V12a6 7 0 1 1 12 0v36" fill="#65264d"/><path d="M3 48V12a5 6 0 0 1 5-6v42" fill="#a93e55"/></pattern>
<path id="gull" d="M-30-7Q-11-10 1 0Q11-10 24-9Q10-5 1 5Q-14-5-30-7Z" fill="url(#wings)"/>
<g id="ball">
<circle r="50" fill="url(#pearl)"/><circle r="49" fill="url(#grid)"/>
<path fill="#56234c" d="M-50 1Q0-8 50 1L49 8Q0 1-49 8Z M-45 20Q0 14 45 20L43 24Q0 19-43 24Z"/>
<path d="M-50 2Q-4-6 39 0 M-46 20Q-10 14 30 18" stroke="#fff598" fill="none" stroke-width="2"/>
</g>
</defs>
<path fill="url(#sky)" d="M0 0H1000V746H0Z"/>
<ellipse fill="url(#dusk)" cx="347" cy="564" rx="573" ry="417"/>
<circle fill="url(#sun)" cx="347" cy="555" r="166"/>
<g fill="url(#cloud)">
<path d="M-200 419Q20 398 75 413Q130 403 250 422H-200ZM461 503Q694 473 829 488L1140 470V502ZM650 410L1030 367V380ZM-110 475Q137 451 191 473L457 481ZM26 350Q202 344 319 355ZM718 568L1112 526V561Z"/>
</g>
<path d="M0 443 294 439 0 454M0 500 391 506 0 511M1000 422 840 449 1000 439M1000 452 531 496 1000 465M1000 558 568 570 1000 564" fill="#fff4bd" opacity=".43"/>
<use href="#gull" transform="translate(896 337) rotate(14) scale(.42)"/>
<use href="#gull" transform="translate(855 361) rotate(-11) scale(.28)"/>
<path d="M70 391 164 385 325 387 184 392ZM712 439 1000 386V401ZM46 484 226 482 161 488ZM0 395 91 394 0 401Z" fill="#ffe1b3" opacity=".55"/>
<!-- The far bank recedes into apricot haze. -->
<path d="M0 743V543${repeat(60,i=>{
 const w=i*17,y=Math.round(570+48*random()-42*Math.cos(i/7));
 return 'H'+w+'V'+y+'h8v6h8v-6';
})}V743Z" fill="url(#horizon)" opacity=".62"/>
<path fill="url(#mid)" opacity=".83" d="M0 747V535L42 525V613H78V578L113 561 136 582V627H183V601H206V571H231V599H254V647H295V572H307V560H319V572H329V682H355V635H378V590L404 561 420 572V625H445V561H477V600H517V497L549 472 568 492V586H607V520H720V574H786V479H806V466H818V480H839V573H861V514Q884 476 907 494V591H922V427L956 417 985 459V540H1000V747Z"/>
<path fill="url(#ribs)" d="M517 497 549 472 568 492V579H517ZM861 514Q884 476 907 494V594H861Z M922 427L956 417 985 459V544H922ZM378 590L404 561 420 572V652H378Z"/>
<path d="M543 473V569 M924 430V579 M956 420V577M273 616V668 M278 616V668 M284 616V668" stroke="#ffbf78" stroke-width="2" opacity=".72"/>
<!-- World Financial Center. -->
<path fill="url(#glass)" fill-rule="evenodd" d="M718 700 737 404 796 396 809 700ZM746 415 754 450 783 446 790 408Z"/>
<path fill="#ff9467" d="M737 404 796 396 753 409 771 696H715Z"/>
<path fill="#d14c5d" d="M737 404 751 409 767 701H716Z"/>
<path fill="#ffa367" d="M753 453 784 448 782 456 770 524Z"/>
<path fill="url(#ribs)" d="M735 454 752 453 767 699H720ZM786 445 795 405 806 672H770Z"/>
<!-- Twisting crown of Shanghai Tower, illuminated on the river side. -->
<path fill="url(#plum)" d="M615 704Q659 455 645 337Q672 295 716 305Q706 514 742 704Z"/>
<path fill="url(#tower)" d="M615 704Q659 455 645 337Q683 300 716 305C678 379 664 599 699 704Z"/>
<path fill="#492553" d="M645 337Q670 290 716 305Q679 303 645 337Z"/><path d="M645 337Q657 484 617 691" fill="none" stroke="#fff39e" stroke-width="3"/>
<path d="M650 337Q677 311 711 308 M645 370Q684 340 714 344 M647 409Q675 384 712 383 M645 453Q676 427 715 427M641 502Q678 476 717 475 M636 554Q682 526 721 527 M628 612Q681 580 724 586" fill="none" stroke="#ff9268" stroke-width="2"/>
<path d="M652 334Q661 498 623 670 M660 326Q648 516 650 680M674 318Q636 523 676 685M690 311Q636 466 695 713" fill="none" stroke="#ffc476" opacity=".56"/>
<path d="M611 684Q653 408 645 337Q682 295 716 305" fill="none" stroke="#ffcf75" stroke-width="3"/>
<!-- Jin Mao pagoda. -->
<path fill="#562755" d="M574 588V498H580V476H586V457H590V428H594V389H597V428H600V457H606V476H613V498H618V588Z"/>
${repeat(10,i=>{
 let y=454+10*i+i*i*1.1,w=7+3.3*i;
 return `<path d="M${595-w} ${y}l${w} -7 ${w} 7v43h-${w*2}Z" fill="#5f2558"/><path d="M${595-w} ${y}l${w} -7v40h-${w}Z" fill="#e9625c"/><path d="M${595-w} ${y}l${w} -7 ${w} 7" fill="none" stroke="#ffb168" stroke-width="2"/>`;
})}
<!-- Oriental Pearl. -->
<g transform="translate(466)">
<path fill="#772951" d="M-2 434V370H-1V302H1V370H2V434ZM-4 391H4V455H-4Z"/>
<path fill="#d54d57" d="M-2 338H2V387H-2ZM-6 389H6V425H-6Z"/>
<path fill="#fff8be" d="M-3 353H3V361H-3ZM-4 376H4V384H-4Z"/>
<path stroke="#602350" stroke-width="8" d="M-10 440V675M10 440V675M0 431V680"/>
<path stroke="#e45b54" stroke-width="3" d="M-13 440V644M-3 434V650M7 434V650"/>
<path fill="#8a2953" d="M-10 613H10L70 718H51L0 640-51 718H-70Z"/>
<path fill="#e95a4e" d="M-10 613 0 630-60 718H-70ZM10 613 68 717H60Z"/>
<use href="#ball" transform="translate(0 425) scale(.23)"/>
<use href="#ball" transform="translate(0 487) scale(.67)"/>
${repeat(5,i=>`<use href="#ball" transform="translate(0 ${530+13*i}) scale(.13)"/>`)}
<path d="M-8 645 8 645 8 714H-8Z" fill="#a13456"/><path d="M-8 645V710" stroke="#ff995c" stroke-width="2"/>
<use href="#ball" transform="translate(0 631) scale(.86)"/>
</g>
<path fill="url(#glass)" d="M516 727V571Q536 549 558 564L567 697H585V650H610V591L641 570 663 591V633H692V614H727V580L768 542 793 552V619H806V589L855 570V507H891V541L955 535V489H1000V734Z"/>
<path fill="#be4763" d="M516 571Q531 555 544 561V696H516ZM610 591 641 570V675H610ZM727 580 768 542V670H727ZM806 589 855 570V660H806ZM891 541 955 535V670H891Z"/>
<path fill="url(#facade)" d="M610 591 641 570 663 591V677H610ZM727 580 768 542 793 552V678H727ZM806 589 855 570V660H806ZM891 541 955 535V670H891Z"/>
<path fill="url(#plum)" d="M0 741V583H69V639H138V616H189V672H249V628H263V614H299V699H314V665H339V667H349V623Q380 613 402 663V682H421V710H483V697H541V682H560V658H584V622Q622 603 634 623V660H660V634H678V611H695V591H713V692H741V644H770V634H841V641H883V682H894V571H934V665H969V586H1000V741Z"/>
<path fill="url(#ribs)" d="M263 614H299V689H263ZM349 623Q380 613 402 663V701H349ZM584 622Q622 603 634 623V689H584ZM770 634H841V686H770ZM894 571H934V700H894Z"/>
<path fill="none" stroke="#ff9e60" stroke-width="3" d="M352 626Q373 619 390 654M512 572Q520 560 540 560M587 623Q617 605 634 623M774 638H830M737 574V632M809 595V633"/>
<path fill="#5a2654" d="M196 745V724Q217 685 265 701Q301 686 337 705Q366 689 396 709Q446 700 491 711Q523 679 537 698Q593 669 623 692Q651 667 715 690Q764 639 813 683Q894 673 914 697Q971 641 1000 697V748Z"/>
${repeat(6,k=>`<path fill="#522452" d="M${338+k*116} ${722-k*5}${repeat(11,i=>' q5-'+Math.floor(7+random()*10)+' 14 -'+Math.floor(random()*4)+'q5 -2 8 1')}v38h-245z"/>`)}
<path fill="url(#bank)" d="M0 748V715Q478 744 1000 696V750Z"/>
<path fill="#ff9952" d="M0 728Q555 757 1000 703V707Q555 756 0 732Z"/>
<path d="M0 723Q546 751 1000 701" stroke="#ffe693" stroke-dasharray="4 3 12 6" stroke-width="3" fill="none"/>
<!-- Light streaks and broken reflections. -->
<path d="M0 741Q465 756 1000 721V1000H0Z" fill="url(#river)"/>
<path d="M0 741 21 855 140 838 182 861 211 801 257 810 308 741Z" fill="#8f2f65" opacity=".3"/>
<path d="M444 750 454 819 468 845 476 816 486 749M516 745 547 844 562 806 570 881 583 746M593 747 619 855 636 792 651 942 680 917 699 872 722 915 752 864 778 920 809 891 824 948 857 862 938 915 982 855 1000 936V721Z" fill="#621f56" opacity=".25"/>
<path d="M-285 746H1020V1000H-285Z" fill="url(#light)" opacity=".55"/>
<path d="M98 746H593V1000H98Z" fill="url(#shine)" opacity=".77"/>
${repeat(4,i=>{
 let color = ['66255c','fc8272','ffd772','fff5bf'][i];
 return `<path fill="#${color}" opacity="${[.44,.74,.92,.99][i]}" d="` + repeat([115,130,103,84][i],()=>{
 const t=random(), y=Math.round(748+t*253), x=Math.round((i<2?random()*1000:343+(random()-.5)*(.74*t+.43)*(i===2?337:153))),w=Math.round(5+(25+116*t)*random()),h=Math.round(.7+random()*(1+t*4));
 return `M${x} ${y}l${Math.round(w*.56)} -${h} ${Math.round(w*.68)} ${Math.floor(h*.8)}-${Math.floor(w*.72)} ${Math.ceil(h*.3)}Z`;
 })+'"/>';
})}
<!-- Customs House clock and colonnades of the Bund. -->\n<path fill="#512050" d="M0 570H68V761H0Z"/><g transform="translate(46)">
<path fill="url(#bank)" d="M0 745V543H49V514H63V497H86V460H90V497H105V513H121V541H140V657H169V646H193V672H216V653H252V692H302V707H327V738V746Z"/>
<path fill="#b93f56" d="M81 544H140V657H81ZM0 653H159V741H0ZM165 675H219V739H165ZM223 690H278V738H223ZM284 705H307V741H284Z"/>
<path fill="#ff9555" d="M92 541H147V549H92ZM117 556H130V601H117ZM98 555H104V601H98ZM104 515H119V529H104ZM78 514V500H104V514Z"/>
<path fill="#eb6751" d="M21 606H158V616H21ZM24 635H158V643H24ZM11 653H157V658H11ZM159 675H221V680H159ZM223 694H281V699H223Z"/>
<path fill="url(#arc)" d="M0 668H157V723H0ZM160 690H219V721H160ZM224 706H277V723H224Z"/>
<path fill="#6c264c" d="M-63 531H21V568H53V604H99V719H-63Z"/>
<circle cx="79" cy="574" r="22" fill="#ffbb61"/><circle cx="79" cy="574" r="18" fill="#fff5af"/>
<path fill="#b64458" d="M-39 566H11V575H-39ZM-39 607H52V614H-39ZM-39 636H94V643H-39Z"/>
<path d="M-39 595H12M-39 625H48M-39 661H90" stroke="#e96955" stroke-width="12" stroke-dasharray="5 8"/>
<path d="M79 561V574L88 580" fill="none" stroke="#a1464c" stroke-width="3"/>
</g>\n<path fill="#391d47" d="M0 693Q7 678 20 684Q32 663 53 691Q70 684 73 710Q89 696 110 716T135 718Q150 689 169 705Q183 697 199 726Q214 713 242 722Q249 715 268 724L381 738 374 753 0 800Z"/>
<path d="M0 767 379 743" stroke="#ec745b" stroke-width="3" stroke-dasharray="11 7 8 6 3 4"/>
<path d="M0 776 375 748" stroke="#ffb769" stroke-width="2"/>
<path d="M160 786 380 753 112 796M43 784 314 763 128 786M0 820 159 793 13 828" fill="#622460" opacity=".73"/>
<path fill="#ffebae" d="M145 814 287 808 372 814 222 815ZM363 774 458 769 541 776 474 774ZM242 850 289 842 347 846ZM298 787 371 783 442 786ZM164 896 310 884 415 887 270 892ZM395 960 604 950 489 959Z"/>
<!-- Riverside balustrade. -->
<path fill="#261736" d="M0 885 606 1000H0Z"/>
<path d="M0 849 770 1000M0 872 652 1000M0 903 521 1000" stroke="#201633" stroke-width="7"/>
<path d="M0 844 796 1000" stroke="#f99362" stroke-width="2"/>
${repeat(9,i=>`<path fill="#1e1533" d="M${31+i*87} ${843+i*17}h10v160H${31+i*87}Z"/>`)}
<path fill="#251537" d="M1000 967Q968 943 947 969Q927 961 898 983L827 1000H1000Z"/>
</svg>`;
writeFileSync(new URL('../images/shanghai.svg', import.meta.url),svg);
// The nearer birds cross the sun. The smaller pair stays high over the far bank.
const gulls = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" width="1000" height="1000">
<g fill="#63274b">
<path d="M236 478Q249 471 265 475Q274 459 291 457Q277 463 269 479L273 480L265 481Q253 475 236 478Z"/>
<path d="M174 434Q184 434 193 444Q202 439 213 444Q200 442 193 449Q185 439 174 434Z"/>
<path d="M111 442Q118 437 125 438Q129 431 138 430Q130 434 127 441Q119 439 111 442Z"/>
<path d="M295 427Q302 427 308 431Q316 423 326 424Q318 425 309 435Q302 430 295 427Z"/>
</g></svg>`;
writeFileSync(new URL('../images/river-gulls.svg', import.meta.url),gulls);
// Keep the highlights below the quay, inside the line of reflected sunlight.
const glints = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" width="1000" height="1000">
<g fill="#fffce0">
<path d="M341 770L390 766 468 770 394 771ZM293 786L341 782 370 785ZM377 790L419 786 476 788ZM247 810L310 806 379 809 304 811ZM326 826L405 821 474 824 409 826ZM208 844L300 838 344 841 280 844ZM305 858L394 852 446 856 380 858ZM247 882L349 876 427 879 335 882ZM331 902L433 897 515 900 410 902ZM411 925L494 920 545 923Z"/>
<path opacity=".8" d="M260 803L269 800 286 802ZM431 812L467 808 509 810ZM221 829L244 826 269 827ZM352 836L386 832 410 834ZM281 863L307 860 332 862ZM420 874L463 871 483 873ZM353 890L393 886 437 888ZM515 939L554 934 613 937Z"/>
</g></svg>`;
writeFileSync(new URL('../images/river-glints.svg', import.meta.url),glints);
const ferry = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" width="1000" height="1000">
<!-- An evening ferry and its wake. -->
<defs>
${grad('foam',[[0,'fff6b9'],[.33,'ffda89'],[.77,'ff9e6b',.62],[1,'ff956f',0]],'x')}
</defs>
<path fill="url(#foam)" d="M631 866Q721 862 820 856L768 862 988 855 754 868 903 871 738 874 816 882 1000 899 746 883 892 903Q761 889 636 875Z"/>
<path fill="#ffb26b" d="M454 884 771 894 679 885 541 881ZM407 878 632 881 552 875ZM742 884 842 897 791 892ZM828 866 906 863 883 866Z"/>
<path fill="#fff2ae" d="M647 870L674 862 672 867 711 865 697 869 766 870 698 874 758 881 673 876 627 875ZM742 865L794 861 775 865ZM774 883L831 887 802 887Z"/>
<g fill="#35183f">
<path d="M392 840 465 848 667 848 655 872H438Q410 864 392 840ZM460 839V817H641V857H460Z"/>
<path d="M479 824 489 798H592L611 817H623V846ZM520 804V787H527V803ZM554 805V782H572V806Z"/>
<path d="M429 849V836H452V852M645 847V834H667V854Z"/>
<path d="M442 817H651M479 798H601M590 794V769M513 799V752M503 770H526M580 783H604M523 806H539" fill="none" stroke="#38183d" stroke-width="4"/>
<path d="M461 817 513 763 570 804 589 780 651 840M446 852 447 829H666M451 835H658M453 797H615V816M455 803H481" fill="none" stroke="#38183d" stroke-width="2"/>
<path d="M510 752Q500 750 483 746L491 755 485 759Q499 759 510 763Z" fill="#e63647"/>
<path d="M444 816H562M480 796H545M513 753V767M398 842L464 850H547" fill="none" stroke="#ffb46b" stroke-width="2.5"/>
<path d="M403 846 464 853H665M472 839H604" fill="none" stroke="#ba5061" stroke-width="3"/>
<path d="M487 809H594M465 827H638" stroke="#ffe19a" stroke-width="10" stroke-dasharray="11 3 5 3"/>
<path d="M487 809H520M466 827H520M590 827H611" stroke="#fffae2" stroke-width="9" stroke-dasharray="11 3 5 3"/>
<circle cx="590" cy="769" r="3" fill="#fffbd7"/>
<path d="M438 870H647L650 865H428Z" fill="#ee674c"/>
</g>
<path d="M365 864L405 864 395 855 421 863 416 857 438 868 490 872 467 875 413 872ZM608 875 651 866 675 872Z" fill="#fff0b1"/>
<path fill="#411944" opacity=".71" d="M441 875H661L640 883H535L603 897 464 886 523 883Z M473 899 650 894 588 905 474 904Z M508 910 612 909 585 915Z"/>
<path d="M475 889L500 888 515 890 487 892ZM550 895L586 893 601 896ZM505 904L553 902 530 906ZM615 885L661 883 644 887Z" fill="#ffc279" opacity=".8"/>
</svg>`;
writeFileSync(new URL('../images/ferry.svg', import.meta.url),ferry);
