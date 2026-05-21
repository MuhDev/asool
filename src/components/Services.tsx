"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  Layers,
  Sparkles,
  Printer,
  Flag,
  Shirt,
  Gift,
  Award,
  PenTool,
  X,
  ChevronLeft,
  ChevronRight,
  Eye,
} from "lucide-react";

interface Service {
  id: string;
  icon: React.ElementType;
  title: string;
  description: string;
  gradient: string;
  images: string[];
}

const services: Service[] = [
  {
    id: "acrylic",
    icon: Layers,
    title: "لوحات ومجسمات الأكريليك",
    description:
      "تصميم وتصنيع اللوحات الإرشادية والمجسمات الجمالية والحروف المضيئة من الأكريليك الفاخر بأحدث تقنيات القص والتشكيل.",
    gradient: "from-pink-500 to-rose-500", // Logo Pink
    images: [
      "https://lh3.googleusercontent.com/sitesv/AA5AbUASg25zauCCNnDGpCm5T3cql0zotrHtIS8tfxG9D3zn8g3H2bBT2qTdpa37VRdSJkl0pYIdoYcsVGGH0rW4v_3yGAK1oTfr6I07Bx2YpEg7_ykuydOCg-iu5mTMKiU-H_I58FtnGaTHysdt-pdNeyrDEsXcx5NQqX6LXwPwqQKjSbDP7Iby0vWkZ1Oh8PKlJlCWnH6alum-k8FBGQ9k73Q0j9-o_T_ptY0VXoM=w1280",
      "https://lh3.googleusercontent.com/sitesv/AA5AbUCvaolG5CXSd7WDo6StMa7gsCOJND0NrBb4GmIXD0oQupPmK6OFRYiYbKHwPoyLKSTwB6mvwvFMY-BdEHsB9ve4o4dyji_JeAGbZ21gcBbry5aBoB5lAv4Nr3Ea8wc22ww6xCf3jmY6x8F3S1womTztemUbmvENcTkSI1OpKd4ifPzc6auJQF4-r_c=w1280",
      "https://lh3.googleusercontent.com/sitesv/AA5AbUBL1bTCARwoSrlYphawbridqMXOW0JTMLeRrabnf0iC8ENpTJe5TN0XldOSGbvpY7_NZiJHGSUiFshCOFN1Pkbu5lm0jMUuYsv5xVDAWljPW2oQsJjIF_ienbyiXqNfaHgwxJ2w9ALDBnE5VbFfVEMrzzg3XgHWq3lp3xNc00VkfEDh15RaNX11=w1280"
    ],
  },
  {
    id: "stickers",
    icon: Sparkles,
    title: "استيكرات وملصقات دعائية",
    description:
      "طباعة وقص ملصقات الفينيل والاستيكرات الدعائية بكافة المقاسات والأشكال ومقاومة عالية للظروف الجوية للسيارات والمحلات.",
    gradient: "from-cyan-500 to-blue-500", // Logo Cyan
    images: [
      "https://lh3.googleusercontent.com/sitesv/AA5AbUDlKAx8Pfurg2212cF6JA5pHE11VuLyTILmWAXjigJJatdVzjLoz8QE6f6wdUbCq9deWa2y8YEMeiZodWRygWcMu_AybfWb-1IKhKOp7ImO7owPdCN0h6XpMnHb015K6Y_i3a6kkGCbINju5Z0chhfcZCmOHvh1jLvqY4txVziXmkwWobQ8_oXzUKplP-q0cL50-lznK5fUSmCGxUo5MotPAym_wKG9mMGagT4=w1280",
      "https://lh3.googleusercontent.com/sitesv/AA5AbUBpd2kmIbadgLDZYo70c1IHjs2ggi4lFCE6Iehj0FM1u_0BZYSD0vqKF-b0ia5FnLUbCzW5jSRYKHDBTFrt4a1ga0w2QjBtcjNPqvjBmMalvAxevbfZiig-g3U7Uy6JH5xMShQ6ZMtMLKoybCta18Qo6E3pnj1FxYoMANVtaS4wlsyd2768n1PwnZq8y3fXOQO6QObjMD9BeT1kF52MtLATRz2lT830hJhN=w1280",
      "https://lh3.googleusercontent.com/sitesv/AA5AbUA5IlwUNo0e3OiXvjD0zxkI0eGDQIoPOYCqZGP-pShLPrjGflOzsixVmsH_DVJHF1mml6nRhjuyuz1vS73DB9kZnjK9p3u3Tlw5jipcJf06fZn76nRQSO0gnhGcDmYCsez_5hEpO6sitRkcpXYmYoot2EX6kQMl6bfcpVSaPsttmPAVFkryU0-EvxTCWhzs94NQYuBig8osYjkSGuNSO5pCf5J2Q1DqsLpQ=w1280",
      "https://lh3.googleusercontent.com/sitesv/AA5AbUC94pCD-ZkBl4weLi0qDv-_DXHPJBF3nuuB-nDjV-kndMh0598MhLbe5bBkcn8Zi6J0E1LrtZ_YgYKtEbcTlcGaZqucT4z4okZ_DrYNH-Oy5hu-arPLyQ8qlba0Fw8EfPuMeeqSkmmtUlMk24X_jawFsV-jEcu3PwZMK6a3ODavrzUqWXyL27R_6PEEU7vC0J6vrIKY3C4mCCqibEeGUlPYIVT-a3L4wg=w1280"
    ],
  },
  {
    id: "printing",
    icon: Printer,
    title: "الطباعة الورقية الاحترافية",
    description:
      "مطبوعات ورقية متكاملة تشمل الكروت الشخصية، البروشورات، الفلايرات، الفواتير، الملفات، والعلب والأكياس الفاخرة بهوية موحدة.",
    gradient: "from-amber-500 to-orange-500", // Logo Orange
    images: [
      "https://lh3.googleusercontent.com/sitesv/AA5AbUDm5U9C0GesUSjoajh5GCsj7j5v40AcAxG76tJsCYOWdIhMQbPjPTMkBzeTeJDS05fdl6y4lVf0CMYUV4iTESsKbPNtOhyEUtbwbQuy5PYVvEHHNvL3YnMvYgRwKrW5Ry4VAKYmyRSRNTr0oxOBnJAYut61kMX6q2jUJN7OGIP671tWvMyrGooPGujd9czjvNNYh8Y_V-VWlFbYawWWpJHiRxhXUHi7fvCDQEQ=w1280",
      "https://lh3.googleusercontent.com/sitesv/AA5AbUANQ_6OWhxp1EhVmyYRiWrOnYz5p6be9tmiYpHtBG-_UQasAkHb3r1XCNDHUXj0PBTZNaNyxI-b_673v1X0aSATEatNmKCEQLmnaASqeLhQFf46KllJ3dkTY_OAjo5PnucbbqV_szogGuZhv3q9ZTIbSiToBDrXhUmRPgsx5mGC87omeVmCr9FX1bRKcaSITmFKTKMg9K0xHcVGivje60G5r3nzH7MfiVsxqmI=w1280",
      "https://lh3.googleusercontent.com/sitesv/AA5AbUBBZYAIqHrX0TFtkpAkH-ADPKEOe9TK2mrc01hQyp3Ah77_StdsYEo-Yn3_NoiwnMBn6oaSJNzjfgHYjzx6GxCEa9oAd0nf2bCj3lcli5M3WgLSQ3rFxjS-5eJhTAbJYRWHJDQtFiOA3b99tswq9kheUnRFn2DZAasTx9gMyQzbhsCakURcJ-HBsTq0iggtStZq9Elaw4dV6IYZOOZjo47RzSh8jjpKd3CHwAw=w1280",
      "https://lh3.googleusercontent.com/sitesv/AA5AbUDgEAywongYgggDkoeII-HoIr98WljM-APDz3yHSFbEvauZJuya6gWQ2vWldV0ndrtJd6Ntlu1SJUkTUGVGW3ZDNeBXlgI7Tg0YEwDypft7eKOK4GmauXaTv7_QrTB1_2yy-FxcQmk8wBsGuS32GFLRmy9oi5VC5tYAQEC-QHZHISwt3JjzBy6BGklrAVuRgFf_hnhLzcfm-tErSRUtHbwAzUdt65FJeAX5sy8=w1280",
      "https://lh3.googleusercontent.com/sitesv/AA5AbUDFzHXIGcXH5c8WttcTrh0W1Upc_7x8M3Y4_ozQd9dw2yRs1EfXDEOhdfQF5NLXngyymiiJ_174ss4-WDoAAp0MqGMuzoeRtp42ftleWc1FKVYeYM6ZCSTRo3kURqLmJdsiSmSD9XsLL3RkxssaaSDEFHFP9-J1FkTUhwtEoDJ2px3Xr-sAQtQKXPj-dC-EZaQnBsR4IuUnA7p2sa7as1WAPz0CfX892p4ocow=w1280",
      "https://lh3.googleusercontent.com/sitesv/AA5AbUC4Rb9W09-nSOFvp6N1Z8Jn_4XBDxJJTyuObPWGFz-lR2KZx6RiOiI7N-tEp2sMwzUK4VZNNQhHj8YOJ_aLbLKMHWB1FZVjPAfsn7P8h51zybw67SKjmgUs3Swiu5ViNoN6sAQFXtxp6uF7CUTwxvrwVlPLXZmwWUdP2xvpN8SGafilQT93bgXH_Ek=w1280",
      "https://lh3.googleusercontent.com/sitesv/AA5AbUDs9xrVCkS6MI0G2BT6LG_R2iPFjqiO7CYQ5rfc8302YN4MIURiYNuSyVWQdOujRvlYSYqO5p1L9RUuwvemn39Y3FYUCwdftiUhb1kvJsmheuu3TmaO0r03M_tc5Zv_2mqaOirzP684etT7Orpcme5itVx3M3Ycc4vc0OqcHcM7z_xg98rqLbLYc7Va22q9GozMcYwC__vueNsUODXCaYEXSzs5O9P9VzQkxPw=w1280",
      "https://lh3.googleusercontent.com/sitesv/AA5AbUBzcem-pM8bizPRI3jP8AZjrGnCnZl-5S1_0_S8r-SAygTr_9IM35R4heFvFqDZyKzCkxkd-48CdncuywnkgE9U0Pp13jZcUI0v9gzgPerJpBT5NFEsV119L7GVHnbVMuLZUK-zwJHP0L77s3fkONZ37HpgdBeNxx6cyJQV7UNL40LX_pirteme2xVlfgAkmFvE2fB6LIyCSlpAyjNdYxxkjYshTIjOQh2xZyE=w1280"
    ],
  },
  {
    id: "flags",
    icon: Flag,
    title: "الأعلام والرايات الرسمية",
    description:
      "طباعة وتجهيز الأعلام الوطنية والرايات الدعائية والمكتبية والريش للمعارض والشركات بجودة ألوان ممتازة وقواعد متينة.",
    gradient: "from-lime-500 to-green-500", // Logo Green
    images: [
      "https://lh3.googleusercontent.com/sitesv/AA5AbUALvoyouW6S0f4Vo0LUPBr2JvwaMAYQoZR7bgeUWuTJB_B6eBaeCo5CPrd3VXLpA1Sq-C24w49K65f98t5_ekaUbDiE5FvyUDpH7mZJAh67wHJdVb5T4rEm6-oM3M1MUxiLvFhU_cq2pndNW1gZXA-ED_5ixQtc2ON9BvAp8vcqmB1zapBARXTukHxGL3pQeT2w9mkt97QoBKSSUb19Wp0gHCeOlzZnOhsB-eM=w1280",
      "https://lh3.googleusercontent.com/sitesv/AA5AbUCDBhxElyPAcNcsLM4LAupg2ze3RgXKYCCG66J0WJkRCLGYkvx9I6DZCem39VaTVUOirWYin7dIxWAKS9hKFEmkJuZeuxcFv3zpVnRako-qgezbyGo5ZdI4Xm-AFkM_nwTvcqYylDQtzYIzoEYgQ0s1c80KI7T75x5sRdjr7o6WFKpKnk8-0zWDqV-p0Rh5haLabZOpVydi3Wv1YJTH-R3g_WPflpKeZ9VBpJo=w1280",
      "https://lh3.googleusercontent.com/sitesv/AA5AbUCk3SrLdfzOY-d40UxSEX1sV4w57U7aTqU7BGJIWzfv4aDaEgFMXmBbC3MoEjjwnS0YDWfSZ3CbyChy4f1hRE1LvitslAoIeEqsOwuQe0WDyXW52xyjVMKQnXxfFbXxxRWvZhExGlG1L22l7QCQRf3nf8mvCu6uXBfBA0Uf8OBHT0hyMQBzLhH9BdeZsJliz5BPVZ-tZH5j7lJSWVnMieWz8jzpmRxb-yyIAYw=w1280"
    ],
  },
  {
    id: "uniforms",
    icon: Shirt,
    title: "الزي الموحد واليونيفورم",
    description:
      "تفصيل وتصميم ملابس العمل الرسمية والزي الموحد للمطاعم والشركات، مع خيارات الطباعة والتطريز للشعار بجودة تدوم.",
    gradient: "from-fuchsia-500 to-purple-500", // Logo Purple
    images: [
      "https://lh3.googleusercontent.com/sitesv/AA5AbUCqg1uQr5o2EX_zBnG5_kWnkqn-OFXlSZ0D23HhYz_0d2b5Wy4YXFh3jdHBF_6xdowyLbqurUIZwDGG_n3TBxy-GAtQ1lBa5_rEvQ0TstL0acsbtSpSLprJNBCTv7pniwlD82yu3-TwA-JPQZ1FkfEaUykT2a5CFGXcyR2KUkyfZf49ibhvupKL5cOmIiuqMH_YJwTUwqOmjD1FVizZ43ozzcTjRCbj8Gfarmw=w1280",
      "https://lh3.googleusercontent.com/sitesv/AA5AbUCdvG7hpxSfV6OkILoYn2uTRgQEbBO_mLtPd6VNqLAj0sO88MPVIbllGlEOKqk5H4DCjl-A3S4AvVuF42_mvT29j0sBBMy7ALsQenM5gCf_cujlhpi1HgZ-AfQOiBlPs3Qkr0-LjqDATw9ZqCTei8vrcjFBRgpuaTaWiDetSLw6UHFGiy479aZHQkeIml7JQWi1E-d3VCgv0ny0fqMHZpjDdpYYjKw4w7f5XgE=w1280",
      "https://lh3.googleusercontent.com/sitesv/AA5AbUCQfYFBrZGWyW8qbiEhW3V7zY2CeZOc5baJ4zpDgwFPlGZzMY2u_Cy0--pb9MnzhS_aTlT88kZjOiQOmu0Wzvp5HpMYEefsIoNxWSfQqQqcV3DrM67T_44TG5HUCm2-LVyGTw62EY_WvjWAUQbYL3RF9-mAmYtQE6B7sjOJt-IhxAKxjoEZiJTN8kWBy7BXbj_RIqqJJwpkQNmRLwp9LCBfPKMbP3JGQYuiHH4=w1280",
      "https://lh3.googleusercontent.com/sitesv/AA5AbUBA7IuEdTrazOrjtfg7Avkg3GHRG_UshypozUHsJsoqgntro_H6UYFvIQlhxVC7t29pvbVqVjbNxspmrH-jHxSkJ0E8HMptr1Er-gfej9huKWHsGLCeiw4Jv_7hWBVNyQ5uXsrVshL5fedJqWM4-2SY86mE5XPPx6VwrfkJvxRFWw-7O-jZjHwXW9TBvB5ink6l0n2JOSt5r_aIhOut0L5210TLoeN-zw12lCw=w1280"
    ],
  },
  {
    id: "gifts",
    icon: Gift,
    title: "الهدايا الدعائية والترويجية",
    description:
      "أفكار وحلول مبتكرة للهدايا الترويجية التي تحمل هوية شركتك، من الأقلام والمفكرات إلى الأطقم المكتبية الفاخرة والدروع.",
    gradient: "from-brand-blue to-blue-800", // Logo Navy
    images: [
      "https://lh3.googleusercontent.com/sitesv/AA5AbUDLtMXeRZNKq40_8rbFNDwhjsY251iDZsTnrz_CwUXHeTTGSubJrjvkj__pxMwVTwt5XMCK7HbPFb5aho0kE2cGnE8wQLneosgYrbAIvheG38hrGrBMU39SRV34sivmthDu7GfB6BPP3Z360G8tyTwTgHei4iWEPlTuUQcYq48SzUU0WK8UP--9TYsLPRHbot0NDcf3DvJ0eiuLtFEGXCgVWMr3x2mxiANFXS8=w1280",
      "https://lh3.googleusercontent.com/sitesv/AA5AbUCmd3dIC1ko5Jke68jq0QKQA8iW1mEhRlrnjDs4jdCa_nfRhNavE_cYxTDvat6BWb7FT4YdmWJ316b8b_Jcq6KVG1AfTtd9Mo96BghNF8Lx4tpou6tEczvN8qj6-Bx5NXwztqiXsLMFTE7dqaOyg-xFlJj7HyOzX4rOZYRdZMI2Oie4FePBgGSPK45zSMx3YhDlt5KKSoCrLmSTZGCszjZUbFa-ZJhV6PsgZI0=w1280",
      "https://lh3.googleusercontent.com/sitesv/AA5AbUDtr93bK3v65o6vLH_VwiTfm9R0pWOkUFC51dooyuqYEtAYQousnZQUP-b6z6JnSHVioRWrp49hrijhJPW40CFwfwXHeTPboIGX237gl4BJdzWfkvrl0hn6eyjuj6FX-SyvWz6otam7NfV5LzfyRVWI4Z0w6QdodJxeAYg7f1qQ6Hxs1iFehmsIfUERyrm2RsGFh8MJ0HYMAdI--aE09eqiWtlrfzaPJcE1wc0=w1280",
      "https://lh3.googleusercontent.com/sitesv/AA5AbUCJurv9qCc9wqZoIPk3oIDSKryTSM7PeszDoPYkCECtnqzgXyLWuDHwl0oeHpQUIupi2Ha--CqymhyuqKdj43B370fjKj1huLVp9kmKAK5lYhxYD4i8HZKfvnZaLidcvzaJXw9NmyAHm_7tvL6dRRt04rwXNuXYOfJddo-joJLV-gLVyMAgUk-s5QvBk4nuTucxpAsIr9HuebB5tTHA8tpmuFLWKjnOyWJP8Qc=w1280"
    ],
  },
  {
    id: "awards",
    icon: Award,
    title: "الدروع والجوائز التذكارية",
    description:
      "تصميم وصناعة الدروع التكريمية الفاخرة من الكريستال، الأكريليك، النحاس، والخشب بأشكال مخصصة ومبتكرة لجميع المناسبات.",
    gradient: "from-pink-500 to-brand-pink",
    images: [
      "https://lh3.googleusercontent.com/sitesv/AA5AbUAA24i2XNDs4tjNGoQiJeQZfegCqqFJQ8XcqYTCNDBhzAMunarZD4VcPxfQuWG17qzbsLBILETxSnBno5D9fyr6uc1-_admXNc_ThpXnB-WcPG2BXc_Fk1_RdqemIqdJKtm2KmD0hZ-UIHaC7fWWFZOTPSjTbqlwp0Dx9hUUqLffIVVBl2tTqEoIIShbE5pwLEJANAFYGHSIQ6oVOkCvUb8stI7RDHwNJwDDmc=w1280",
      "https://lh3.googleusercontent.com/sitesv/AA5AbUDV0WDVDnQlOQPBDm0we1uox7k-puaDmpi9a1GUFhUi4tNECIN5OXdKXCTHG-2f6ippIMSa55bKG1yl5D4dDQXPKpwNBTWAXn0RTJAoCrX2ezyoV1BRsTZ4gW_KXQEja_6BRGUW94aEYMlajnQtbd0A46UHsbLQbGrVjixV1OiIifvCvJUn2UhtGZaKxekwlmfRnjSysYoIzC9ji-EHnMXqFV1zPmdNkgud2p8=w1280",
      "https://lh3.googleusercontent.com/sitesv/AA5AbUDlNLAcull-j3Wls3XjJM_vd0OXAcc-r5lw-efBaKM73hK-J1hWzZt7N_rH-j9Y_4wQdzC6WEFFkysAQi0UvGIXSK2Ae1oA7Vnk7AKh6U8_kzyb-D4h3xGVPuDXJm8BXirF9rOHQkydSxfmj8IbusGNhvKVtsbVWIW0vebTQI1awdWRwABbWjgDOjKVZTM5dW0z3cC1HomUJ89kS4Uflr7IzcilPLqg7e486v8=w1280",
      "https://lh3.googleusercontent.com/sitesv/AA5AbUB77cFF6VszMPxQ-yYFENh47PsIjZFAfCiRGZ-jJhIw9CL-Hsf8jqwvSaHyPlgoujGns1CJafTw4IFjx4kOySd370oukYqm7RCK-A1uruSsSXlSDO5ncIg1Ldo4gR7WpYdfFcvypaOc_iV4wMEpKuicrB7j5ZGwu8fxyuL3s6dB9tqDCO7vvtBE1GjhQaxVP6VLn6FybOgxEnxHesyhS-rvoVI8iX_ue37k=w1280"
    ],
  },
  {
    id: "stamps",
    icon: PenTool,
    title: "الأختام الرسمية للشركات",
    description:
      "تصنيع أختام شركات ومؤسسات عالية الدقة والوضوح بكافة الأنواع والمقاسات (كريستال، أوتوماتيك، جيبي) بتقنيات ليزر متطورة.",
    gradient: "from-cyan-400 to-cyan-600",
    images: [
      "https://lh3.googleusercontent.com/sitesv/AA5AbUAeW9jJvzqJoRYDWuB1FSazZ-uOBPXs7OlisMZZwFcBIKVtZYwXJxjEqd5Ev14aEbiuDydUnMHY5zztOO4GwsokzeJxovyr88B_-b4-IAYXScCzWaauB8b5IkIQQ0CpFYDP-drFNvGl-_-rQvT-SRB2xaj0L_gkdYWnMQegcGFiX4v2lx90vth5o9lr9H7txOBBvlSf5FvQEVxH0NoWVt3VEDTdoixpr7szAa0=w1280",
      "https://lh3.googleusercontent.com/sitesv/AA5AbUDYNZTFR0moMqjz9DCMVwn7XcdrnxQZyzdLMrJEXUy6PA3JMJvJmcA70tZV8tIvianEMqQmWgchEJmh7OYTr-WtGww2-7rRVjF7FxaN6e2Zye6_IxZAKGzplmuaaGBkQuguoKwV7CZdi1j4NnB9RGHyR3S-QtcifpdiD9fRZXuHzgIX7cfs4UC2wXV5qeh98RqeBR03yiCPDnXsJpYSuM0OjyE0R7B9PkdFY4g=w1280",
      "https://lh3.googleusercontent.com/sitesv/AA5AbUCM8pl956B_iPgoccqpgSQBiXui2kQfaGaapBpx7Mv6v_wSeifJpmCFgqxw2NpbXn9txz9KatDdoSbk_XAj4ehI_nJLCQcOYzeOgZWbfnvTfkWl5CVlo6dl6Ey4JGDhOxbDN3dx9HpvQgJ3N0wECiM3JlcY_5dLP0PR5clmt18-AFwf3V5i79V6WP2S4WW3ZxBftIYOYr_9lKf6dRCfE2w519eiZSgR1t_DkgI=w1280",
      "https://lh3.googleusercontent.com/sitesv/AA5AbUCtYd0GL2AwAbj0r0k8vsNEG3X1fQRMkklpHuwCHZeC3Z5iRcvdxzpf1Gx7NPBIjDyv_mtDE2US1V4uZS9uWhBoUT_S8tDK4D9dUf5BCC2ono_5Hr3KzMOo9RlRefjbdIKL6HSrCQlptGK0nrRyandK0Ug2SYZojZy4SEig6HCKSn7HdcjvPx1OYmWXChVbDGFDcUfJ36Ox8eWE1w3wWgA0UfbqQ9aeIMeD18k=w1280"
    ],
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative py-24 sm:py-32"
    >
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-blue/[0.02] to-transparent" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block rounded-full border border-brand-pink/20 bg-brand-pink/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-brand-pink">
            خدماتنا
          </span>
          <h2 className="mb-4 text-3xl font-black sm:text-4xl lg:text-5xl">
            <span className="text-text">حلول إعلانية </span>
            <span className="gradient-text">شاملة ومتكاملة</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-text-muted">
            نوفر لك مجموعة واسعة من الخدمات الإعلانية المتخصصة، كل خدمة مصممة
            بعناية لتحقيق أقصى تأثير لعلامتك التجارية. اضغط على أي خدمة لاستعراض نماذج من أعمالنا.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 justify-center">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <ServiceCard
                service={service}
                onClick={() => setSelectedService(service)}
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Interactive Photo Gallery Modal */}
      <AnimatePresence>
        {selectedService && (
          <GalleryModal
            service={selectedService}
            onClose={() => setSelectedService(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

interface ServiceCardProps {
  service: Service;
  onClick: () => void;
}

function ServiceCard({ service, onClick }: ServiceCardProps) {
  return (
    <div
      onClick={onClick}
      className="group relative flex h-full flex-col items-center text-center overflow-hidden rounded-3xl border border-border bg-surface p-8 transition-all duration-500 hover:-translate-y-2 hover:border-brand-pink/30 hover:shadow-2xl hover:shadow-brand-blue/10 cursor-pointer"
    >
      {/* Hover gradient overlay */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 transition-opacity duration-500 group-hover:opacity-[0.03]`}
      />

      {/* Top gradient line */}
      <div
        className={`absolute top-0 right-0 left-0 h-1 bg-gradient-to-r ${service.gradient} opacity-0 transition-all duration-500 group-hover:opacity-100`}
      />

      {/* Icon */}
      <div
        className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${service.gradient} shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3`}
      >
        <service.icon size={28} className="text-white" />
      </div>

      {/* Content */}
      <h3 className="mb-3 text-lg font-black text-text group-hover:text-brand-pink transition-colors">
        {service.title}
      </h3>
      <p className="mb-6 text-sm leading-relaxed text-text-muted flex-grow">
        {service.description}
      </p>

      {/* View Gallery Link */}
      <div className="inline-flex items-center gap-2 text-xs font-bold text-brand-blue group-hover:text-brand-pink transition-colors">
        <span>عرض نماذج أعمالنا</span>
        <Eye size={14} className="transition-transform group-hover:scale-110" />
      </div>

      {/* Bottom glow */}
      <div
        className={`absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-gradient-to-br ${service.gradient} opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-20`}
      />
    </div>
  );
}

interface GalleryModalProps {
  service: Service;
  onClose: () => void;
}

function GalleryModal({ service, onClose }: GalleryModalProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Disable background scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  // Keyboard navigation for carousel
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentIndex]);

  const handleNext = () => {
    if (service.images.length === 0) return;
    setCurrentIndex((prev) => (prev === service.images.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    if (service.images.length === 0) return;
    setCurrentIndex((prev) => (prev === 0 ? service.images.length - 1 : prev - 1));
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
    >
      <motion.div
        initial={{ scale: 0.9, y: 20, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.9, y: 20, opacity: 0 }}
        transition={{ type: "spring", damping: 25, stiffness: 350 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-white/10 bg-zinc-950 p-6 text-white shadow-2xl md:p-8"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 left-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-zinc-900 border border-white/10 text-white transition-all hover:bg-zinc-800 hover:scale-105"
          aria-label="إغلاق"
        >
          <X size={20} />
        </button>

        {/* Modal Header */}
        <div className="mb-6 pr-12 text-right">
          <div className="flex items-center gap-3 justify-end mb-2">
            <h3 className="text-xl md:text-2xl font-black text-white">
              {service.title}
            </h3>
            <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${service.gradient}`}>
              <service.icon size={20} className="text-white" />
            </div>
          </div>
          <p className="text-sm text-zinc-400 max-w-2xl ml-auto">
            {service.description}
          </p>
        </div>

        {/* Main Gallery Area */}
        {service.images.length > 0 ? (
          <div className="relative flex flex-col items-center">
            {/* Image Stage */}
            <div className="relative aspect-4/3 w-full max-h-[50vh] md:max-h-[55vh] overflow-hidden rounded-2xl bg-zinc-900/50 border border-white/5">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentIndex}
                  src={service.images[currentIndex]}
                  alt={`${service.title} - ${currentIndex + 1}`}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="h-full w-full object-contain"
                />
              </AnimatePresence>

              {/* Navigation Arrows */}
              {service.images.length > 1 && (
                <>
                  <button
                    onClick={handlePrev}
                    className="absolute top-1/2 left-4 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full bg-black/60 border border-white/10 text-white backdrop-blur-sm transition-all hover:bg-black/80 hover:scale-110 active:scale-95"
                    aria-label="الصورة السابقة"
                  >
                    <ChevronLeft size={24} />
                  </button>
                  <button
                    onClick={handleNext}
                    className="absolute top-1/2 right-4 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full bg-black/60 border border-white/10 text-white backdrop-blur-sm transition-all hover:bg-black/80 hover:scale-110 active:scale-95"
                    aria-label="الصورة التالية"
                  >
                    <ChevronRight size={24} />
                  </button>
                </>
              )}
            </div>

            {/* Gallery Indicator / Thumbnails */}
            <div className="mt-4 flex flex-col items-center gap-4 w-full">
              <span className="text-xs text-zinc-500 font-medium">
                الصورة {currentIndex + 1} من {service.images.length}
              </span>

              {/* Mini Indicators */}
              {service.images.length > 1 && (
                <div className="flex gap-2 justify-center">
                  {service.images.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentIndex(idx)}
                      className={`h-2.5 rounded-full transition-all duration-300 ${idx === currentIndex
                          ? `w-8 bg-gradient-to-r ${service.gradient}`
                          : "w-2.5 bg-zinc-700 hover:bg-zinc-600"
                        }`}
                      aria-label={`الذهاب للصورة ${idx + 1}`}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="flex h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 bg-zinc-900/30 text-zinc-500">
            <span>لا توجد نماذج أعمال متوفرة حالياً</span>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

