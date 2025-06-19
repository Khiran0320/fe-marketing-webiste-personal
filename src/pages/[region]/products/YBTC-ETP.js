/* eslint-disable @next/next/no-img-element */
import Layout from "@components/layout";
import Breadcrumb from "@fragments/breadcrumb";
import { fetchContent } from "@lib/contenful";
import { getRegions } from "@utils/regions";
import { useAtom } from "jotai";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState, useRef } from "react";
import FAQSection from "@components/TradingDropdown";
import Grid from "@components/grid";
import { consentAtom, consentExtraAtom, excludeRegion, regionAtom, uriAction } from "@utils/atom";
import { regionToURI } from "@utils/regionToURI";
import FAQAccordion from "@components/FAQAccordion";

const md = require("markdown-it")({
  html: true,
});

const SECTIONS = {
  OVERVIEW: 'Overview',
  DESCRIPTION: 'Description',
  PRODUCT_DETAILS: 'Product Details',
  TRADING_INFORMATION: 'Trading Information',
};


const getKidText = (region) => {
  const kidTextMap = {
    'Italy': 'k i di',
    'France': 'ka i dé',
    'Germany': 'ka i dé',
    'Austria': 'ka i dé'
  };
  return kidTextMap[region] || 'KID';
};
const pdfdemodata=[
    {
        "metadata": {
            "tags": [],
            "concepts": []
        },
        "sys": {
            "space": {
                "sys": {
                    "type": "Link",
                    "linkType": "Space",
                    "id": "f7s89bi4a9se"
                }
            },
            "id": "ZkmrD2VXh6JwOby3y9eUB",
            "type": "Asset",
            "createdAt": "2024-12-03T16:15:54.485Z",
            "updatedAt": "2025-05-28T09:50:33.078Z",
            "environment": {
                "sys": {
                    "id": "master",
                    "type": "Link",
                    "linkType": "Environment"
                }
            },
            "publishedVersion": 30,
            "revision": 7,
            "locale": "en-US"
        },
        "fields": {
            "title": "Fact Sheet",
            "description": "Fact Sheet",
            "file": {
                "url": "//assets.ctfassets.net/f7s89bi4a9se/ZkmrD2VXh6JwOby3y9eUB/4555e9a18952af99ab11f5c7b6ac3df0/LI1408648106_en_Factsheet.pdf",
                "details": {
                    "size": 147133
                },
                "fileName": "LI1408648106_en_Factsheet.pdf",
                "contentType": "application/pdf"
            }
        }
    },
    {
        "metadata": {
            "tags": [],
            "concepts": []
        },
        "sys": {
            "space": {
                "sys": {
                    "type": "Link",
                    "linkType": "Space",
                    "id": "f7s89bi4a9se"
                }
            },
            "id": "6Bc4Y5eTtiLaWNuAl17R0e",
            "type": "Asset",
            "createdAt": "2024-12-03T16:34:17.647Z",
            "updatedAt": "2025-01-27T09:41:50.993Z",
            "environment": {
                "sys": {
                    "id": "master",
                    "type": "Link",
                    "linkType": "Environment"
                }
            },
            "publishedVersion": 16,
            "revision": 4,
            "locale": "en-US"
        },
        "fields": {
            "title": "KID",
            "description": "KID",
            "file": {
                "url": "//assets.ctfassets.net/f7s89bi4a9se/6Bc4Y5eTtiLaWNuAl17R0e/efeeadd2cba679ea46019b6ce9ac225e/KID_fineqia_2025-01-24.pdf",
                "details": {
                    "size": 114078
                },
                "fileName": "KID_fineqia_2025-01-24.pdf",
                "contentType": "application/pdf"
            }
        }
    },
    {
        "metadata": {
            "tags": [],
            "concepts": []
        },
        "sys": {
            "space": {
                "sys": {
                    "type": "Link",
                    "linkType": "Space",
                    "id": "f7s89bi4a9se"
                }
            },
            "id": "5W8oDtLDsYoHKnB9Id5GKB",
            "type": "Asset",
            "createdAt": "2024-12-03T16:56:51.509Z",
            "updatedAt": "2025-01-22T11:45:49.647Z",
            "environment": {
                "sys": {
                    "id": "master",
                    "type": "Link",
                    "linkType": "Environment"
                }
            },
            "publishedVersion": 12,
            "revision": 3,
            "locale": "en-US"
        },
        "fields": {
            "title": "Final Terms",
            "description": "Final Terms",
            "file": {
                "url": "//assets.ctfassets.net/f7s89bi4a9se/5W8oDtLDsYoHKnB9Id5GKB/bb7e060cdc2061b86fe355157aab0c92/20250116__Fineqia_FTSE_Cardano_Enhanced_Yield_ETN_Final_Terms.pdf",
                "details": {
                    "size": 377169
                },
                "fileName": "20250116_ Fineqia FTSE Cardano Enhanced Yield ETN Final Terms.pdf",
                "contentType": "application/pdf"
            }
        }
    },
    {
        "metadata": {
            "tags": [],
            "concepts": []
        },
        "sys": {
            "space": {
                "sys": {
                    "type": "Link",
                    "linkType": "Space",
                    "id": "f7s89bi4a9se"
                }
            },
            "id": "2DBYS87yMXJET2kseI3uWD",
            "type": "Asset",
            "createdAt": "2025-01-08T18:13:02.316Z",
            "updatedAt": "2025-01-22T11:46:29.585Z",
            "environment": {
                "sys": {
                    "id": "master",
                    "type": "Link",
                    "linkType": "Environment"
                }
            },
            "publishedVersion": 12,
            "revision": 2,
            "locale": "en-US"
        },
        "fields": {
            "title": "Base Prospectus",
            "description": "Base Prospectus pdf",
            "file": {
                "url": "//assets.ctfassets.net/f7s89bi4a9se/2DBYS87yMXJET2kseI3uWD/9b6cf432910ccb701b2d7434cab6fc45/2024_0731_Fineqia_FL_Base_Prospectus_22_03_2024.pdf",
                "details": {
                    "size": 7248788
                },
                "fileName": "2024 0731 Fineqia FL Base Prospectus_22_03_2024.pdf",
                "contentType": "application/pdf"
            }
        }
    },
    {
        "metadata": {
            "tags": [],
            "concepts": []
        },
        "sys": {
            "space": {
                "sys": {
                    "type": "Link",
                    "linkType": "Space",
                    "id": "f7s89bi4a9se"
                }
            },
            "id": "BMlDVFebxKOFzm2pNMM90",
            "type": "Asset",
            "createdAt": "2025-01-22T11:47:49.533Z",
            "updatedAt": "2025-01-22T11:47:49.533Z",
            "environment": {
                "sys": {
                    "id": "master",
                    "type": "Link",
                    "linkType": "Environment"
                }
            },
            "publishedVersion": 4,
            "revision": 1,
            "locale": "en-US"
        },
        "fields": {
            "title": "Articles of Association",
            "description": "",
            "file": {
                "url": "//assets.ctfassets.net/f7s89bi4a9se/BMlDVFebxKOFzm2pNMM90/01fca4ab670fc6d3bd6c070a48bc13a2/Articles_-_Statuten_Fineqia_AG_22.09.2022__1_.pdf",
                "details": {
                    "size": 1117528
                },
                "fileName": "Articles - Statuten_Fineqia AG_22.09.2022 (1).pdf",
                "contentType": "application/pdf"
            }
        }
    },
    {
        "metadata": {
            "tags": [],
            "concepts": []
        },
        "sys": {
            "space": {
                "sys": {
                    "type": "Link",
                    "linkType": "Space",
                    "id": "f7s89bi4a9se"
                }
            },
            "id": "79LfO9D0rWVyCsAE1rujPd",
            "type": "Asset",
            "createdAt": "2025-01-22T11:48:50.073Z",
            "updatedAt": "2025-06-06T13:23:21.455Z",
            "environment": {
                "sys": {
                    "id": "master",
                    "type": "Link",
                    "linkType": "Environment"
                }
            },
            "publishedVersion": 9,
            "revision": 3,
            "locale": "en-US"
        },
        "fields": {
            "title": "KID - Italian",
            "description": "IT",
            "file": {
                "url": "//assets.ctfassets.net/f7s89bi4a9se/79LfO9D0rWVyCsAE1rujPd/ef844324d90a2398fa23f5ae58b4d927/20250317_KID_-_Italian.pdf",
                "details": {
                    "size": 121951
                },
                "fileName": "20250317 KID - Italian.pdf",
                "contentType": "application/pdf"
            }
        }
    },
    {
        "metadata": {
            "tags": [],
            "concepts": []
        },
        "sys": {
            "space": {
                "sys": {
                    "type": "Link",
                    "linkType": "Space",
                    "id": "f7s89bi4a9se"
                }
            },
            "id": "7671YYgOnF4A4A7fHzh5zZ",
            "type": "Asset",
            "createdAt": "2025-01-22T11:49:21.476Z",
            "updatedAt": "2025-06-06T13:24:21.551Z",
            "environment": {
                "sys": {
                    "id": "master",
                    "type": "Link",
                    "linkType": "Environment"
                }
            },
            "publishedVersion": 9,
            "revision": 3,
            "locale": "en-US"
        },
        "fields": {
            "title": "KID - German",
            "description": "DE",
            "file": {
                "url": "//assets.ctfassets.net/f7s89bi4a9se/7671YYgOnF4A4A7fHzh5zZ/cf393c868a4fd2591c86a9dcc43bc56e/20250317_KID_-_German.pdf",
                "details": {
                    "size": 154463
                },
                "fileName": "20250317 KID - German.pdf",
                "contentType": "application/pdf"
            }
        }
    },
    {
        "metadata": {
            "tags": [],
            "concepts": []
        },
        "sys": {
            "space": {
                "sys": {
                    "type": "Link",
                    "linkType": "Space",
                    "id": "f7s89bi4a9se"
                }
            },
            "id": "2vOE542jVovwNJi4N24tn9",
            "type": "Asset",
            "createdAt": "2025-01-22T11:49:40.089Z",
            "updatedAt": "2025-06-06T13:24:36.616Z",
            "environment": {
                "sys": {
                    "id": "master",
                    "type": "Link",
                    "linkType": "Environment"
                }
            },
            "publishedVersion": 13,
            "revision": 4,
            "locale": "en-US"
        },
        "fields": {
            "title": "KID - French",
            "description": "FR",
            "file": {
                "url": "//assets.ctfassets.net/f7s89bi4a9se/2vOE542jVovwNJi4N24tn9/93b01935dcda02f27e3b6c479f656f5e/20250317_KID_-_French.pdf",
                "details": {
                    "size": 164240
                },
                "fileName": "20250317 KID - French.pdf",
                "contentType": "application/pdf"
            }
        }
    },
    {
        "metadata": {
            "tags": [],
            "concepts": []
        },
        "sys": {
            "space": {
                "sys": {
                    "type": "Link",
                    "linkType": "Space",
                    "id": "f7s89bi4a9se"
                }
            },
            "id": "3yfXPhguO1tph5sntJzum2",
            "type": "Asset",
            "createdAt": "2025-01-22T11:52:49.837Z",
            "updatedAt": "2025-06-06T13:30:58.406Z",
            "environment": {
                "sys": {
                    "id": "master",
                    "type": "Link",
                    "linkType": "Environment"
                }
            },
            "publishedVersion": 10,
            "revision": 3,
            "locale": "en-US"
        },
        "fields": {
            "title": "Issuer Specific Summary - Italian",
            "description": "ITS",
            "file": {
                "url": "//assets.ctfassets.net/f7s89bi4a9se/3yfXPhguO1tph5sntJzum2/5babab3da26e61954661edef086adcb5/20250122_Fineqia_Issuer_Specific_Summary_Italian.pdf",
                "details": {
                    "size": 156655
                },
                "fileName": "20250122 Fineqia Issuer Specific Summary Italian.pdf",
                "contentType": "application/pdf"
            }
        }
    },
    {
        "metadata": {
            "tags": [],
            "concepts": []
        },
        "sys": {
            "space": {
                "sys": {
                    "type": "Link",
                    "linkType": "Space",
                    "id": "f7s89bi4a9se"
                }
            },
            "id": "7xEmmPlACk3P5Y7gHxYuwP",
            "type": "Asset",
            "createdAt": "2025-01-22T11:53:35.999Z",
            "updatedAt": "2025-06-06T13:31:43.751Z",
            "environment": {
                "sys": {
                    "id": "master",
                    "type": "Link",
                    "linkType": "Environment"
                }
            },
            "publishedVersion": 7,
            "revision": 2,
            "locale": "en-US"
        },
        "fields": {
            "title": "Issuer Specific Summary - German",
            "description": "DES",
            "file": {
                "url": "//assets.ctfassets.net/f7s89bi4a9se/7xEmmPlACk3P5Y7gHxYuwP/dba06c2201f315f75ba596f3e83aa121/20250122_Fineqia_Issuer_Specific_Summary_Germany.pdf",
                "details": {
                    "size": 149529
                },
                "fileName": "20250122 Fineqia Issuer Specific Summary Germany.pdf",
                "contentType": "application/pdf"
            }
        }
    },
    {
        "metadata": {
            "tags": [],
            "concepts": []
        },
        "sys": {
            "space": {
                "sys": {
                    "type": "Link",
                    "linkType": "Space",
                    "id": "f7s89bi4a9se"
                }
            },
            "id": "2vHdAGjAyoYb6OwRjqfABA",
            "type": "Asset",
            "createdAt": "2025-01-22T11:54:00.035Z",
            "updatedAt": "2025-06-06T13:32:05.519Z",
            "environment": {
                "sys": {
                    "id": "master",
                    "type": "Link",
                    "linkType": "Environment"
                }
            },
            "publishedVersion": 8,
            "revision": 3,
            "locale": "en-US"
        },
        "fields": {
            "title": "Issuer Specific Summary - French",
            "description": "FRS",
            "file": {
                "url": "//assets.ctfassets.net/f7s89bi4a9se/2vHdAGjAyoYb6OwRjqfABA/23654524b55b8c7c6675f8bc9cba4c23/20250122_Fineqia_Issuer_Specific_Summary_French.pdf",
                "details": {
                    "size": 178380
                },
                "fileName": "20250122 Fineqia Issuer Specific Summary French.pdf",
                "contentType": "application/pdf"
            }
        }
    },
    {
        "metadata": {
            "tags": [],
            "concepts": []
        },
        "sys": {
            "space": {
                "sys": {
                    "type": "Link",
                    "linkType": "Space",
                    "id": "f7s89bi4a9se"
                }
            },
            "id": "3JM5hXekxHznXRleQ2DTGs",
            "type": "Asset",
            "createdAt": "2025-06-06T14:06:16.966Z",
            "updatedAt": "2025-06-06T14:29:49.535Z",
            "environment": {
                "sys": {
                    "id": "master",
                    "type": "Link",
                    "linkType": "Environment"
                }
            },
            "publishedVersion": 7,
            "revision": 2,
            "locale": "en-US"
        },
        "fields": {
            "title": "Issuer Specific Summary",
            "description": "ISSEN",
            "file": {
                "url": "//assets.ctfassets.net/f7s89bi4a9se/3JM5hXekxHznXRleQ2DTGs/4ec784a91ad47086f52a57df056e063b/20250122_Fineqia_Issuer_Specific_Summary_en.pdf",
                "details": {
                    "size": 157698
                },
                "fileName": "20250122_Fineqia_Issuer_Specific_Summary_en.pdf",
                "contentType": "application/pdf"
            }
        }
    },
    {
        "metadata": {
            "tags": [],
            "concepts": []
        },
        "sys": {
            "space": {
                "sys": {
                    "type": "Link",
                    "linkType": "Space",
                    "id": "f7s89bi4a9se"
                }
            },
            "id": "73yxcHvDTCjrzkB8gxytBj",
            "type": "Asset",
            "createdAt": "2024-12-24T10:39:30.201Z",
            "updatedAt": "2024-12-24T10:39:30.201Z",
            "environment": {
                "sys": {
                    "id": "master",
                    "type": "Link",
                    "linkType": "Environment"
                }
            },
            "publishedVersion": 4,
            "revision": 1,
            "locale": "en-US"
        },
        "fields": {
            "title": "Financial Statements",
            "description": "",
            "file": {
                "url": "//assets.ctfassets.net/f7s89bi4a9se/73yxcHvDTCjrzkB8gxytBj/290c5609b8cb8fa24c4675fd3d825b58/Audit_Report_and_Financial_Statements_2022.pdf",
                "details": {
                    "size": 2062069
                },
                "fileName": "Audit Report and Financial Statements 2022.pdf",
                "contentType": "application/pdf"
            }
        }
    },
    {
        "metadata": {
            "tags": [],
            "concepts": []
        },
        "sys": {
            "space": {
                "sys": {
                    "type": "Link",
                    "linkType": "Space",
                    "id": "f7s89bi4a9se"
                }
            },
            "id": "19Bdmg3KX2JEWponRJH5rO",
            "type": "Asset",
            "createdAt": "2025-05-28T08:37:33.952Z",
            "updatedAt": "2025-05-28T08:37:33.952Z",
            "environment": {
                "sys": {
                    "id": "master",
                    "type": "Link",
                    "linkType": "Environment"
                }
            },
            "publishedVersion": 5,
            "revision": 1,
            "locale": "en-US"
        },
        "fields": {
            "title": "Fineqia EMT",
            "description": "",
            "file": {
                "url": "//assets.ctfassets.net/f7s89bi4a9se/19Bdmg3KX2JEWponRJH5rO/4a19ba45a5960925e0c76431fe612b30/EMT_Final_Fineqia.csv",
                "details": {
                    "size": 4846
                },
                "fileName": "EMT_Final_Fineqia.csv",
                "contentType": "text/csv"
            }
        }
    }
]
export default function Product({ product, socialContent }) {
  const filteredPdfData = pdfdemodata.filter(
    (item) => !["IT", "FR", "DE", "ITS", "FRS", "DES"].includes(item.fields.description)
  );

  const KID_IT = pdfdemodata.filter(
    (item) => ["IT"].includes(item.fields.description)
  );
  const KID_FR = pdfdemodata.filter(
    (item) => ["FR"].includes(item.fields.description)
  );
  const KID_DE = pdfdemodata.filter(
    (item) => ["DE"].includes(item.fields.description)
  );
  const Iss_IT = pdfdemodata.filter(
    (item) => ["ITS"].includes(item.fields.description)
  );
  const Iss_FR = pdfdemodata.filter(
    (item) => ["FRS"].includes(item.fields.description)
  );
  const Iss_DE = pdfdemodata.filter(
    (item) => ["DES"].includes(item.fields.description)
  );

  const getKidText = (region) => {
    const kidTextMap = {
      'Italy': KID_IT[0]?.fields.file.url,
      'France': KID_FR[0]?.fields.file.url,
      'Germany': KID_DE[0]?.fields.file.url,
      'Austria': KID_DE[0]?.fields.file.url,
    };
    return kidTextMap[region] || kiidPdfUrl;
  };

  const getIssText = (region) => {
    const IssTextMap = {
      'Italy': Iss_IT[0]?.fields.file.url,
      'France': Iss_FR[0]?.fields.file.url,
      'Germany': Iss_DE[0]?.fields.file.url,
      'Austria': Iss_DE[0]?.fields.file.url,
    };
    return IssTextMap[region];
  };

  const [region, setRegion] = useAtom(regionAtom);
  const [show, setShow] = useAtom(consentAtom);
  const [extra, setExtra] = useAtom(consentExtraAtom);
  const [excluded, setExcluded] = useAtom(excludeRegion);
  const [uri, setUri] = useAtom(uriAction);
  const router = useRouter();
  const [currentSection, setCurrentSection] = useState('Overview');
  const [showTopBar, setShowTopBar] = useState(false);
  const [data, setData] = useState(null);
  const [kiidPdfUrl, setKiidPdfUrl] = useState('');
  const [factsheetPdfUrl, setFactsheetPdfUrl] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false); // Added this line


  const kidText = getKidText(region);
  const ISSTest = getIssText(region);
  const sectionRefs = {
    [SECTIONS.OVERVIEW]: useRef(null),
    [SECTIONS.DESCRIPTION]: useRef(null),
    [SECTIONS.PRODUCT_DETAILS]: useRef(null),
    [SECTIONS.TRADING_INFORMATION]: useRef(null),
  };

  const formatDate = (dateString) => {
    if (!dateString) return "";
    const parts = dateString.split("-");
    const fixedDate = `${parts[0]}-${parts[2]}-${parts[1]}`;
    const date = new Date(fixedDate);
    return new Intl.DateTimeFormat("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(date);
  };

  const formatNumber = (number) => {
    if (typeof number === "number") {
      return new Intl.NumberFormat('en-US').format(number);
    }
    return number;
  };

  // Fixed handleScroll function
  const handleScroll = (section, sectionLabel) => {
    const element = sectionRefs[section]?.current;
    if (element) {
      const offset = 90;
      const top = element.offsetTop - offset; // Changed from + to -
      window.scrollTo({
        top: top,
        behavior: "smooth",
      });
      setCurrentSection(sectionLabel);
      setIsDropdownOpen(false); // Close dropdown after selection
    }
  };


  useEffect(() => {
    const fetchPDFs = async () => {
      try {
        const [kiidResponse, factsheetResponse] = await Promise.all([
          fetch("/api/kiid"),
          fetch("/api/factsheet")
        ]);

        if (!kiidResponse.ok || !factsheetResponse.ok) {
          console.error("Failed to fetch one or more PDFs.");
          return;
        }

        const [kiidBlob, factsheetBlob] = await Promise.all([
          kiidResponse.blob(),
          factsheetResponse.blob()
        ]);

        const kiidUrl = URL.createObjectURL(kiidBlob);
        const factsheetUrl = URL.createObjectURL(factsheetBlob);

        setKiidPdfUrl(kiidUrl);
        setFactsheetPdfUrl(factsheetUrl);
      } catch (error) {
        console.error("Error fetching PDFs: ", error);
      }
    };

    fetchPDFs();

    return () => {
      if (kiidPdfUrl) URL.revokeObjectURL(kiidPdfUrl);
      if (factsheetPdfUrl) URL.revokeObjectURL(factsheetPdfUrl);
    };
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("/api/proxy");
        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }
        const result = await response.json();
        setData(result);
      } catch (err) {
        console.error("API fetch error:", err.message);
      }
    };

    fetchData();
  }, []);


  useEffect(() => {
    const handleScrollPosition = () => {
      const scrollY = window.scrollY;
      let activeSection = currentSection;

      for (const [section, ref] of Object.entries(sectionRefs)) {
        if (ref.current) {
          const sectionTop = ref.current.offsetTop - window.innerHeight / 4;
          const sectionBottom = sectionTop + ref.current.offsetHeight;

          if (scrollY >= sectionTop && scrollY < sectionBottom) {
            activeSection = section;
            break;
          }
        }
      }

      if (activeSection !== currentSection) {
        setCurrentSection(activeSection);
      }

      setShowTopBar(scrollY > 5);
    };

    window.addEventListener("scroll", handleScrollPosition);
    return () => window.removeEventListener("scroll", handleScrollPosition);
  }, [currentSection]);

  // Added click outside handler for dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest('.dropdown')) {
        setIsDropdownOpen(false);
      }
    };

    if (isDropdownOpen) {
      document.addEventListener('click', handleClickOutside);
    }

    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, [isDropdownOpen]);

  const columns = [
    [
      { label: "Issuer", values: "Fineqia AG" },
      { label: "Net Assets", values: "€21,637,144,34" },
      { label: "Trading Currency", values: "EUR" },
      { label: "Index", values: "EUR" },
    ],
    [
      { label: "Domicile", values: "Liechtenstein" },
      { label: "Portfolio Composition", values: "BTC" },
      { label: "Management Fee", values: "1.5%" },
      { label: "Authorised Participant", values: "Virtu Financial" },
    ],
    [
      { label: "Notes Outstanding", values: "Moderate" },
      { label: "Nav", values: "Quarterly" },
      { label: "Investor Fees", values: "20% fee on daily yield" },
      { label: "Custodian", values: "Copper Technologies AG & Fineqia AG" },
    ]
  ];

  const productDashboardDemo = [
    {
      "date": "16 Dec 2024",
      "text": "*Estimate, actuals updated monthly.",
      "title": "Yield",
      "number": "7%*"
    },
    {
      "date": "16 Dec 2024",
      "title": "NAV",
      "number": "0%"
    },
    {
      "date": "16 Dec 2024",
      "title": "YTD Performance",
      "number": "TBD end of June"
    },
    {
      "date": "16 Dec 2024",
      "title": "Total Net Assets",
      "number": "€29 million"
    },
    {
      "date": "null",
      "title": "Total Expense Ratio",
      "number": "2.00%"
    },
    {
      "date": "null",
      "title": "Inception Date",
      "number": "16 Dec 2024"
    }

  ]
 
  useEffect(() => {
    const exitingFunction = () => setShow(false);
    router.events.on("routeChangeComplete", exitingFunction);

    const handleConsent = async () => {
      const consentAgreed = sessionStorage.getItem("consentAgreed");
      const investorType = sessionStorage.getItem("consentInvestor");
      const correctRegion = product?.productDomicile?.filter((p) => p.fields)?.find((p) => p.fields.regionOrCountryName === region);
      const correctInvestorType = product?.productUsers?.find((p) => p.fields.userType === investorType);

      try {
        const contentItems = await fetch(`${process.env.NEXT_PUBLIC_API_URL}loader?needs=productsConsent`);
        const content = await contentItems.json();
        const decline = content.data[0].fields.consentProductDecline;
        localStorage.setItem("consent-legal", content.data[0].fields.productsLegalNotice);

        const shouldShowModal = (
          (investor === "Individual Investor" && ["United Kingdom",
            "Other Country",
            "United States",
            "Canada",
            "European Union",
            "Liechtenstein", "Sweden", "Spain", "Slovenia", "Slovakia", "Portugal", "Poland", "Greece", "Finland", "Estland"
          ].includes(region)) ||
          (investor === "Institutional Investor" && ["United Kingdom",
            "Other Country",
            "United States",
            "Canada",
            "European Union",
            "Liechtenstein", "Sweden", "Spain", "Slovenia", "Slovakia", "Portugal", "Poland", "Greece", "Finland", "Estland"].includes(region)) ||
          (investor === "Other" && ["United Kingdom",
            "Other Country",
            "United States",
            "Canada",
            "European Union",
            "Liechtenstein", "Sweden", "Spain", "Slovenia", "Slovakia", "Portugal", "Poland", "Greece", "Finland", "Estland"].includes(region))
        );

        if (shouldShowModal) {
          setShow(true);
          document.body.classList.add("has-modal-open");

          if (!correctRegion || !correctInvestorType) {
            setExcluded(region || investorType);
            setExtra(decline);
          }
        } else {
          setExcluded(null);
          setExtra(null);
        }
      } catch (error) {
        console.error("Error loading consent content:", error);
      }
    };

    handleConsent();

    return () => {
      router.events.off("routeChangeComplete", exitingFunction);
    };
  }, [product?.productDomicile, product?.productUsers, region, router.events, setExcluded, setExtra, setShow]);

  if (!region) return null;

  const getContent = (type) => [socialContent].find((item) => item.type === type);

  const updatedData = productDashboardDemo.map((item) => {
    if (item.title === "Total Net Assets") {
      return {
        ...item,
        number: `€${formatNumber(data?.fundData[0].aumEur)}` || item.values,
      };
    }

    if (item.title === "NAV") {
      return {
        ...item,
        number: `€${data?.fundData[0]?.navEur?.toFixed(2)}` || item.values,
      };
    }
    return item;
  });

  return (
    <>
      <Head>
        <title>Fineqia - Products - {product?.productName}</title>
      </Head>
      <Layout darkModeFooter={true} socials={getContent("socialMedia")}>
        <div className="p-2" style={{ marginTop: "95px", background: "#f99172", color: "black", fontSize: "0.8em", fontWeight: "bold" }}>
          <div className="container text-justify"></div>
          This is a product that is not simple and that can be difficult to understand and therefore is available only to professional investors. Prospective investors should read the prospectus available on the Website to fully understand the potential risks and rewards of deciding to invest in the securities before making any investment decision. Approval of the prospectus by the Financial Market Authority should not be construed as an endorsement of the securities offered.
        </div>

        <div className={`container topBar accordion-item border-none top ${showTopBar ? 'visible' : ''}`}>
          {showTopBar ? (
            <p className="cool-heading margin-none">YBTC | ETP</p>
          ) : (
            <>
              <nav className="pt-md-2 pt-lg-3 pb-4" aria-label="breadcrumb">
                <ol className="breadcrumb mb-0">
                  <li className="breadcrumb-item">
                    <Link href={`/${regionToURI(region) || "ca"}`} passHref>
                      <a>
                        <i className="bx bx-home-alt fs-lg me-1"></i>Home
                      </a>
                    </Link>
                  </li>
                  <li className="breadcrumb-item active capitalize" aria-current="page">
                    <Link href={`/${uri}/products`} passHref>
                      <a>Products</a>
                    </Link>
                  </li>
                  <li className="breadcrumb-item active capitalize" aria-current="page">
                    YBTC ETP
                  </li>
                </ol>
              </nav>
            </>
          )}

          {/* Fixed Dropdown */}
          <div className="dropdown my-1">
            <button
              className="btn btn-primary dropdown-toggle"
              type="button"
              id="dropdownMenuButton"
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              aria-expanded={isDropdownOpen}
            >
              {currentSection}
            </button>
            <ul className={`dropdown-menu ${isDropdownOpen ? 'show' : ''}`} aria-labelledby="dropdownMenuButton">
              {Object.entries(SECTIONS).map(([key, label]) => (
                <li key={key}>
                  <button
                    className="dropdown-item"
                    onClick={() => handleScroll(key, label)}
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={`position-relative has-blur ${show ? "has-blur" : "no-blur"}`}>
          {/* Overview Section */}
          <div ref={sectionRefs["Overview"]} className="pt-5">
            <div className="container pt-3">
              <div className="position-relative px-3">
                <div className="mt-3">
                  <div className="row" style={{ marginTop: 10 }}>
                    <div className="col-md-8 col-12">
                      <div className="d-flex flex-data">
                        <div className="d-flex mb-1 flex-data flex-row">
                          <img src={`/assets/direct/btn.png`} width={100} height={80} alt="" style={{ transform: 'rotate(-12.98deg)' }} />
                          <div className="d-flex flex-column ms-3 mt-3">
                            <h5 className="mx-2">
                              Fineqia Bitcoin Yield ETP
                            </h5>
                            <div className="mx-2">
                              Aims to generate yield in excess of the spot Bitcoin price.
                            </div>
                          </div>
                        </div>
                        <div className="d-flex mb-1 mx-3 flex-row">
                          <div className="d-flex center flex-column mt-4">
                            <h2 className="badge dark-mode fc-black fw-bold fs-xl mb-2" style={{ width: "135px", background: "#f99172" }}>
                              YBTC
                            </h2>
                            <Link href={`/${uri}/products/how-to-invest`}>
                              <h2 className="link-data mb-2">
                                Invest Now
                              </h2>
                            </Link>
                          </div>
                        </div>
                      </div>

                      <hr className="hr-space"></hr>

                      <div className="container mt-2">
                        <div className="row g-5">
                          {updatedData?.map((e, index) => (
                            <div key={index} className="col-md-4">
                              <div className="card">
                                <div className="card-body">
                                  <h3 className="card-text h5">{e.title}</h3>
                                  <h2 className="card-text h5">{e.number}</h2>
                                  {e.date !== "null" && (
                                    <p className="card-text">
                                      {data?.fundData[0]?.navUsd !== undefined
                                        ? `as of ${formatDate(data?.fundData[0].date)}`
                                        : ""}
                                    </p>
                                  )}
                                  <p className="card-text">{e.text}</p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="col-md-4 col-12 border-left">
                      <div className="container mt-4">
                        <ul className="list-group list-data">
                          <li className="list-group-item d-flex border-none align-items-center">
                            <a href={factsheetPdfUrl} >
                              FactSheet
                            </a>
                          </li>
                          <li className="list-group-item d-flex border-none align-items-center">
                            <a href={kidText} >
                              KID
                            </a>
                          </li>
                          <li className="list-group-item d-flex border-none align-items-center">
                            <a href={kidText} >
                              Final Terms
                            </a>
                          </li>
                          {product?.pdfData.slice(2, 3).map((e) => (
                            <li key={e.fields.file.fileName} className="list-group-item d-flex border-none align-items-center">
                              <a href={e.fields.file.url} download={`finalTerms.pdf`}>
                                {e.fields.title}
                              </a>
                            </li>
                          ))}
                          {filteredPdfData?.slice(3).map((e) => (
                            e.fields.description === "ISSEN" ? (
                              <li key={e.fields.file.fileName} className="list-group-item d-flex border-none align-items-center">
                                <a href={ISSTest || e.fields.file.url}>
                                  {e.fields.title}
                                </a>
                              </li>
                            ) : (
                              <li key={e.fields.file.fileName} className="list-group-item d-flex border-none align-items-center">
                                <a href={e.fields.file.url}>
                                  {e.fields.title}
                                </a>
                              </li>
                            )
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Description Section */}
          <section className="container mt-lg-4 mt-xl-5">
            <div className="row product-mega-wrapper">
              <div className="col-xl-7 col-lg-8 col-md-7 order-1 mb-5 content-mega-wrapper">
                <h2 ref={sectionRefs["Description"]} className="h3 pb-md-2 pb-lg-3 heading-orange">Description</h2>
                {/* <div className="prose prose-slate" dangerouslySetInnerHTML={{ __html: md.render(product?.productDescription) }}></div> */}
                The Fineqia Bitcoin Yield ETP (YBTC) is a fully collateralised product that enables investors to earn real BTC-denominated yield while maintaining full exposure to Bitcoin. Unlike traditional ETPs that charge fees without offering yield, this product uses yield activities to generate returns.
                <p className="card-text">
                  All rewards are automatically converted into Bitcoin and reinvested, compounding your BTC balance passively over time.
                </p>
                <ul className="mt-3 ps-4">
                  <li>Target yield 5%–6% APY, in Bitcoin</li>
                  <li>No leverage, no lock-ups, fully liquid</li>
                  <li>No need to interact with wallets or protocols</li>
                  <li>Backed 100% by physical BTC</li>
                </ul>
                <Link href={`/${uri}/products/how-to-invest`}>
                  <p style={{ color: '#000000', cursor: "pointer" }} className="text-decoration-underline mt-3">
                    Invest through leading European exchanges or directly via in-kind subscriptions.
                  </p>
                </Link>
                <p className="fw-bold " style={{ color: '#F99172' }}>Investment Advisor - Psalion Group </p>
                <p>And then change to “The Psalion Group is a digital asset advisor specialising in DeFi yield generation. Since 2021, they have delivered consistent, positive returns with an institutional approach to risk and execution—powering the yield behind the Fineqia BTC Yield ETP.</p>
              </div>
            </div>
          </section>
          <section className="container">
            <h2 ref={sectionRefs[SECTIONS.PRODUCT_DETAILS]} className="h3 pt-5 pb-md-3 heading-orange">Product Notice and Key Risks</h2>
            <ul className="mt-3 ps-4 ">
              <li>Investors’ capital is at risk and investors may not get back some or all the amount originally invested.</li>
              <li>The Fineqia Bitcoin Yield ETP is structured as a collateralised debt security, not as equity. The ETP traded on exchanges are bought and sold at market prices which may be different to the net asset value of the ETP.</li>
              <li>As the regulatory environment surrounding these assets continues to evolve, there are risks that new legislation may impact these assets.</li>
              <li>Liquidation risks include asset failure, missed liquidation opportunities, or low market liquidity for the principal asset.</li>
              <li>Loss due to penalties on validators who negligently validate transactions due to inadvertent errors, technology issues and hacking.</li>
              <li>Investors face total loss risks due to limited recourse to series assets and potential legal and operational risks from self-custodied cryptoassets.</li>
              <li>Changes to UK or EU regulations may affect the product’s operation, listing, or compliance requirements, potentially impacting investor access or returns.</li>
              <li>Collateral assets for the Fineqia Bitcoin Yield ETP are segregated in dedicated accounts, ensuring transparency and traceability. Crypto-assets are held in identified wallets subject to multi-authenticator controls, requiring Collateral Agent approval for outward transfers. The Collateral Agent oversees and enforces rights related to pledged assets, with provisions in place to take control during default events, safeguarding investor interests.</li>
            </ul>
          </section>
          <section className="mt-5">
            <div className="py-4 bg-gray">
              <div className="container pt-3 greyscale-partners flex-images">
                <div className="partner-image">
                  <img style={{ width: "100%", height: "100%" }} src="/assets/partners/psa.png" alt="partner" />
                </div>
                <div className="partner-image">
                  <img style={{ width: "100%", height: "100%" }} src="/assets/partners/marketbg.png" alt="partner" />
                </div>
                <div className="partner-image">
                  <img style={{ width: "100%", height: "100%" }} src="/assets/partners/etfbook.png" alt="partner" />
                </div>
              </div>
            </div>
          </section>
          <div className="pb-4">
            <div className="container">
              <h2 className="h3 pt-5 pb-md-3 pb-lg-4 mb-md-4 heading-orange">Contact</h2>
              <div className="flext ">
                <div className="flex  ">
                  <div className="flex gap-1 mb-2">
                    <p className="bold-text">Name:</p>
                    <p className="flex">Warren Sergeant, CFO, Fineqia International</p>
                  </div>
                </div>
                <div className="flex  ">
                  <div className="flex gap-1 mb-2">
                    <p className="bold-text">Phone Number:</p>
                    <p className="flex">+423 235 58 58</p>
                  </div>
                </div>
                <div className="flex  ">
                  <div className="flex gap-1 mb-2">
                    <p className="bold-text">Email ID:</p>
                    <p className="flex">etn@fineqia.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="container">
              <h2 ref={sectionRefs[SECTIONS.TRADING_INFORMATION]} className="h3 pt-5 pb-md-3 pb-lg-4 mb-md-4 heading-orange">Disclaimer</h2>
              <p>
                The content of this website and any marketing material has been created by Fineqia AG intended only to provide general and preliminary information to investors and presents the Product(s) in a summarized form. It is intended for general informational purposes only and does not constitute a prospectus, an offer document, an offer of securities, a solicitation for investment, tax advice, or any offer to sell any product, item, or asset (whether digital or otherwise). The information on this website and the marketing materials may not be exhaustive and does not imply any element of a contractual relationship. Fineqia AG, Liechtenstein and its associated and affiliated companies assume no liability with regards to any investment, divestment or retention decision taken by the investor on the basis of this information or the marketing materials. Views and opinions expressed are current as of the date of this information and are subject to change with market conditions. Certain statements contained herein may constitute projections, forecasts, and other forward-looking statements, which do not reflect actual results. Fineqia AG and its associated and affiliated companies make no representation or warranty, express or implied regarding the advisability of investing in securities or Cryptoassets generally or in the Product(s) mentioned in this information or any marketing materials or the ability of any underlying Index, if applicable, to track the performance of the relevant Cryptoassets.
              </p>
              <p>Professional investors are encouraged to independently assess the market dynamics of Bitcoin and the associated indices to make informed investment decisions, considering the inherent volatility and risks.</p>
              <p>Prospective investors should read the prospectus in connection with the Final Terms and KID before making any investment decision in order to fully understand the potential risks and rewards of deciding to invest in the securities. Investing is subject to risk, including the possible total loss of principal up to the entire invested amount and the extreme volatility that the Products(s) may experience. The approval of the Prospectus should not be construed as an endorsement of the securities offered or admitted to trading on a Regulated Market.</p>
              <p>No part of the information or materials may be reproduced in any form, or referred to in any other publication, without express written permission of Fineqia AG.Fineqia AG, Werdenbergerweg 11, LI-9490 Vaduz, Principality of Liechtenstein. Competent authority: Financial Market Authority Liechtenstein (FMA).</p>
              <p>MarketVector™” is a trademark of MarketVector Indexes GmbH and is used under license.
                All rights in the MarketVector™ Bitcoin Yield Index (if referenced) vest in MarketVector or its
                licensors. MarketVector does not sponsor, promote, or endorse the product described herein.</p>

            </div>
          </div>
        </div>
      </Layout>
    </>
  );
}

export async function getStaticPaths() {
  const response = await fetchContent({
    components: ["productsEtp"],
  });
  const getContent = (type) => response.find((item) => item.type === type);
  const content = getContent("productsEtp");
  const regions = getRegions();

  const paths = regions
    .flatMap((region) =>
      content.data.items.map((item) => ({
        params: { region, id: item.fields.productIdName }
      }))
    );

  return {
    paths,
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const response = await fetchContent({
    components: ["productsEtp", "socialMedia"],
  });
  const getContent = (type) => response.find((item) => item.type === type);
  const content = getContent("productsEtp");
  const socialContent = getContent("socialMedia");

  // Fix for docs
  content.data.items = content.data.items.map((item) => {
    const documentation = item.fields.productDocumentation;
    delete item.fields.productDocumentation;
    return { ...item, documentation };
  });

  const product = content.data.items.find((item) => item.fields.productIdName === params.id) || {};

  return {
    props: {
      product: product?.fields || null,
      documentation: product?.documentation || null,
      socialContent: socialContent || null,
    },
    revalidate: 300,
  };
}