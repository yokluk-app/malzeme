{
const UIIC={"u-fire":"M17.66 11.2C17.43 10.9 17.15 10.64 16.89 10.38C16.22 9.78 15.46 9.35 14.82 8.72C13.33 7.26 13 4.85 13.95 3C13 3.23 12.17 3.75 11.46 4.32C8.87 6.4 7.85 10.07 9.07 13.22C9.11 13.32 9.15 13.42 9.15 13.55C9.15 13.77 9 13.97 8.8 14.05C8.57 14.15 8.33 14.09 8.14 13.93C8.08 13.88 8.04 13.83 8 13.76C6.87 12.33 6.69 10.28 7.45 8.64C5.78 10 4.87 12.3 5 14.47C5.06 14.97 5.12 15.47 5.29 15.97C5.43 16.57 5.7 17.17 6 17.7C7.08 19.43 8.95 20.67 10.96 20.92C13.1 21.19 15.39 20.8 17.03 19.32C18.86 17.66 19.5 15 18.56 12.72L18.43 12.46C18.22 12 17.66 11.2 17.66 11.2M14.5 17.5C14.22 17.74 13.76 18 13.4 18.1C12.28 18.5 11.16 17.94 10.5 17.28C11.69 17 12.4 16.12 12.61 15.23C12.78 14.43 12.46 13.77 12.33 13C12.21 12.26 12.23 11.63 12.5 10.94C12.69 11.32 12.89 11.7 13.13 12C13.9 13 15.11 13.44 15.37 14.8C15.41 14.94 15.43 15.08 15.43 15.23C15.46 16.05 15.1 16.95 14.5 17.5H14.5Z","u-heart":"M12,21.35L10.55,20.03C5.4,15.36 2,12.27 2,8.5C2,5.41 4.42,3 7.5,3C9.24,3 10.91,3.81 12,5.08C13.09,3.81 14.76,3 16.5,3C19.58,3 22,5.41 22,8.5C22,12.27 18.6,15.36 13.45,20.03L12,21.35Z","u-heart-broken":"M12,21.35L10.55,20.03C5.4,15.36 2,12.27 2,8.5C2,5.41 4.42,3 7.5,3C8.17,3 8.82,3.12 9.44,3.33L13,9.35L9,14.35L12,21.35V21.35M16.5,3C19.58,3 22,5.41 22,8.5C22,12.27 18.6,15.36 13.45,20.03L12,21.35L11,14.35L15.5,9.35L12.85,4.27C13.87,3.47 15.17,3 16.5,3Z","u-star":"M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.62L12,2L9.19,8.62L2,9.24L7.45,13.97L5.82,21L12,17.27Z","u-trophy":"M18 2C17.1 2 16 3 16 4H8C8 3 6.9 2 6 2H2V11C2 12 3 13 4 13H6.2C6.6 15 7.9 16.7 11 17V19.08C8 19.54 8 22 8 22H16C16 22 16 19.54 13 19.08V17C16.1 16.7 17.4 15 17.8 13H20C21 13 22 12 22 11V2H18M6 11H4V4H6V11M20 11H18V4H20V11Z","u-dumbbell":"M20.57,14.86L22,13.43L20.57,12L17,15.57L8.43,7L12,3.43L10.57,2L9.14,3.43L7.71,2L5.57,4.14L4.14,2.71L2.71,4.14L4.14,5.57L2,7.71L3.43,9.14L2,10.57L3.43,12L7,8.43L15.57,17L12,20.57L13.43,22L14.86,20.57L16.29,22L18.43,19.86L19.86,21.29L21.29,19.86L19.86,18.43L22,16.29L20.57,14.86Z","u-lock":"M12,17A2,2 0 0,0 14,15C14,13.89 13.1,13 12,13A2,2 0 0,0 10,15A2,2 0 0,0 12,17M18,8A2,2 0 0,1 20,10V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V10C4,8.89 4.9,8 6,8H7V6A5,5 0 0,1 12,1A5,5 0 0,1 17,6V8H18M12,3A3,3 0 0,0 9,6V8H15V6A3,3 0 0,0 12,3Z","u-home":"M12,3L20,9V21H15V14H9V21H4V9L12,3Z","u-bookshelf":"M9 3V18H12V3H9M12 5L16 18L19 17L15 4L12 5M5 5V18H8V5H5M3 19V21H21V19H3Z","u-account":"M12,19.2C9.5,19.2 7.29,17.92 6,16C6.03,14 10,12.9 12,12.9C14,12.9 17.97,14 18,16C16.71,17.92 14.5,19.2 12,19.2M12,5A3,3 0 0,1 15,8A3,3 0 0,1 12,11A3,3 0 0,1 9,8A3,3 0 0,1 12,5M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12C22,6.47 17.5,2 12,2Z","u-gamepad":"M7,6H17A6,6 0 0,1 23,12A6,6 0 0,1 17,18C15.22,18 13.63,17.23 12.53,16H11.47C10.37,17.23 8.78,18 7,18A6,6 0 0,1 1,12A6,6 0 0,1 7,6M6,9V11H4V13H6V15H8V13H10V11H8V9H6M15.5,12A1.5,1.5 0 0,0 14,13.5A1.5,1.5 0 0,0 15.5,15A1.5,1.5 0 0,0 17,13.5A1.5,1.5 0 0,0 15.5,12M18.5,9A1.5,1.5 0 0,0 17,10.5A1.5,1.5 0 0,0 18.5,12A1.5,1.5 0 0,0 20,10.5A1.5,1.5 0 0,0 18.5,9Z","u-bolt":"M11 15H6L13 1V9H18L11 23V15Z","u-timer":"M12,20A7,7 0 0,1 5,13A7,7 0 0,1 12,6A7,7 0 0,1 19,13A7,7 0 0,1 12,20M19.03,7.39L20.45,5.97C20,5.46 19.55,5 19.04,4.56L17.62,6C16.07,4.74 14.12,4 12,4A9,9 0 0,0 3,13A9,9 0 0,0 12,22C17,22 21,17.97 21,13C21,10.88 20.26,8.93 19.03,7.39M11,14H13V8H11M15,1H9V3H15V1Z","u-sword":"M6.2,2.44L18.1,14.34L20.22,12.22L21.63,13.63L19.16,16.1L22.34,19.28C22.73,19.67 22.73,20.3 22.34,20.69L21.63,21.4C21.24,21.79 20.61,21.79 20.22,21.4L17,18.23L14.56,20.7L13.15,19.29L15.27,17.17L3.37,5.27V2.44H6.2M15.89,10L20.63,5.26V2.44H17.8L13.06,7.18L15.89,10M10.94,15L8.11,12.13L5.9,14.34L3.78,12.22L2.37,13.63L4.84,16.1L1.66,19.29C1.27,19.68 1.27,20.31 1.66,20.7L2.37,21.41C2.76,21.8 3.39,21.8 3.78,21.41L7,18.23L9.44,20.7L10.85,19.29L8.73,17.17L10.94,15Z","u-voice":"M9,5A4,4 0 0,1 13,9A4,4 0 0,1 9,13A4,4 0 0,1 5,9A4,4 0 0,1 9,5M9,15C11.67,15 17,16.34 17,19V21H1V19C1,16.34 6.33,15 9,15M16.76,5.36C18.78,7.56 18.78,10.61 16.76,12.63L15.08,10.94C15.92,9.76 15.92,8.23 15.08,7.05L16.76,5.36M20.07,2C24,6.05 23.97,12.11 20.07,16L18.44,14.37C21.21,11.19 21.21,6.65 18.44,3.63L20.07,2Z","u-chest":"M5,4H19A3,3 0 0,1 22,7V11H15V10H9V11H2V7A3,3 0 0,1 5,4M11,11H13V13H11V11M2,12H9V13L11,15H13L15,13V12H22V20H2V12Z","u-volume":"M14,3.23V5.29C16.89,6.15 19,8.83 19,12C19,15.17 16.89,17.84 14,18.7V20.77C18,19.86 21,16.28 21,12C21,7.72 18,4.14 14,3.23M16.5,12C16.5,10.23 15.5,8.71 14,7.97V16C15.5,15.29 16.5,13.76 16.5,12M3,9V15H7L12,20V4L7,9H3Z","u-target":"M11,2V4.07C7.38,4.53 4.53,7.38 4.07,11H2V13H4.07C4.53,16.62 7.38,19.47 11,19.93V22H13V19.93C16.62,19.47 19.47,16.62 19.93,13H22V11H19.93C19.47,7.38 16.62,4.53 13,4.07V2M11,6.08V8H13V6.09C15.5,6.5 17.5,8.5 17.92,11H16V13H17.91C17.5,15.5 15.5,17.5 13,17.92V16H11V17.91C8.5,17.5 6.5,15.5 6.08,13H8V11H6.09C6.5,8.5 8.5,6.5 11,6.08M12,11A1,1 0 0,0 11,12A1,1 0 0,0 12,13A1,1 0 0,0 13,12A1,1 0 0,0 12,11Z","u-chevdown":"M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z","u-flag":"M14.4,6H20V16H13L12.6,14H7V21H5V4H14L14.4,6M14,14H16V12H18V10H16V8H14V10L13,8V6H11V8H9V6H7V8H9V10H7V12H9V10H11V12H13V10L14,12V14M11,10V8H13V10H11M14,10H16V12H14V10Z","u-medal":"M20,2H4V4L9.81,8.36C6.14,9.57 4.14,13.53 5.35,17.2C6.56,20.87 10.5,22.87 14.19,21.66C17.86,20.45 19.86,16.5 18.65,12.82C17.95,10.71 16.3,9.05 14.19,8.36L20,4V2M14.94,19.5L12,17.78L9.06,19.5L9.84,16.17L7.25,13.93L10.66,13.64L12,10.5L13.34,13.64L16.75,13.93L14.16,16.17L14.94,19.5Z","u-crown":"M5 16L3 5L8.5 10L12 4L15.5 10L21 5L19 16H5M19 19C19 19.6 18.6 20 18 20H6C5.4 20 5 19.6 5 19V18H19V19Z","u-keyboard":"M4,5A2,2 0 0,0 2,7V17A2,2 0 0,0 4,19H20A2,2 0 0,0 22,17V7A2,2 0 0,0 20,5H4M4,7H20V17H4V7M5,8V10H7V8H5M8,8V10H10V8H8M11,8V10H13V8H11M14,8V10H16V8H14M17,8V10H19V8H17M5,11V13H7V11H5M8,11V13H10V11H8M11,11V13H13V11H11M14,11V13H16V11H14M17,11V13H19V11H17M8,14V16H16V14H8Z","u-puzzle":"M20.5,11H19V7C19,5.89 18.1,5 17,5H13V3.5A2.5,2.5 0 0,0 10.5,1A2.5,2.5 0 0,0 8,3.5V5H4A2,2 0 0,0 2,7V10.8H3.5C5,10.8 6.2,12 6.2,13.5C6.2,15 5,16.2 3.5,16.2H2V20A2,2 0 0,0 4,22H7.8V20.5C7.8,19 9,17.8 10.5,17.8C12,17.8 13.2,19 13.2,20.5V22H17A2,2 0 0,0 19,20V16H20.5A2.5,2.5 0 0,0 23,13.5A2.5,2.5 0 0,0 20.5,11Z","u-checkc":"M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z","u-closec":"M12,2C17.53,2 22,6.47 22,12C22,17.53 17.53,22 12,22C6.47,22 2,17.53 2,12C2,6.47 6.47,2 12,2M15.59,7L12,10.59L8.41,7L7,8.41L10.59,12L7,15.59L8.41,17L12,13.41L15.59,17L17,15.59L13.41,12L17,8.41L15.59,7Z","u-share":"M18,16.08C17.24,16.08 16.56,16.38 16.04,16.85L8.91,12.7C8.96,12.47 9,12.24 9,12C9,11.76 8.96,11.53 8.91,11.3L15.96,7.19C16.5,7.69 17.21,8 18,8A3,3 0 0,0 21,5A3,3 0 0,0 18,2A3,3 0 0,0 15,5C15,5.24 15.04,5.47 15.09,5.7L8.04,9.81C7.5,9.31 6.79,9 6,9A3,3 0 0,0 3,12A3,3 0 0,0 6,15C6.79,15 7.5,14.69 8.04,14.19L15.16,18.34C15.11,18.55 15.08,18.77 15.08,19C15.08,20.61 16.39,21.91 18,21.91C19.61,21.91 20.92,20.61 20.92,19A2.92,2.92 0 0,0 18,16.08Z","u-cog":"M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z","u-school":"M12,3L1,9L12,15L21,10.09V17H23V9M5,13.18V17.18L12,21L19,17.18V13.18L12,17L5,13.18Z","u-list":"M3,5H9V11H3V5M5,7V9H7V7H5M11,7H21V9H11V7M11,15H21V17H11V15M5,20L1.5,16.5L2.91,15.09L5,17.17L9.59,12.59L11,14L5,20Z","u-images":"M22,16V4A2,2 0 0,0 20,2H8A2,2 0 0,0 6,4V16A2,2 0 0,0 8,18H20A2,2 0 0,0 22,16M11,12L13.03,14.71L16,11L20,16H8M2,6V20A2,2 0 0,0 4,22H18V20H4V6","u-speed":"M12,16A3,3 0 0,1 9,13C9,11.88 9.61,10.9 10.5,10.39L20.21,4.77L14.68,14.35C14.18,15.33 13.17,16 12,16M12,3C13.81,3 15.5,3.5 16.97,4.32L14.87,5.53C14,5.19 13,5 12,5A8,8 0 0,0 4,13C4,15.21 4.89,17.21 6.34,18.65H6.35C6.74,19.04 6.74,19.67 6.35,20.06C5.96,20.45 5.32,20.45 4.93,20.07V20.07C3.12,18.26 2,15.76 2,13A10,10 0 0,1 12,3M22,13C22,15.76 20.88,18.26 19.07,20.07V20.07C18.68,20.45 18.05,20.45 17.66,20.06C17.27,19.67 17.27,19.04 17.66,18.65V18.65C19.11,17.2 20,15.21 20,13C20,12 19.81,11 19.46,10.1L20.67,8C21.5,9.5 22,11.18 22,13Z","u-cal":"M19,19H5V8H19M19,3H18V1H16V3H8V1H6V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3M16.53,11.06L15.47,10L10.59,14.88L8.47,12.76L7.41,13.82L10.59,17L16.53,11.06Z","u-alert":"M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z","u-undo":"M13.5,7A6.5,6.5 0 0,1 20,13.5A6.5,6.5 0 0,1 13.5,20H10V18H13.5C16,18 18,16 18,13.5C18,11 16,9 13.5,9H7.83L10.91,12.09L9.5,13.5L4,8L9.5,2.5L10.92,3.91L7.83,7H13.5M6,18H8V20H6V18Z","u-flash":"M7,2V13H10V22L17,10H13L17,2H7Z","u-book2":"M19 2L14 6.5V17.5L19 13V2M6.5 5C4.55 5 2.45 5.4 1 6.5V21.16C1 21.41 1.25 21.66 1.5 21.66C1.6 21.66 1.65 21.59 1.75 21.59C3.1 20.94 5.05 20.5 6.5 20.5C8.45 20.5 10.55 20.9 12 22C13.35 21.15 15.8 20.5 17.5 20.5C19.15 20.5 20.85 20.81 22.25 21.56C22.35 21.61 22.4 21.59 22.5 21.59C22.75 21.59 23 21.34 23 21.09V6.5C22.4 6.05 21.75 5.75 21 5.5V19C19.9 18.65 18.7 18.5 17.5 18.5C15.8 18.5 13.35 19.15 12 20V6.5C10.55 5.4 8.45 5 6.5 5Z","u-cards":"M11.19,2.25C10.93,2.25 10.67,2.31 10.42,2.4L3.06,5.45C2.04,5.87 1.55,7.04 1.97,8.05L6.93,20C7.24,20.77 7.97,21.23 8.74,21.25C9,21.25 9.27,21.22 9.53,21.1L16.9,18.05C17.65,17.74 18.11,17 18.13,16.25C18.14,16 18.09,15.71 18,15.45L13,3.5C12.71,2.73 11.97,2.26 11.19,2.25M14.67,2.25L18.12,10.6V4.25A2,2 0 0,0 16.12,2.25M20.13,3.79V12.82L22.56,6.96C22.97,5.94 22.5,4.78 21.47,4.36M11.19,4.22L16.17,16.24L8.78,19.3L3.8,7.29","u-back":"M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z","u-x":"M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z","u-check":"M9,20.42L2.79,14.21L5.62,11.38L9,14.77L18.88,4.88L21.71,7.71L9,20.42Z","u-plus":"M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z","u-swap":"M9,3L5,7H8V14H10V7H13M16,17V10H14V17H11L15,21L19,17H16Z","u-star4":"M12,1L9,9L1,12L9,15L12,23L15,15L23,12L15,9L12,1Z","u-hand":"M13 5C15.21 5 17 6.79 17 9C17 10.5 16.2 11.77 15 12.46V11.24C15.61 10.69 16 9.89 16 9C16 7.34 14.66 6 13 6S10 7.34 10 9C10 9.89 10.39 10.69 11 11.24V12.46C9.8 11.77 9 10.5 9 9C9 6.79 10.79 5 13 5M20 20.5C19.97 21.32 19.32 21.97 18.5 22H13C12.62 22 12.26 21.85 12 21.57L8 17.37L8.74 16.6C8.93 16.39 9.2 16.28 9.5 16.28H9.7L12 18V9C12 8.45 12.45 8 13 8S14 8.45 14 9V13.47L15.21 13.6L19.15 15.79C19.68 16.03 20 16.56 20 17.14V20.5M20 2H4C2.9 2 2 2.9 2 4V12C2 13.11 2.9 14 4 14H8V12L4 12L4 4H20L20 12H18V14H20V13.96L20.04 14C21.13 14 22 13.09 22 12V4C22 2.9 21.11 2 20 2Z","u-pencil2":"M14.06,9L15,9.94L5.92,19H5V18.08L14.06,9M17.66,3C17.41,3 17.15,3.1 16.96,3.29L15.13,5.12L18.88,8.87L20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18.17,3.09 17.92,3 17.66,3M14.06,6.19L3,17.25V21H6.75L17.81,9.94L14.06,6.19Z","u-eye":"M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9M12,4.5C17,4.5 21.27,7.61 23,12C21.27,16.39 17,19.5 12,19.5C7,19.5 2.73,16.39 1,12C2.73,7.61 7,4.5 12,4.5M3.18,12C4.83,15.36 8.24,17.5 12,17.5C15.76,17.5 19.17,15.36 20.82,12C19.17,8.64 15.76,6.5 12,6.5C8.24,6.5 4.83,8.64 3.18,12Z","u-shuffle":"M17,3L22.25,7.5L17,12L22.25,16.5L17,21V18H14.26L11.44,15.18L13.56,13.06L15.5,15H17V12L17,9H15.5L6.5,18H2V15H5.26L14.26,6H17V3M2,6H6.5L9.32,8.82L7.2,10.94L5.26,9H2V6Z","u-bulb":"M20,11H23V13H20V11M1,11H4V13H1V11M13,1V4H11V1H13M4.92,3.5L7.05,5.64L5.63,7.05L3.5,4.93L4.92,3.5M16.95,5.63L19.07,3.5L20.5,4.93L18.37,7.05L16.95,5.63M12,6A6,6 0 0,1 18,12C18,14.22 16.79,16.16 15,17.2V19A1,1 0 0,1 14,20H10A1,1 0 0,1 9,19V17.2C7.21,16.16 6,14.22 6,12A6,6 0 0,1 12,6M14,21V22A1,1 0 0,1 13,23H11A1,1 0 0,1 10,22V21H14M11,18H13V15.87C14.73,15.43 16,13.86 16,12A4,4 0 0,0 12,8A4,4 0 0,0 8,12C8,13.86 9.27,15.43 11,15.87V18Z","u-duo":"M16 17V19H2V17S2 13 9 13 16 17 16 17M12.5 7.5A3.5 3.5 0 1 0 9 11A3.5 3.5 0 0 0 12.5 7.5M15.94 13A5.32 5.32 0 0 1 18 17V19H22V17S22 13.37 15.94 13M15 4A3.39 3.39 0 0 0 13.07 4.59A5 5 0 0 1 13.07 10.41A3.39 3.39 0 0 0 15 11A3.5 3.5 0 0 0 15 4Z","u-tree":"M10,21V18H3L8,13H5L10,8H7L12,3L17,8H14L19,13H16L21,18H14V21H10Z","u-flask2":"M5,19A1,1 0 0,0 6,20H18A1,1 0 0,0 19,19C19,18.79 18.93,18.59 18.82,18.43L13,8.35V4H11V8.35L5.18,18.43C5.07,18.59 5,18.79 5,19M6,22A3,3 0 0,1 3,19C3,18.4 3.18,17.84 3.5,17.37L9,7.81V6A1,1 0 0,1 8,5V4A2,2 0 0,1 10,2H14A2,2 0 0,1 16,4V5A1,1 0 0,1 15,6V7.81L20.5,17.37C20.82,17.84 21,18.4 21,19A3,3 0 0,1 18,22H6M13,16L14.34,14.66L16.27,18H7.73L10.39,13.39L13,16M12.5,12A0.5,0.5 0 0,1 13,12.5A0.5,0.5 0 0,1 12.5,13A0.5,0.5 0 0,1 12,12.5A0.5,0.5 0 0,1 12.5,12Z","u-gem":"M16,9H19L14,16M10,9H14L12,17M5,9H8L10,16M15,4H17L19,7H16M11,4H13L14,7H10M7,4H9L8,7H5M6,2L2,8L12,22L22,8L18,2H6Z","u-skip":"M16,18H18V6H16M6,18L14.5,12L6,6V18Z","u-info":"M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z","u-chart":"M22,21H2V3H4V19H6V10H10V19H12V6H16V19H18V14H22V21Z","u-road":"M18,15A3,3 0 0,1 21,18A3,3 0 0,1 18,21C16.69,21 15.58,20.17 15.17,19H14V17H15.17C15.58,15.83 16.69,15 18,15M18,17A1,1 0 0,0 17,18A1,1 0 0,0 18,19A1,1 0 0,0 19,18A1,1 0 0,0 18,17M18,8A1.43,1.43 0 0,0 19.43,6.57C19.43,5.78 18.79,5.14 18,5.14C17.21,5.14 16.57,5.78 16.57,6.57A1.43,1.43 0 0,0 18,8M18,2.57A4,4 0 0,1 22,6.57C22,9.56 18,14 18,14C18,14 14,9.56 14,6.57A4,4 0 0,1 18,2.57M8.83,17H10V19H8.83C8.42,20.17 7.31,21 6,21A3,3 0 0,1 3,18C3,16.69 3.83,15.58 5,15.17V14H7V15.17C7.85,15.47 8.53,16.15 8.83,17M6,17A1,1 0 0,0 5,18A1,1 0 0,0 6,19A1,1 0 0,0 7,18A1,1 0 0,0 6,17M6,3A3,3 0 0,1 9,6C9,7.31 8.17,8.42 7,8.83V10H5V8.83C3.83,8.42 3,7.31 3,6A3,3 0 0,1 6,3M6,5A1,1 0 0,0 5,6A1,1 0 0,0 6,7A1,1 0 0,0 7,6A1,1 0 0,0 6,5M11,19V17H13V19H11M7,13H5V11H7V13Z"};
/* ---------- araçlar ---------- */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
Object.assign(IC,UIIC);
const ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[n]||IC['u-'+n]||''}"/></svg>`;
const low=s=>String(s).toLocaleLowerCase('tr');
const sh=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const one=a=>a[Math.random()*a.length|0];
const day=()=>{const d=new Date();return Math.floor((d.getTime()-d.getTimezoneOffset()*6e4)/864e5)};
const im=m=>`background-image:url(${m.p}.webp)`;
const mk2=s=>esc(s).replace(/\*([^*]+)\*/g,'<mark>$1</mark>');
const fold=s=>low(s).replace(/[çğıöşüâîû]/g,c=>({ç:'c',ğ:'g',ı:'i',ö:'o',ş:'s',ü:'u',â:'a',î:'i',û:'u'}[c])).replace(/[^a-z0-9]+/g,' ').trim();
const lev=(a,b)=>{const m=a.length,n=b.length;if(!m)return n;if(!n)return m;let p=[...Array(n+1).keys()];for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]==b[j-1]?0:1));p=c}return p[n]};
const rnd=s=>()=>{s=(s*16807)%2147483647;return(s-1)/2147483646};
const COST={0:'Henüz satışta değil',1:'Ucuz',2:'Orta fiyatlı',3:'Pahalı',v:'Fiyatı değişken'};
const nn=s=>low(s).replace(/\(.*?\)/g,'').replace(/\s+/g,' ').trim();

/* ---------- veri ---------- */
const IT={},PART=g=>g<5?0:g<7?1:2;
MATS.forEach(m=>{m.id='m'+m.p;m.kind='L';IT[m.id]=m});
const U=[];let curPart='';
LESKO.forEach(u=>{if(u.part){curPart=u.part;return}u.part=curPart;u.items=[];U.push(u);
  u.g.forEach(([g,it],gi)=>it.forEach(x=>{const o={id:u.id+':'+x[0].trim(),kind:'K',n:x[0].trim(),d:x[1],ex:x[2],fig:x[3],g:gi,gn:g,u};IT[o.id]=o;u.items.push(o)}))});
const FAMG=[[0,1],[0,1],[2,3,4],[2,3,4],[2,3,4],[5,6],[5,6],[7,8],[7,8],[9,10,11],[9,10,11],[9,10,11]];
const UCOL=[['#58cc02','#58a700'],['#ce82ff','#a568cc'],['#00cd9c','#00a47d'],['#ff9600','#d17b00'],['#1cb0f6','#1899d6'],['#ff86d0','#d469ad'],['#2b70c9','#1d5aa8'],['#ff4b4b','#d33131'],['#7b61ff','#5c45d6'],['#cc9a06','#a67c00'],['#13a9a0','#0e8780'],['#e5562b','#bf4220']];

/* ilerleme: st[id] = [kutu, tekrar günü, zaman] (aralıklı tekrar), st['_'+düğüm] = [seviye,0,zaman] */
const GAP=[0,1,3,7,16,35];let st={},ref=null,sync='local',tm=0,busy=false,dirty=false;
try{st=JSON.parse(localStorage.getItem('malzeme-v1')||'{}')}catch(e){}
/* oyun durumu */
const G0={xp:0,days:{},hearts:5,ht:0,hd:0,goal:30,snd:1,hon:1,course:'L',les:0,perf:0,typed:0,games:0,best:{},mis:{},qd:0,qp:{},qdone:{},seen:{},ts:0};
let G={...G0};try{Object.assign(G,JSON.parse(localStorage.getItem('malzeme-oyun')||'{}'))}catch(e){}
const merge=o=>{let c=false;for(const k in o)if(Array.isArray(o[k])&&(!st[k]||o[k][2]>st[k][2])){st[k]=o[k].map(Number);c=true}return c};
const push=async()=>{if(!ref)return;if(busy){dirty=true;return}busy=true;try{await ref.set({st,g:G})}catch(e){sync='local'}busy=false;if(dirty){dirty=false;push()}};
const store=()=>{try{localStorage.setItem('malzeme-v1',JSON.stringify(st));localStorage.setItem('malzeme-oyun',JSON.stringify(G))}catch(e){}clearTimeout(tm);tm=setTimeout(push,1200)};
const save=store,saveG=()=>{G.ts=Date.now();store()};
const mark=(id,ok)=>{const b=st[id]?st[id][0]:0,n=ok?Math.min(5,b+1):1;st[id]=[n,day()+GAP[n],Date.now()]};
const box=id=>st[id]?st[id][0]:0;
const due=(k)=>Object.keys(st).filter(x=>IT[x]&&st[x][1]<=day()&&(!k||k=='H'||IT[x].kind==k)).sort((a,b)=>st[a][1]-st[b][1]);
const pull=async()=>{try{const s=await ref.get();if(!s.exists)return;const d=s.data();let c=merge(d.st||{});if(d.g&&d.g.ts>G.ts){G={...G0,...d.g};c=true}if(c){try{localStorage.setItem('malzeme-v1',JSON.stringify(st));localStorage.setItem('malzeme-oyun',JSON.stringify(G))}catch(e){}if(!S)route()}sync='db'}catch(e){}};
(async()=>{try{if(!window.claude?.use)return;const[db,us]=await Promise.all([claude.use('db'),claude.use('user')]);const id=db&&us&&await us.id();if(!id)return;ref=db.doc('data/users/'+id+'/progress');await pull();if(Object.keys(st).length)push();if(!S)route();document.addEventListener('visibilitychange',()=>{if(!document.hidden)pull();else{clearTimeout(tm);push()}})}catch(e){}})();

/* ---------- kurslar: bölüm > ünite > düğüm ---------- */
const parts=(a,sz)=>{const k=Math.max(1,Math.ceil(a.length/sz)),o=[];let i=0;for(let j=0;j<k;j++){const c=Math.floor(a.length/k)+(j<a.length%k?1:0);o.push(a.slice(i,i+c));i+=c}return o};
const mkUnit=(c,u)=>{const ch=parts(u.items,c.id=='L'?3:4),N=[];let li=0;
  ch.forEach((items,i)=>{N.push({id:u.id+'-'+i,ty:'les',items,max:2,n:++li});
    if(i%2==1&&i<ch.length-1){N.push({id:u.id+'-p'+i,ty:'prac',items:ch.slice(0,i+1).flat(),max:1});if(!N.some(x=>x.ty=='chest'))N.push({id:u.id+'-c',ty:'chest',items:[],max:1})}});
  N.push({id:u.id+'-p',ty:'prac',items:u.items,max:1});N.push({id:u.id+'-t',ty:'test',items:u.items,max:1});
  N.forEach(n=>{n.unit=u;n.course=c});u.nodes=N;u.course=c;return u};
const COURSE={
 L:{id:'L',t:'Tasarım için Malzemeler',sh:'Lefteri',home:'lefteri',secs:[['Doğal',[0,1,2,3,4]],['Petrol bazlı',[5,6]],['Madenden çıkarılan',[7,8,9,10,11]]].map(([t,gs])=>({t,units:gs.map(g=>({id:'L'+g,t:GROUPS[g],g,items:MATS.filter(m=>m.g==g),col:UCOL[g]}))}))},
 K:{id:'K',t:'Malzeme ve Üretim Rehberi',sh:'Lesko',home:'lesko',secs:[]}};
{const ps=[];U.forEach((u,i)=>{let s=ps.find(x=>x.t==u.part);if(!s)ps.push(s={t:u.part,units:[]});u.col=UCOL[(i*5+4)%UCOL.length];u.t2=u.t;s.units.push(u)});COURSE.K.secs=ps}
const UNITS={};
Object.values(COURSE).forEach(c=>{c.units=[];c.secs.forEach((s,si)=>s.units.forEach(u=>{u.sec=si;u.no=c.units.length+1;c.units.push(mkUnit(c,u));UNITS[u.id]=u}));c.nodes=c.units.flatMap(u=>u.nodes)});
const NODES={};Object.values(COURSE).forEach(c=>c.nodes.forEach(n=>NODES[n.id]=n));
const lvl=n=>st['_'+n.id]?st['_'+n.id][0]:0,done=n=>lvl(n)>=n.max;
const setLvl=(n,v)=>{st['_'+n.id]=[Math.max(v,lvl(n)),0,Date.now()]};
const unitNext=u=>u.nodes.find(n=>!done(n));
const curNode=c=>c.nodes.find(n=>!done(n));
const itemsOf=k=>Object.values(IT).filter(i=>k=='H'||i.kind==k);
/* eski sürümden geçiş: bütün malzemeleri görülmüş ders 1. adımı bitmiş sayılır */
if(!st._v3){Object.values(COURSE).forEach(c=>c.nodes.forEach(n=>{if(n.ty=='les'&&n.items.every(i=>st[i.id])&&!lvl(n))st['_'+n.id]=[1,0,1]}));st._v3=[0,0,1];try{localStorage.setItem('malzeme-v1',JSON.stringify(st))}catch(e){}}

/* ---------- oyunlaştırma ---------- */
const hearts=()=>{if(!G.hon)return 99;const now=Date.now();if(G.hd!=day()){G.hearts=5;G.hd=day();G.ht=now}const R=20*6e4;while(G.hearts<5&&now-G.ht>=R){G.hearts++;G.ht+=R}if(G.hearts>=5)G.ht=now;return G.hearts};
const nextHeart=()=>Math.max(1,Math.ceil((20*6e4-(Date.now()-G.ht))/6e4));
const todayXP=()=>G.days[day()]||0;
const streak=()=>{let d=day(),n=0;if(!G.days[d])d--;while(G.days[d]>0){n++;d--}return n};
const bestStreak=()=>{const ds=Object.keys(G.days).map(Number).filter(d=>G.days[d]>0).sort((a,b)=>a-b);let b=0,c=0,p=null;ds.forEach(d=>{c=p!==null&&d==p+1?c+1:1;b=Math.max(b,c);p=d});return b};
const QT=[['les','2 ders bitir',2],['perf','1 dersi hatasız bitir',1],['combo','8 soruyu üst üste bil',8],['type','5 adı yazarak bil',5],['game','1 oyun oyna',1],['prac','1 alıştırma yap',1],['pairs','3 eşleştirmeyi hatasız yap',3]];
const quests=()=>{const d=day();if(G.qd!=d){G.qd=d;G.qp={};G.qdone={}}const r=rnd(d*7+3),a=[...QT].sort(()=>r()-.5).slice(0,2);return[['xp',`${G.goal} XP kazan`,G.goal],...a]};
const qval=q=>q[0]=='xp'?todayXP():(G.qp[q[0]]||0);
let qNew=[];
const qcheck=()=>{quests().forEach(q=>{if(qval(q)>=q[2]&&!G.qdone[q[0]]){G.qdone[q[0]]=1;qNew.push(q)}})};
const qev=(k,v=1,max)=>{quests();G.qp[k]=max?Math.max(G.qp[k]||0,v):(G.qp[k]||0)+v;qcheck()};
let stNew=false;
const addXP=n=>{if(n<=0)return;const d=day();if(!G.days[d])stNew=true;G.days[d]=(G.days[d]||0)+n;G.xp+=n;qcheck()};
const learned=k=>Object.values(IT).filter(i=>(!k||i.kind==k)&&box(i.id)>=1).length;
const BADGES=[
 ['fire','Alev',()=>bestStreak(),[3,7,30],'günlük seri'],
 ['bolt','Bilge',()=>G.xp,[100,500,2000],'XP'],
 ['school','Öğrenci',()=>G.les,[1,10,40],'ders'],
 ['target','Kusursuz',()=>G.perf,[1,5,20],'hatasız ders'],
 ['pencil2','Kalem',()=>G.typed,[10,50,200],'yazarak bildin'],
 ['tree','Ormancı',()=>MATS.filter(m=>m.g<2&&box(m.id)>=2).length,[5,12,18],'ahşap'],
 ['flask2','Simyacı',()=>learned('L'),[25,60,112],'malzeme'],
 ['cog','Usta',()=>learned('K'),[30,90,180],'Lesko kavramı'],
 ['sword','Düellocu',()=>G.games,[1,10,30],'oyun']];

/* ---------- soru üretimi ---------- */
const NW=m=>{const o=[];[m.n,m.x||''].join(' ').replace(/[()\/,+"]/g,' ').split(/[\s-]+/).filter(w=>w.length>1&&!/^(ve|ile|de|da)$/i.test(w)).forEach(w=>{const l=low(w);o.push(/^[A-ZÇĞİÖŞÜ0-9]{2,5}$/.test(w)?{x:l}:{s:l.length<=4?l.slice(0,3):l.slice(0,Math.max(4,l.length-2))})});return o};
const hide=(m,t)=>{const W=NW(m);return String(t).replace(/\*/g,'').split(/(\s+)/).map(k=>{const c=low(k).replace(/^[^a-zçğıöşüâîû0-9]+/,''),core=c.split(/['’]/)[0].replace(/[^a-zçğıöşüâîû0-9]+$/,'');return W.some(w=>w.x?core==w.x:c.startsWith(w.s))?'…':k}).join('')};
const mask=(x,t)=>{let d=t??x.d;const ws=low(x.n).replace(/\(.*?\)/g,' ').replace(/[()\/,-]/g,' ').split(/\s+/).filter(w=>w.length>3);ws.forEach(w=>{d=d.split(/(\s+)/).map(k=>low(k).replace(/^[^a-zçğıöşü0-9]+/,'').startsWith(w.slice(0,Math.max(4,w.length-2)))?'…':k).join('')});return d};
const GEN=/^(mobilya|zemin|kaplama|ambalaj|kâğıt|tekstil|kumaş|mücevher|oyuncak|dekoratif|kontrplak|sofra|yemek|tabak|kap|şişe)/;
const own=m=>low([m.t,m.h,m.i,...m.k,...m.u.map(u=>u[0])].join(' '));
const foreign=m=>{const T=own(m);for(const x of sh(MATS.filter(x=>PART(x.g)!=PART(m.g))))for(const u of sh(x.u)){const l=low(u[0]),w=l.split(/[ (']/)[0];if(w.length<3||GEN.test(l)||T.includes(w.slice(0,5))||hide(x,u[0])!=u[0])continue;return{u,x}}};
const full=f=>{const l=low(f[3]),w=low(f[1]).split(/[^a-zçğıöşüâîû0-9]+/).filter(x=>x.length>3||/\d/.test(x));return w.some(x=>l.includes(x.slice(0,5)))?f[3]:f[1].replace(/[.]$/,'')+'. '+f[3]};
const num=x=>+x.replace(/\./g,'').replace(',','.'),FAM={};
MATS.forEach(m=>{let x;if(m.g<2&&(x=m.k.join(' ').match(/(\d+)(?:-(\d+))? kg\/m³/))){m.fam='w';m.val=x[2]?(+x[1]+ +x[2])/2:+x[1]}else if(m.g>4&&m.g<9&&(x=m.m.match(/kg başına £([\d.,]+\d)(?:-([\d.,]+\d))?/i))){m.fam=m.g<7?'p':'t';m.val=x[2]?(num(x[1])+num(x[2]))/2:num(x[1])}if(m.fam)(FAM[m.fam]=FAM[m.fam]||[]).push(m)});
const val=m=>m.fam=='w'?Math.round(m.val)+' kg/m³':'£'+m.val.toLocaleString('tr',{maximumFractionDigits:2});
const TS=[60,65,74],KIND=m=>m.g<2?['yumuşak mı, sert mi?',['Yumuşak ahşap','Sert ahşap'],m.g]:(m.g==5||m.g==6)&&![71,81,73].includes(m.p)?['ısınınca tekrar erir mi?',['Erir, termoplastik','Erimez, termoset'],+TS.includes(m.p)]:(m.g==7||m.g==8)&&![101,102,104].includes(m.p)?['demir esaslı mı?',['Demir dışı','Demir esaslı'],m.g-7]:null;

/* kabul edilen adlar (yazma sorusu için) */
const names=it=>{const a=new Set([it.n]);if(it.kind=='L'&&it.x){a.add(it.x);it.x.split('/').forEach(s=>a.add(s.trim()));const p=it.x.match(/\(([^)]+)\)/);if(p){a.add(p[1]);a.add(it.x.replace(/\(.*?\)/,'').trim())}}
  if(it.kind=='K'){const p=it.n.match(/\(([^)]+)\)/);if(p){a.add(it.n.replace(/\(.*?\)/,'').trim());p[1].split(/[,/]/).forEach(s=>{if(s.trim().length>1)a.add(s.trim())})}}
  return[...a].filter(s=>s.length>1)};
const checkType=(inp,it)=>{const f=fold(inp);if(!f)return{ok:0};for(const a of names(it)){const g=fold(a);if(!g)continue;if(f==g)return{ok:1,exact:low(inp).trim().replace(/\s+/g,' ')==low(a),a}}
  for(const a of names(it)){const g=fold(a);const t=g.length<5?0:g.length<9?1:2;if(t&&lev(f,g)<=t)return{ok:1,typo:1,a}}return{ok:0}};

/* çeldirici seçimi: aynı aileden, mümkünse daha önce gördüklerinden; bir önceki sorunun cevabı asla şık olmaz */
const seenIt=(x,cx)=>!!st[x.id]||!!(cx&&cx.seen&&cx.seen.has(x.id));
const dist=(it,n=3,cx={})=>{const ex=cx.ex||new Set(),flt=cx.flt||(()=>true);let pool;
  if(it.kind=='L'){pool=MATS.filter(x=>FAMG[it.g].includes(x.g));if(pool.length<n+4)pool=[...pool,...MATS.filter(x=>PART(x.g)==PART(it.g)&&!pool.includes(x))]}
  else{pool=[...it.u.items];if(pool.length<n+3)pool=[...pool,...U.filter(u=>u.part==it.u.part&&u!=it.u).flatMap(u=>u.items)];if(pool.length<n+3)pool=[...pool,...U.filter(u=>u.part!=it.u.part).flatMap(u=>u.items)]}
  const used=new Set([nn(it.n)]);pool=pool.filter(x=>x!==it&&!ex.has(x.id)&&flt(x));
  const same=x=>it.kind=='L'?x.g==it.g:(x.u==it.u&&x.g==it.g),srt=a=>[...sh(a.filter(same)),...sh(a.filter(x=>!same(x)))];
  const A=srt(pool.filter(x=>seenIt(x,cx))),B=srt(pool.filter(x=>!seenIt(x,cx))),out=[];
  const add=x=>{const k=nn(x.n);if(out.length<n&&!used.has(k)){used.add(k);out.push(x)}};
  A.slice(0,2).forEach(add);B.forEach(add);A.forEach(add);return out};

const ugH=a=>`<div class="ugr">${a.map(([t,i])=>`<div>${ic(i)}${esc(t)}</div>`).join('')}</div>`;
const nameOpts=(it,cx,flt)=>{const d=dist(it,3,{...cx,flt});return d.length<2?null:sh([it,...d]).map(x=>[x.n,x==it])};

/* tek bir soru: tür adı + madde -> soru nesnesi ya da null */
const genL=(m,t,cx={})=>{
  if(t=='intro')return{k:'intro',it:m};
  if(t=='fact'){const f=one(m.f);return{k:'mc',two:1,it:m,nm:m,q:f[0],o:sh([[f[1],true],[f[2],false]]),rv:full(f)}}
  if(t=='p2n'){const o=nameOpts(m,cx);return o&&{k:'mc',it:m,img:m,t:'Bu hangi malzeme?',o}}
  if(t=='n2p'){const d=dist(m,3,cx);return d.length>2&&{k:'img',it:m,t:`Hangisi ${m.n}?`,o:sh([m,...d]).map(x=>[x,x==m])}}
  if(t=='clue'){const o=nameOpts(m,cx);return o&&{k:'mc',it:m,t:'Tarife uyan hangisi?',q:hide(m,m.q),o}}
  if(t=='icons'){const us=m.u.filter(u=>hide(m,u[0])==u[0]);const o=us.length>2&&nameOpts(m,cx);return o&&{k:'mc',it:m,t:'Bu ürünlerin ortak malzemesi hangisi?',uses:us,o}}
  if(t=='use'){const u=sh(m.u).find(u=>hide(m,u[0])==u[0]&&!GEN.test(low(u[0])));if(!u)return null;const s0=low(u[0]).split(/[ (']/)[0].slice(0,5);const o=nameOpts(m,cx,x=>!own(x).includes(s0));return o&&{k:'mc',it:m,icn:u[1],t:`${u[0]} için hangisini seçersin?`,o}}
  if(t=='pe'){const E=m.e.filter(x=>!/dezavantaj/i.test(x)),up=Math.random()<.5;const A=up?m.a:E,B=up?E:m.a;if(!A.length||B.length<2)return null;return{k:'mc',it:m,nm:m,t:`Hangisi ${m.n} için bir ${up?'artı':'eksi'}?`,o:sh([[one(A),true],...sh(B).slice(0,3).map(x=>[x,false])]),rv:`${up?'Artıları':'Eksileri'}: ${A.map(x=>'*'+x+'*').join(', ')}.`}}
  if(t=='multi'){const E=m.e.filter(x=>!/dezavantaj/i.test(x));if(m.a.length<2||!E.length)return null;const a=sh(m.a).slice(0,3),e=sh(E).slice(0,5-a.length);return{k:'multi',it:m,nm:m,t:`${m.n}: artıları seç`,sub:'Birden fazla doğru var.',o:sh([...a.map(x=>[x,true]),...e.map(x=>[x,false])]),rv:`Artıları: ${m.a.map(x=>'*'+x+'*').join(', ')}.`}}
  if(t=='odd'){const f=foreign(m),mine=sh(m.u).slice(0,3);if(!f||mine.length<3)return null;return{k:'mc',it:m,nm:m,t:`Hangisinde ${m.n} kullanılmaz?`,o:sh([[f.u[0],true],...mine.map(u=>[u[0],false])]),oi:1,rv:`*${f.u[0]}* için ${f.x.n} kullanılır. ${m.n}: ${m.u.map(u=>u[0]).join(', ')}.`}}
  if(t=='tf'){const y=Math.random()<.5,f=y?null:foreign(m),u=y?one(m.u):f&&f.u;if(!u)return null;return{k:'mc',two:1,it:m,nm:m,icn:u[1],t:`${u[0]} için ${m.n} kullanılır mı?`,o:[['Evet',y],['Hayır',!y]],rv:y?`Evet. ${m.n}: *${m.u.map(v=>v[0]).join(', ')}*.`:`Hayır, *${u[0]}* için ${f.x.n} kullanılır.`}}
  if(t=='cost'){if(![1,2,3].includes(+m.c))return null;return{k:'mc',it:m,nm:m,t:`${m.n} ucuz mu, pahalı mı?`,o:[['Ucuz',+m.c==1],['Orta',+m.c==2],['Pahalı',+m.c==3]],rv:`*${COST[m.c]}*.${m.fam&&m.fam!='w'?` Kilosu ${val(m)} (2014).`:''}`}}
  if(t=='vs'&&m.fam){const a=sh(FAM[m.fam].filter(x=>!(cx.ex&&cx.ex.has(x.id))&&(x.val>m.val?x.val/m.val:m.val/x.val)>(m.fam=='w'?1.25:1.6)))[0];if(!a)return null;const w=a.val>m.val?a:m,l=w==a?m:a;return{k:'img',cap:1,it:m,t:m.fam=='w'?'Hangisi daha ağır?':'Hangisinin kilosu daha pahalı?',o:sh([w,l]).map(x=>[x,x==w]),rv:`*${w.n}: ${val(w)}*. ${l.n}: ${val(l)}.`}}
  if(t=='kind'){if(cx.nokind)return null;const k=KIND(m);return k&&{k:'mc',two:1,it:m,nm:m,t:`${m.n} ${k[0]}`,o:k[1].map((x,i)=>[x,i==k[2]]),rv:`${m.n}: *${k[1][k[2]]}*.`}}
  if(t=='type')return{k:'type',it:m,img:m,t:'Bu malzemenin adını yaz'};
  if(t=='build'){const tk=m.n.split(/\s+/);if(tk.length<2)return genL(m,'type',cx);const ex=new Set(tk.map(low)),extra=sh(dist(m,6,cx).flatMap(x=>x.n.split(/\s+/)).filter(w=>!ex.has(low(w))&&w.length>1)).filter((w,i,a)=>a.findIndex(y=>low(y)==low(w))==i).slice(0,Math.max(2,5-tk.length));return{k:'build',it:m,img:m,t:'Adını kur',ans:tk,tiles:sh([...tk,...extra])}}
  if(t=='prod')return genL(m,m.n.trim().includes(' ')?'build':'type',cx);
  return null};
const genK=(x,t,cx={})=>{const u=x.u;
  if(t=='intro')return{k:'intro',it:x};
  if(t=='d2n'){const o=nameOpts(x,cx);return o&&{k:'mc',it:x,t:'Tarife uyan hangisi?',q:mask(x),o}}
  if(t=='ex2n'){const o=nameOpts(x,cx);return o&&{k:'mc',it:x,t:'Bu örnekler hangisine ait?',ex:mask(x,x.ex),o}}
  if(t=='grp'){if(cx.nogrp||u.g.length<2||u.g.some(g=>nn(g[0])==nn(x.n)))return null;return{k:'mc',it:x,t:`“${x.n}” hangi gruba girer?`,o:u.g.map(g=>[g[0],g[0]==x.gn]),two:u.g.length==2,rv:`${x.n}: *${x.gn}*. ${x.d}`}}
  if(t=='fig'){if(!x.fig)return null;const al=sh(Object.values(IT).filter(y=>y.fig&&y!=x&&y.fig!=x.fig&&!(cx.ex&&cx.ex.has(y.id))));const g=[...al.filter(y=>y.u==u),...al.filter(y=>y.u!=u)].slice(0,3);return{k:'mc',it:x,fig:x.fig,t:'Çizimdeki yöntem hangisi?',o:sh([x,...g]).map(y=>[y.n,y==x])}}
  if(t=='tf'){const y=Math.random()<.5,o=y?x:dist(x,1,cx)[0];if(!o||!o.ex)return null;return{k:'mc',two:1,it:x,t:`${x.n} için doğru örnek mi?`,ex:o.ex,o:[['Evet',y],['Hayır',!y]],rv:y?`Evet. ${x.n}: *${x.ex}*.`:`Hayır, bu örnekler ${o.n} için. ${x.n}: *${x.ex}*.`}}
  if(t=='multi'){if(u.g.length<2)return null;const ins=u.items.filter(y=>y.g==x.g),out=u.items.filter(y=>y.g!=x.g);if(ins.length<2||out.length<2)return null;const a=sh(ins).slice(0,Math.min(3,ins.length)),b=sh(out).slice(0,5-a.length);if(!a.includes(x))a[0]=x;return{k:'multi',it:x,t:`Hangileri “${x.gn}” grubunda?`,sub:'Birden fazla doğru var.',o:sh([...a.map(y=>[y.n,true]),...b.map(y=>[y.n,false])]),rv:`${x.gn}: ${ins.map(y=>'*'+y.n+'*').join(', ')}.`}}
  if(t=='type'||t=='build'||t=='prod'){const base=x.n.replace(/\(.*?\)/g,'').trim(),tk=base.split(/\s+/);
    if(tk.length<2||t=='type')return{k:'type',it:x,t:'Adını yaz',q:mask(x),sub:x.gn};
    const ex=new Set(tk.map(low)),extra=sh(dist(x,6,cx).flatMap(y=>y.n.replace(/\(.*?\)/g,'').trim().split(/\s+/)).filter(w=>!ex.has(low(w))&&w.length>1)).filter((w,i,a)=>a.findIndex(y=>low(y)==low(w))==i).slice(0,Math.max(2,5-tk.length));
    return{k:'build',it:x,t:'Adını kur',q:mask(x),ans:tk,tiles:sh([...tk,...extra])}}
  if(t=='vol'&&u.id=='adet'){const[n,k]=one(VOLS.slice(1)),y=sh(VOLD.filter(v=>k>=v[1]&&k<v[2]))[0],no=sh(VOLD.filter(v=>!(k>=v[1]&&k<v[2]))).slice(0,3);if(!y)return null;return{k:'mc',it:x,t:`Yılda ${n} adet üreteceksin. Hangisi bu adede uygun?`,o:sh([y,...no]).map(v=>[v[0],v==y]),rv:`*${y[0]}*, yılda ${n} adet için kitaptaki aralığın içinde.`}}
  return null};
const gen=(it,t,cx)=>{const c=it.kind=='L'?genL(it,t,cx):genK(it,t,cx);if(c&&!c.ty)c.ty=t;return c};
const genAny=(it,ts,cx)=>{const cn=cx&&cx.cnt||{};ts=[...ts].sort((a,b)=>(cn[a]||0)-(cn[b]||0));for(const t of ts){const c=gen(it,t,cx);if(c)return c}return gen(it,it.kind=='L'?'p2n':'d2n',cx)||gen(it,it.kind=='L'?'fact':'ex2n',cx)};

/* eşleştirme: ad <-> fotoğraf / kullanım / örnek */
const pairsQ=(items,mode)=>{items=[...new Set(items)].slice(0,5);if(items.length<3)return null;let R;
  if(mode=='use'){R=[];const usedL=new Set();for(const m of items){const u=sh(m.u).find(u=>hide(m,u[0])==u[0]&&!usedL.has(low(u[0]))&&!items.some(o=>o!=m&&own(o).includes(low(u[0]).split(/[ (']/)[0].slice(0,5))));if(!u)return pairsQ(items,'photo');usedL.add(low(u[0]));R.push({id:m.id,u})}}
  else if(mode=='ex')R=items.map(x=>({id:x.id,tx:mask(x,x.ex)}));
  else R=items.map(m=>({id:m.id,ph:m}));
  return{k:'pairs',it:items[0],its:items,mode,R}};

/* sıralama: aynı madde art arda gelmesin */
const spread=list=>{const out=[];let pool=[...list];while(pool.length){const last=out[out.length-1];let i=pool.findIndex(c=>!last||!c.it||!last.it||c.it!==last.it||c.k=='pairs');if(i<0)i=0;out.push(pool.splice(i,1)[0])}return out};

/* sırayla üret: her soruda bir öncekinin cevabı çeldirici olamaz */
const build=(plan,cx)=>{const q=[];let prev=null;for(const[it,ts]of plan){if(ts=='pairs'){const p=pairsQ(it,it[0].kind=='L'?(cx.pm||'photo'):'ex');if(p){q.push(p);prev=null}continue}
  const ex=new Set();if(prev&&prev.it)ex.add(prev.it.id);if(prev&&prev.o&&prev.k=='img')prev.o.forEach(o=>o[1]&&ex.add(o[0].id));
  const c=Array.isArray(ts)?genAny(it,ts,{...cx,ex}):gen(it,ts,{...cx,ex});if(c){q.push(c);prev=c;cx.cnt=cx.cnt||{};cx.cnt[c.ty]=(cx.cnt[c.ty]||0)+1;if(c.ty=='grp')cx.nogrp=(cx.nogrp||0)+1;if(c.ty=='kind')cx.nokind=1}if(ts=='intro')cx.seen.add(it.id)}return q};

const TL=['n2p','p2n','clue','icons','use','pe','tf','odd'],HL=['clue','icons','use','odd','vs','cost','pe','tf'],TK=['d2n','ex2n','tf','fig','grp'],HK=['d2n','ex2n','fig','tf','grp','vol'];
/* 1. adım: tanış */
const planTanis=items=>{const L=items[0].kind=='L',p=[];
  items.forEach((m,i)=>{p.push([m,'intro']);p.push([m,L?'fact':sh(['tf','ex2n','d2n'])]);if(i>0)p.push([items[i-1],sh(L?['n2p','p2n']:['d2n','ex2n'])])});
  if(items.length>1)p.push([items[items.length-1],sh(L?['n2p','p2n','clue']:['d2n','ex2n'])]);
  const pi=items.length>=3?items:[...items,...dist(items[0],4-items.length,{seen:new Set(items.map(i=>i.id))}).filter(x=>st[x.id])];
  if(pi.length>=3)p.push([pi,'pairs']);
  const rv=spreadPlan(sh(items).map(m=>[m,sh(L?TL:TK)]));p.push(...rv);
  if(L){const m=one(items);p.push([m,['multi','pe']])}else{const m=one(items);p.push([m,['multi','tf','d2n']])}
  return p};
const spreadPlan=pl=>{const o=[];let pool=[...pl];while(pool.length){const last=o[o.length-1];let i=pool.findIndex(x=>!last||x[0]!==last[0]);if(i<0)i=0;o.push(pool.splice(i,1)[0])}return o};
/* 2. adım: hatırla (üretim ağırlıklı) */
const planHatirla=items=>{const L=items[0].kind=='L',p=[];items.forEach(m=>{p.push([m,'prod']);p.push([m,sh(L?HL:HK)]);p.push([m,sh(L?['n2p','p2n','fact','tf']:['ex2n','tf','grp','d2n'])])});
  const pl=spreadPlan(sh(p));const k=Math.min(pl.length,2+(Math.random()*3|0));pl.splice(k,0,[items,'pairs']);
  pl.push([one(items),L?['multi','odd','pe']:['multi','tf','d2n']]);return pl};
/* alıştırma: zayıf ve unutulmaya yüz tutanlar önce; kutu büyüdükçe sorular zorlaşır */
const typesFor=(it,mix)=>{const b=box(it.id),L=it.kind=='L';if(L)return b<2?sh(['p2n','n2p','fact','tf','pe',...(mix?['kind']:[])]):b<3?sh(['clue','icons','use','odd','cost','vs',...(mix?['kind']:[])]):b<4?sh(['prod','clue','multi','icons','vs']):sh(['prod','prod','multi','odd','clue']);
  return b<2?sh(['ex2n','d2n','grp','tf','fig','vol']):b<3?sh(['d2n','fig','multi','grp','vol']):sh(['prod','d2n','multi','ex2n'])};
const planMix=(items,n,mix)=>{const pl=spreadPlan(items.slice(0,n).map(it=>[it,typesFor(it,mix)]));const uq=[...new Set(items)];if(uq.length>=4&&n>=8){const L=uq.filter(i=>i.kind=='L'),K=uq.filter(i=>i.kind=='K');const g=L.length>=3?sh(L).slice(0,4):K.length>=3?sh(K).slice(0,4):null;if(g)pl.splice(Math.min(pl.length,3+(Math.random()*4|0)),0,[g,'pairs'])}return pl};
const pickWeighted=(items,n)=>{const w=items.map(i=>({i,s:(box(i.id)||0)*2+(st[i.id]&&st[i.id][1]<=day()?-3:0)+(G.mis[i.id]?-2:0)+Math.random()*2.5}));return w.sort((a,b)=>a.s-b.s).slice(0,n).map(x=>x.i)};

/* ---------- sayfalar ---------- */
const go=h=>{if(location.hash==='#'+h||(h===''&&!location.hash))route();else location.hash=h};
const C=()=>COURSE[G.course]||COURSE.L;
const TABS=[['yol','home','Öğren'],['alistir','dumbbell','Alıştır'],['oyunlar','gamepad','Oyunlar'],['kitaplik','bookshelf','Kitaplık'],['profil','account','Profil']];
const nav=on=>{const n=due(G.course).length;$('#nav').innerHTML=`<div class="lg">Malzeme<br>Çalış</div>`+TABS.map(([h,i,t])=>`<button data-go="${h}" class="${on==h?'on':''}" ${on==h?'aria-current="page"':''}>${ic(i)}<span>${t}</span>${h=='alistir'&&n?`<b class="n">${n>99?'99+':n}</b>`:''}</button>`).join('')};
const topbar=()=>{const s=streak(),h=hearts();return `<header class="tb"><button class="crs" data-go="" aria-label="Kitap değiştir"><span class="cv ${G.course}">${ic(G.course=='L'?'book-open-variant':'cog')}</span>${C().sh}${ic('chevdown')}</button><span class="tbi fi ${todayXP()?'':'off'}" title="Günlük seri">${ic('fire')}${s}</span><span class="tbi xp" title="Bugünkü XP">${ic('bolt')}${todayXP()}</span><span class="tbi hp" title="Can">${ic('heart')}${G.hon?h:'∞'}</span></header>`};
const KCOVER=`<svg viewBox="0 0 400 190" fill="none" stroke="#fff" stroke-width="2"><path d="M200 44V66M70 88V66H330V88M200 66V88M70 122V176M200 122V176M330 122V176M70 146H84M200 146H214M330 146H344"/><g stroke="none" font-size="15" font-weight="800" text-anchor="middle" font-family="Nun,Nunito,sans-serif"><path fill="#fff" d="M120 10H280V44H120Z"/><text x="200" y="32" fill="#17566c">Malzemeler</text><path fill="#b7e1e8" d="M16 88H124V122H16ZM146 88H254V122H146ZM276 88H384V122H276Z"/><text x="70" y="110" fill="#17566c">Metaller</text><text x="200" y="110" fill="#17566c">Plastikler</text><text x="330" y="110" fill="#17566c">Kompozitler</text></g><g stroke="none" font-size="13" fill="#fff" font-family="Nun,Nunito,sans-serif"><text x="90" y="151">Demirli</text><text x="220" y="151">Termoset</text><text x="348" y="151">Metal</text></g></svg>`;
const COVER=[63,14,72,24,83,73,57,66,90,80,12,102,123,67,78];
const cprog=c=>{const n=c.nodes.filter(x=>x.ty=='les'),d=n.reduce((a,x)=>a+lvl(x),0);return Math.round(d/(n.length*2)*100)};
const fmtTime=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
const qCard=()=>`<div class="box"><div class="h3" style="margin-bottom:12px">Günlük görevler</div><div class="qs">${quests().map(q=>{const v=Math.min(qval(q),q[2]),ok=v>=q[2];return `<div class="qi ${ok?'ok':''}">${ic(ok?'checkc':'bolt')}<b>${q[1]}</b><div class="qb"><i style="width:${v/q[2]*100}%"></i><span>${v} / ${q[2]}</span></div></div>`}).join('')}</div></div>`;
const goalCard=()=>{const x=todayXP(),g=G.goal;return `<div class="box"><div class="h3">Günlük hedef</div><p class="mu sm" style="margin:2px 0 10px">${x>=g?'Bugünkü hedefi tamamladın.':`Hedefe ${g-x} XP kaldı.`}</p><div class="qb" style="height:18px"><i style="width:${Math.min(100,x/g*100)}%;background:var(--o)"></i><span style="color:#7a4600;line-height:18px">${x} / ${g} XP</span></div></div>`};
const streakCard=()=>{const s=streak();return `<div class="box" style="display:flex;gap:12px;align-items:center"><span style="font-size:44px;color:${todayXP()?'var(--o)':'var(--m2)'}">${ic('fire')}</span><div><div class="h2">${s} günlük seri</div><p class="mu sm">${todayXP()?'Bugün çalıştın, seri sürüyor.':s?'Bugün bir ders yap, seri bozulmasın.':'Bir ders bitir, seri başlasın.'}</p></div></div>`};

const pages={
 ''(){const a=learned('L'),b=learned('K');
  return `<div class="home"><h1 class="h1">Bugün hangisine çalışalım?</h1><div class="bks">
  <button class="bk L" data-crs="L"><div class="cvr">${COVER.map(p=>`<i style="background-image:url(${p}.webp)"></i>`).join('')}</div><div class="bd"><b>Tasarım için Malzemeler</b><span>Chris Lefteri. ${a?`112 malzemenin ${a} tanesini öğrendin.`:'112 malzeme, fotoğrafıyla ve hikâyesiyle.'}</span><div class="pbar"><i style="width:${cprog(COURSE.L)}%"></i></div><span class="db go">${a?'Devam et':'Başla'}</span></div></button>
  <button class="bk K" data-crs="K"><div class="cvr">${KCOVER}</div><div class="bd"><b>Malzeme ve Üretim Rehberi</b><span>Jim Lesko. ${b?`${Object.values(IT).filter(i=>i.kind=='K').length} kavramın ${b} tanesini öğrendin.`:`Temel seviye, ${U.length} konu. Ne nasıl ayrılır, nasıl üretilir.`}</span><div class="pbar"><i style="width:${cprog(COURSE.K)}%"></i></div><span class="db go">${b?'Devam et':'Başla'}</span></div></button></div></div>`},
 yol(){const c=C(),cur=curNode(c);let h='',sec=-1;
  c.units.forEach(u=>{if(u.sec!=sec){sec=u.sec;h+=`<div class="sct">${c.secs[sec].t}</div>`}
   const nx=unitNext(u),[c1,c2]=u.col,X=[0,44,70,44,0,-44,-70,-44];
   h+=`<section class="unt" id="u_${u.id}" style="--c:${c1};--d:${c2}"><div class="uh"><div><small>Ünite ${u.no}</small><b>${esc(u.t)}</b></div><button class="gb" data-go="${c.id=='L'?'kitaplik/'+u.g:'u-'+u.id}">${ic('book2')}Rehber</button></div><div class="pth">${u.nodes.map((n,i)=>{const L=lvl(n),dn=done(n),nxt=n==nx,lk=!dn&&!nxt,isc=n==cur;
    const ico=n.ty=='prac'?'dumbbell':n.ty=='test'?'trophy':n.ty=='chest'?'chest':dn?'check':'star';
    return `<div class="nw ${isc?'cur':''}" style="--x:${X[i%8]}px">${isc?`<span class="bub">Başla</span>`:''}${nxt&&n.max>1?`<span class="rg" style="--p:${L/n.max}"></span>`:''}<button class="nd ${lk?'lk':''} ${dn?'dn':''} ${n.ty=='test'||n.ty=='chest'?'big':''}" data-nd="${n.id}" aria-label="${esc(nodeTitle(n))}">${ic(ico)}</button></div>`}).join('')}</div></section>`});
  return `${topbar()}<div class="pgrid"><div class="pw">${h}</div><aside class="pside">${streakCard()}${goalCard()}${qCard()}</aside></div>`},
 alistir(){const k=pr.c,d=due(k).length,mis=Object.keys(G.mis).filter(x=>IT[x]&&(k=='H'||IT[x].kind==k)).length;
  return `${topbar()}<div class="pg"><h1 class="h1">Alıştır</h1><div class="chips">${[['L','Lefteri'],['K','Lesko'],['H','İki kitap']].map(([v,t])=>`<button data-prc="${v}" class="${k==v?'on':''}">${t}</button>`).join('')}</div>
  <div class="hub"><button class="hc big" style="--hc:var(--b)" data-pr="kisisel"><span class="ico">${ic('target')}</span><b>Kişisel alıştırma</b><span>Unutmak üzere olduklarını ve zayıf kaldıklarını karışık sorar.${G.hon?' Bir can geri verir.':''}</span><em>${d?`${d} kart tekrar bekliyor`:'+10 XP'}</em></button>
  <button class="hc" style="--hc:var(--r)" data-pr="hata" ${mis?'':'disabled'}><span class="ico">${ic('undo')}</span><b>Hatalarım</b><span>${mis?`Yanlış yaptığın ${mis} madde. Doğru bildikçe listeden düşer.`:'Henüz hata yok. Yanlış yaptıkların burada toplanır.'}</span>${mis?'<em>Hatalarını çalış</em>':''}</button>
  <div class="hc" style="--hc:var(--p)"><span class="ico">${ic('shuffle')}</span><b>Karışık soru</b><span>15 soru, istediğin konudan.</span><div style="grid-column:1/3"><div class="chips scr">${TOP(k).map(([v,t])=>`<button data-qk="${v}" class="${pr.qk==v?'on':''}">${esc(t)}</button>`).join('')}</div><button class="db" style="--bc:var(--p);--bs:#a568cc;width:100%" data-pr="karisik">Başla</button></div></div>
  <div class="hc" style="--hc:var(--o)"><span class="ico">${ic('list')}</span><b>Deneme sınavı</b><span>Arada doğru yanlış göstermez, sonuç en sonda çıkar.</span><div style="grid-column:1/3"><div class="chips">${[['a','Hepsi'],['s','Çalıştıklarım']].map(([v,t])=>`<button data-ex="${v}" class="${pr.ex==v?'on':''}">${t}</button>`).join('')}${[10,20,40].map(v=>`<button data-exn="${v}" class="${pr.n==v?'on':''}">${v} soru</button>`).join('')}</div><button class="db or" style="width:100%" data-pr="deneme">Başlat</button></div></div></div><p class="note" id="em" role="status"></p></div>`},
 oyunlar(){const b=G.best;
  return `${topbar()}<div class="pg wd"><h1 class="h1">Oyunlar</h1><p class="mu" style="margin-top:4px">Oyunlarda can gitmez. Puanın XP olarak yazılır.</p><div class="gms">
  ${[['eslestir','puzzle','#ce82ff','Eşleştirme çılgınlığı','Süre bitmeden ad ile fotoğrafı eşleştir. Her eşleşmede yenisi gelir.',b.mm?`Rekor: ${b.mm}`:'Tek kişilik'],
     ['hiz','bolt','#1cb0f6','Hız turu','60 saniyede olabildiğince çok soru. Doğru cevap süre kazandırır.',b.hz?`Rekor: ${b.hz}`:'Tek kişilik'],
     ['ipucu','bulb','#ff9600','İpucu oyunu','İpuçları zordan kolaya açılır. Ne kadar erken bilirsen o kadar puan.',b.ip?`Rekor: ${b.ip}`:'Tek kişilik'],
     ['duello','sword','#ff4b4b','Düello','Telefon masada, iki kişi karşılıklı. Doğruya ilk basan puanı alır.','2 kişi'],
     ['sozlu','voice','#58cc02','Sözlü düello','Şık yok. Biri soruyor, öteki aklından cevaplıyor. Soran puanlıyor.','2 kişi']]
   .map(([id,i,c,t,d,e])=>`<button class="hc" style="--hc:${c}" data-go="g-${id}"><span class="ico">${ic(i)}</span><b>${t}</b><span>${d}</span><em>${e}</em></button>`).join('')}</div></div>`},
 profil(){const s=streak(),ws=[...Array(7)].map((_,i)=>day()-6+i),mx=Math.max(G.goal,...ws.map(d=>G.days[d]||0)),DN=['Pz','Pt','Sa','Ça','Pe','Cu','Ct'];
  return `${topbar()}<div class="pg"><h1 class="h1">Profil</h1><div class="sts" style="margin-top:14px">
   <div class="st"><span style="color:var(--o)">${ic('fire')}</span><div><b>${s}</b><span>Günlük seri</span></div></div>
   <div class="st"><span style="color:var(--yd)">${ic('bolt')}</span><div><b>${G.xp}</b><span>Toplam XP</span></div></div>
   <div class="st"><span style="color:var(--g)">${ic('school')}</span><div><b>${G.les}</b><span>Biten ders</span></div></div>
   <div class="st"><span style="color:var(--b)">${ic('flask2')}</span><div><b>${learned('L')}<small class="mu" style="font-size:14px">/112</small></b><span>Lefteri malzemesi</span></div></div></div>
   <div class="box" style="margin-top:16px"><div class="h3">Bu hafta</div><div class="wk">${ws.map(d=>{const x=G.days[d]||0;return `<div class="${d==day()?'td':''}"><span>${x||''}</span><i style="height:${Math.max(4,x/mx*90)}px"></i>${DN[new Date((d)*864e5).getUTCDay()]}</div>`}).join('')}</div></div>
   <div style="margin-top:16px">${qCard()}</div>
   <div class="h2" style="margin:26px 0 12px">Rozetler</div><div class="bdg">${BADGES.map(([i,t,f,tiers,u])=>{const v=f(),lv=tiers.filter(x=>v>=x).length,nx=tiers[lv];return `<div class="${lv?'':'no'}"><span>${ic(i)}</span><b>${t}${lv?` ${'I'.repeat(lv)}`:''}</b><span>${nx?`${Math.min(v,nx)} / ${nx} ${u}`:`Tamam, ${v} ${u}`}</span></div>`}).join('')}</div>
   <div class="h2" style="margin:26px 0 6px">Ayarlar</div><div class="set">
   <div><div class="cap" style="margin-top:8px">Günlük hedef</div><div class="chips">${[[10,'Rahat'],[20,'Normal'],[30,'Ciddi'],[50,'Çılgın']].map(([v,t])=>`<button data-goal="${v}" class="${G.goal==v?'on':''}">${t} ${v} XP</button>`).join('')}</div></div>
   <button class="tg ${G.snd?'on':''}" data-tg="snd"><span>Sesler</span><i></i></button>
   <button class="tg ${G.hon?'on':''}" data-tg="hon"><span>Can sistemi<br><small class="mu">Kapalıyken derste yanlış can götürmez.</small></span><i></i></button></div>
   <div class="h2" style="margin:26px 0 6px">Başka cihaz</div><p class="mu">${sync=='db'?'İlerlemen hesabında saklanıyor, telefonda da bilgisayarda da aynı.':'İlerlemen bu cihazda saklanıyor. Başka cihaza bağlantıyla taşıyabilirsin.'}</p><button class="lnk" data-cy="1">${ic('share')}Başka cihaza taşı</button><p id="cm" class="sm" role="status"></p>${note?`<p style="margin-top:8px"><b>${note}</b></p>`:''}</div>`},
 kitaplik(){return `<div class="old"><div class="w"><h1>Kitaplık</h1><label class="se">${ic('magnify')}<input id="qq" type="search" placeholder="Malzeme, ürün ya da özellik ara" aria-label="Ara" value="${esc(lib.q)}"></label><div class="ch" id="gf"><button data-g="" class="${lib.g===''?'on':''}">Hepsi</button>${GROUPS.map((g,i)=>`<button data-g="${i}" class="${lib.g===i?'on':''}">${g}</button>`).join('')}</div><button class="lk" data-rnd="1" style="margin-top:4px">Rastgele bir malzeme aç</button><div id="rr"></div></div></div>`}
};
const pr={c:'L',qk:'L',ex:'a',n:20},lib={q:'',g:''};let note='';
const TOP=k=>k=='K'?[['K','Bütün Lesko'],['ks','Çalıştıklarım'],...U.map(u=>['u:'+u.id,u.t])]:k=='H'?[['H','İki kitap'],['hs','Çalıştıklarım']]:[['L','Bütün Lefteri'],['ls','Çalıştıklarım'],...GROUPS.map((g,i)=>[String(i),g])];
const poolOf=k=>k=='H'?itemsOf('H'):k=='hs'?itemsOf('H').filter(i=>st[i.id]):k=='K'?itemsOf('K'):k=='ks'?itemsOf('K').filter(i=>st[i.id]):k.startsWith('u:')?UNITS[k.slice(2)].items:k=='L'?MATS:k=='ls'?MATS.filter(m=>st[m.id]):MATS.filter(m=>String(m.g)==k);
const nodeTitle=n=>n.ty=='les'?n.items.map(i=>i.n).join(', '):n.ty=='prac'?'Ünite alıştırması':n.ty=='test'?'Ünite sınavı':'Sandık';
const nodePop=n=>{const u=n.unit,nx=unitNext(u),L=lvl(n),dn=done(n),lk=!dn&&n!=nx;let t=nodeTitle(n),p='',b='';
  if(n.ty=='les'){p=dn?'Tamamlandı. İstersen tekrar oyna.':L==0?`Ders ${n.n}, 1. adım: tanış. Yeni malzemeleri görüp ilk sorularını çözeceksin.`:`Ders ${n.n}, 2. adım: hatırla. Bu sefer adlarını kendin yazacaksın.`;b=dn?'Pekiştir +5 XP':'Başla +10 XP'}
  if(n.ty=='prac'){p=dn?'Tamamlandı. Tekrar edebilirsin.':`Ünitede şimdiye kadar gördüklerin karışık gelir.`;b=dn?'Tekrar et +5 XP':'Başla +10 XP'}
  if(n.ty=='test'){p=dn?'Ünite kupası senin. İstersen bir daha dene.':'Ünitedeki her şeyden sorular. Üç yanlışta sınav biter.';b=dn?'Tekrar dene':'Sınava gir +20 XP'}
  if(n.ty=='chest'){p=dn?'Açıldı.':lk?'Önceki dersleri bitirince açılır.':'Öncekileri bitirdin, sandık senin.';b=dn?'':lk?'':'Aç'}
  if(lk&&n.ty!='chest'){p='Sırası daha gelmedi. Önceki dersleri bitirmeden de başlayabilirsin.';b='Yine de başla'}
  return `<div class="pop ${lk?'lk':''}" role="dialog"><b>${esc(t)}</b><p>${p}</p>${b?`<button class="db" data-start="${n.id}">${b}</button>`:''}</div>`};

const libr=()=>{const q=low(lib.q.trim()),r=MATS.filter(m=>(lib.g===''||m.g===lib.g)&&(!q||low([m.n,m.x,m.h,m.t,...m.k.filter(k=>!/^(Zayıf|Düşük|Sınırlı)/.test(k)),...m.a,...m.u.map(u=>u[0])].join(' ')).includes(q))).sort((a,b)=>q?low(b.n+b.x).includes(q)-low(a.n+a.x).includes(q):0),k=q?Object.values(IT).filter(x=>x.kind=='K'&&low(x.n+' '+x.d+' '+x.ex).includes(q)).slice(0,12):[];
  $('#rr').innerHTML=`<div class="gd">${r.map(m=>`<button data-go="m-${m.p}"><i style="${im(m)}"></i>${m.n}</button>`).join('')}</div>${k.length?`<h2 style="margin-top:34px">Lesko’da</h2><div class="lx">${k.map(x=>`<button data-go="u-${x.u.id}"><b>${x.n}</b>. ${x.d}</button>`).join('')}</div>`:''}${!r.length&&!k.length?'<p style="margin-top:24px">Bu aramayla eşleşen bir şey yok.</p>':''}`};
const card=(m,full)=>`<div class="mc"><div class="ph" style="${im(m)}" role="img" aria-label="${esc(m.n)} örneği"></div><div><h2 class="nm">${m.n}</h2><p class="mut">${[m.x,GROUPS[m.g],COST[m.c]].filter(Boolean).join(', ')}</p><p class="hk">${m.h}</p><div class="ug">${m.u.map(([t,i])=>`<div>${ic(i)}${t}</div>`).join('')}</div><div class="pm"><div><strong aria-label="Artıları">+</strong><ul>${m.a.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div><div><strong aria-label="Eksileri">−</strong><ul>${m.e.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div></div><div class="ds"><details ${full?'open':''}><summary>Hikâyesi</summary><div>${esc(m.i)}</div></details><details><summary>Anahtar özellikler</summary><div><ul class="kl">${m.k.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div></details><details><summary>Tipik kullanım alanları</summary><div>${esc(m.t)}</div></details><details><summary>Maliyet ve kaynak</summary><div>${esc(m.m)} ${/£/.test(m.m)?'(Kitabın 2014 fiyatı.)':''}<br><br>${esc(m.s)}</div></details></div></div></div>`;
const unitPage=u=>`<div class="old"><div class="w"><button class="back" data-go="yol">${ic('arrow-left')}Yol</button><div class="top"><div><h1>${u.t}</h1><p class="mut">${u.s}</p></div><button class="btn" data-ut="${u.id}">Bu konudan soru sor</button></div>${u.fig?'<div class="fx" id="fx"></div>':''}<div class="tr"><div class="rt">${u.root}</div><div class="cols" style="--n:${u.g.length}">${u.g.map((g,gi)=>`<div class="col"><h3>${g[0]}</h3><ul>${u.items.filter(x=>x.g==gi).map((x,i)=>`<li class="${gi==0&&i==0?'o':''}"><button data-x="1" aria-expanded="${gi==0&&i==0}">${x.n}</button><div><p>${x.d}</p><p>Örnek: ${x.ex}</p>${FIG(x.fig)}</div></li>`).join('')}</ul></div>`).join('')}</div></div>${u.items.some(x=>x.fig)?'<p class="mut sm" style="margin-top:18px">Çizimlerde gri kalıp ya da takım, turuncu malzeme, siyah ok hareket.</p>':''}<button class="btn" data-ut="${u.id}" style="margin-top:26px">Bu konudan soru sor</button></div></div>`;
const GSET={
 eslestir:['Eşleştirme çılgınlığı','Soldaki adı sağdaki fotoğrafla (Lesko’da örnekle) eşleştir. 75 saniye. Yanlış eşleşme 3 saniye götürür.'],
 hiz:['Hız turu','60 saniye. Doğru cevap +2 saniye, yanlış cevap -3 saniye.'],
 ipucu:['İpucu oyunu','Her turda gizli bir madde var. İpuçları zordan kolaya açılır. Ne kadar erken bilirsen o kadar puan: 4, 3, 2, 1. Yanlış cevap 1 puan götürür.'],
 duello:['Düello','Telefonu ikinizin arasına, masaya koyun. Aynı soru iki tarafta da çıkar. Doğruya ilk basan puanı alır, yanlışa basan o turda bir daha basamaz.'],
 sozlu:['Sözlü düello','Tek telefon, iki kişi. Sırayla biri soruyor, öteki şıksız cevaplıyor. Soran cevabı açıp puanlıyor: bildi 2, yarım 1, bilemedi 0. Sonda bilinemeyenler bir daha sorulur.']};
const gsetup=id=>{const[t,d]=GSET[id],two=id=='duello'||id=='sozlu',k=pr.c;
  return `${topbar()}<div class="pg"><button class="back2" data-go="oyunlar">${ic('back')}Oyunlar</button><h1 class="h1">${t}</h1><p style="margin-top:8px;font-weight:600">${d}</p><div class="setup">
  ${two?`<div class="two"><label class="inp"><span>1. oyuncu</span><input id="ika" value="${esc(ik.a)}" placeholder="Adı" autocomplete="off"></label><label class="inp"><span>2. oyuncu</span><input id="ikb" value="${esc(ik.b)}" placeholder="Adı" autocomplete="off"></label></div>`:''}
  <div><div class="cap">Kitap</div><div class="chips">${[['L','Lefteri'],['K','Lesko'],...(id=='ipucu'?[]:[['H','İkisi']])].map(([v,t])=>`<button data-prc="${v}" class="${k==v?'on':''}">${t}</button>`).join('')}</div></div>
  <div><div class="cap">Konu</div><div class="chips scr">${TOP(k).map(([v,t])=>`<button data-qk="${v}" class="${pr.qk==v?'on':''}">${esc(t)}</button>`).join('')}</div></div>
  ${id=='duello'||id=='sozlu'||id=='ipucu'?`<div><div class="cap">${id=='ipucu'?'Kaç tur':id=='duello'?'Kaç soru':'Kişi başı kaç soru'}</div><div class="chips">${(id=='duello'?[7,11,15]:id=='ipucu'?[5,10,15]:[5,8,12]).map(v=>`<button data-gn="${v}" class="${gn(id)==v?'on':''}">${v}</button>`).join('')}</div></div>`:''}
  <button class="db" data-gs="${id}">Başla</button><p class="note" id="em" role="status"></p></div></div>`};
let ik={a:'',b:'',n:8,d:11,ip:10};try{Object.assign(ik,JSON.parse(localStorage.getItem('malzeme-ikili')||'{}'))}catch(e){}
const keep=()=>{try{localStorage.setItem('malzeme-ikili',JSON.stringify(ik))}catch(e){}};
const gn=id=>id=='duello'?ik.d:id=='ipucu'?ik.ip:ik.n;

function route(){let h=decodeURIComponent(location.hash.slice(1)),m;
  if(m=h.match(/^al-([\w-]+)$/)){unpack(m[1]);history.replaceState(null,'','#profil');h='profil'}else if(h!='profil')note='';
  if({tekrar:1,deneme:1}[h])h='alistir';if(h=='ikili')h='g-sozlu';if(h=='ipucu')h='g-ipucu';if(h=='lefteri'){G.course='L';h='yol'}if(h=='lesko'){G.course='K';h='yol'}
  const V=$('#v');openPop=null;$('#nav').style.display=h===''?'none':'';
  if((m=h.match(/^m-(\d+)$/))&&IT['m'+m[1]]){nav('kitaplik');const x=IT['m'+m[1]],j=MATS.indexOf(x),pv=MATS[(j+MATS.length-1)%MATS.length],nx=MATS[(j+1)%MATS.length];V.innerHTML=`<div class="old"><div class="w"><button class="back" data-go="kitaplik">${ic('arrow-left')}Kitaplık</button>${card(x,1)}<div class="pn"><button data-go="m-${pv.p}">${ic('arrow-left')}<span>${pv.n}</span></button><button class="btn" data-one="${x.id}">Bundan soru sor</button><button data-go="m-${nx.p}"><span>${nx.n}</span>${ic('arrow-right')}</button></div></div></div>`}
  else if((m=h.match(/^u-(\w+)$/))&&UNITS[m[1]]&&UNITS[m[1]].course.id=='K'){const u=UNITS[m[1]];nav('yol');V.innerHTML=unitPage(u);if(u.fig)({curve:CURVE,pyramid:PYR,adet:VOL})[u.fig]($('#fx'))}
  else if((m=h.match(/^kitaplik\/(\d+)$/))){lib.g=+m[1];lib.q='';nav('kitaplik');V.innerHTML=pages.kitaplik();libr();$('#qq').oninput=e=>{lib.q=e.target.value;libr()}}
  else if((m=h.match(/^g-(\w+)$/))&&GSET[m[1]]){if(m[1]=='ipucu'&&pr.c=='H')pr.c='L';if(!TOP(pr.c).some(t=>t[0]==pr.qk))pr.qk=TOP(pr.c)[0][0];nav('oyunlar');V.innerHTML=gsetup(m[1])}
  else{let k=Object.hasOwn(pages,h)?h:'';if(k=='alistir'&&!TOP(pr.c).some(t=>t[0]==pr.qk))pr.qk=TOP(pr.c)[0][0];nav(k);V.innerHTML=pages[k]();document.body.classList.toggle('hm',k=='');if(k=='kitaplik'){libr();$('#qq').oninput=e=>{lib.q=e.target.value;libr()}}
    if(k=='yol'){const u=(curNode(C())||{}).unit;if(u&&!sessionStorage.getItem('sc'+G.course)){sessionStorage.setItem('sc'+G.course,1);const el=$('#u_'+u.id);if(el)setTimeout(()=>{const n=$('.bub',el)||el;n.scrollIntoView({block:'center'})},30);return}}}
  scrollTo(0,0)}
let openPop=null;

/* ---------- ses ---------- */
let AC=null;
const beep=(k)=>{if(!G.snd)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const t=AC.currentTime,N={ok:[[880,0,.09],[1318,.08,.16]],no:[[220,0,.18],[180,.1,.2]],done:[[523,0,.12],[659,.1,.12],[784,.2,.12],[1046,.3,.3]],tap:[[600,0,.03]],win:[[659,0,.1],[880,.1,.25]]}[k]||[];
  N.forEach(([f,s,d])=>{const o=AC.createOscillator(),g=AC.createGain();o.type=k=='no'?'triangle':'sine';o.frequency.value=f;g.gain.setValueAtTime(.0001,t+s);g.gain.exponentialRampToValueAtTime(k=='tap'?.05:.18,t+s+.015);g.gain.exponentialRampToValueAtTime(.0001,t+s+d);o.connect(g).connect(AC.destination);o.start(t+s);o.stop(t+s+d+.02)})}catch(e){}};
const confetti=()=>{const c=document.createElement('div');c.className='conf';const C=['#58cc02','#1cb0f6','#ff9600','#ff4b4b','#ce82ff','#ffc800'];for(let i=0;i<70;i++){const p=document.createElement('i');p.style.cssText=`left:${Math.random()*100}%;background:${one(C)};animation-duration:${1.6+Math.random()*1.6}s;animation-delay:${Math.random()*.4}s;transform:rotate(${Math.random()*360}deg)`;c.appendChild(p)}document.body.appendChild(c);setTimeout(()=>c.remove(),3800)};
const toast=t=>{const d=document.createElement('div');d.className='toast';d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),2200)};

/* ---------- oturum ---------- */
let S=null;
const PRAISE=['Harika!','Süper!','Aynen öyle!','Çok iyi!','Doğru!','Mükemmel!'];
const start=o=>{if(o.lives==null&&G.hon&&(o.mode=='les'||o.mode=='test')&&hearts()<1)return noHearts(true);
  S={i:0,mode:'les',wrong:new Set,ok:0,tot:0,combo:0,max:0,t0:Date.now(),rq:0,...o};S.base=S.q.filter(c=>c.k!='intro').length;document.body.classList.add('lock');step()};
const end=()=>{if(S&&S.timer)clearInterval(S.timer);S=null;$('#s').innerHTML='';document.body.classList.remove('lock')};
const graded=()=>S.q.filter(c=>c.k!='intro').length;
const progress=()=>{const g=S.q.slice(0,S.i).filter(c=>c.k!='intro').length;return Math.min(100,g/Math.max(1,graded())*100)};
const head=()=>{let r='';if(S.mode=='ip')r=`<span class="sc">${ic('star')}${S.score}</span>`;else if(S.mode=='ik')r=`<span class="sc">${esc(S.names[0])} ${S.sc[0]} - ${S.sc[1]} ${esc(S.names[1])}</span>`;else if(S.mode=='exam')r=`<span class="sc mu" style="font-size:15px">${S.i+1}/${S.q.length}</span>`;else if(S.lives!=null)r=`<span class="hp">${ic('heart')}${S.lives}</span>`;else if(S.mode=='les'||S.mode=='test')r=G.hon?`<span class="hp">${ic('heart')}${hearts()}</span>`:'';
  return `<header class="lh"><button class="x" data-quit="1" aria-label="Kapat">${ic('x')}</button><div class="pb"><i style="width:${S.mode=='ik'||S.mode=='ip'||S.mode=='exam'?S.i/S.q.length*100:progress()}%"></i></div>${r}</header>`};
const frame=(body,foot)=>{$('#s').innerHTML=`<div class="LS" role="dialog" aria-modal="true" aria-label="Ders">${head()}<div class="lb"><div class="lc">${body}</div></div><div class="lf" id="lf"><div>${foot}</div></div></div>`;$('.lb').scrollTop=0};
const chkBtn=(dis=1)=>`<button class="db" data-chk="1" ${dis?'disabled':''}>Kontrol et</button>`;
const nmH=m=>m.kind=='L'?`<div class="nmh"><i style="${im(m)}"></i><b>${esc(m.n)}</b></div>`:`<div class="nmh" style="padding:12px 14px"><b>${esc(m.n)}</b></div>`;
const optList=(c,cls='')=>`<div class="og ${c.two?'two':''} ${cls}">${c.o.map(([n],i)=>`<button class="oc" data-a="${i}"><span class="k">${i+1}</span><span>${esc(n)}</span></button>`).join('')}</div>`;

const step=()=>{const c=S.q[S.i];if(!c)return finish();c.sel=null;S.ans=false;
  if(c.k=='ip')return ipStep(c);if(c.k=='ik')return ikStep(c);
  const rq=c.rq?`<span class="pill rq">${ic('undo')}Önceki hata</span>`:'';
  if(c.k=='intro'){const m=c.it,L=m.kind=='L';
    return frame(`<div class="intro"><span class="pill">${ic('star4')}${L?'Yeni malzeme':'Yeni kavram'}</span>${L?`<div class="pic" style="${im(m)}"></div><h1 class="inm">${esc(m.n)}</h1><p class="ix">${[m.x,GROUPS[m.g],COST[m.c]].filter(Boolean).join(' - ')}</p><p class="ih">${esc(m.h)}</p>${ugH(m.u)}`:`<h1 class="inm" style="margin-top:8px">${esc(m.n)}</h1><p class="ix"><span class="chip">${esc(m.gn)}</span></p><p class="idsc">${esc(m.d)}</p><p class="iex"><b>Örnek:</b> ${esc(m.ex)}</p>${m.fig?`<div class="fig">${FIG(m.fig)}</div>`:''}`}</div>`,`<button class="db" data-nx="1">Devam</button>`)}
  if(c.k=='mc'){const top=`${rq}<h1 class="qt">${esc(c.t||'')}</h1>${c.img?`<div class="pic" style="${im(c.img)}"></div>`:''}${c.nm&&!c.img?nmH(c.nm):''}${c.icn?`<div class="big-ic">${ic(c.icn)}</div>`:''}${c.uses?ugH(c.uses):''}${c.fig?`<div class="fig">${FIG(c.fig)}</div>`:''}${c.ex?`<div class="ex"><small>Örnek</small>${esc(c.ex)}</div>`:''}${c.q?`<p class="qs2">${esc(c.q)}</p>`:''}`;
    return frame(top+optList(c),chkBtn())}
  if(c.k=='multi')return frame(`${rq}<h1 class="qt">${esc(c.t)}</h1>${c.nm?nmH(c.nm):''}<p class="mu" style="margin:-8px 0 14px">${esc(c.sub||'')}</p>${optList(c,'chk')}`,chkBtn());
  if(c.k=='img')return frame(`${rq}<h1 class="qt">${esc(c.t)}</h1><div class="og img">${c.o.map(([m],i)=>`<button class="oc" data-a="${i}" aria-label="${c.cap?esc(m.n):i+1+'. fotoğraf'}" style="position:relative"><i style="${im(m)}"></i>${c.cap?`<span>${esc(m.n)}</span>`:''}<span class="k">${i+1}</span></button>`).join('')}</div>`,chkBtn());
  if(c.k=='type')return frame(`${rq}<h1 class="qt">${esc(c.t)}</h1>${c.img?`<div class="pic" style="${im(c.img)}"></div>`:''}${c.q?`<p class="qs2">${esc(c.q)}</p>`:''}${c.sub?`<p class="mu" style="margin:-8px 0 12px">Grubu: ${esc(c.sub)}</p>`:''}<textarea class="ta" id="ta" rows="2" placeholder="Buraya yaz" autocomplete="off" autocapitalize="sentences" spellcheck="false"></textarea>`,`<button class="db gh" data-skip="1">Bilmiyorum</button>${chkBtn()}`);
  if(c.k=='build'){c.cur=[];return frame(`${rq}<h1 class="qt">${esc(c.t)}</h1>${c.img?`<div class="pic sm" style="${im(c.img)}"></div>`:''}${c.q?`<p class="qs2">${esc(c.q)}</p>`:''}<div class="ans" id="ans"></div><div class="bank">${c.tiles.map((w,i)=>`<button class="tl" data-tl="${i}">${esc(w)}</button>`).join('')}</div>`,`<button class="db gh" data-skip="1">Bilmiyorum</button>${chkBtn()}`)}
  if(c.k=='pairs'){c.left=sh(c.its);c.right=sh(c.R);c.got=new Set;c.bad=0;c.selL=c.selR=null;
    const rc=r=>r.ph?`<button class="oc ph" data-pr="${r.id}" data-sd="r" style="${im(r.ph)}" aria-label="Fotoğraf"></button>`:r.u?`<button class="oc us" data-pr="${r.id}" data-sd="r">${ic(r.u[1])}${esc(r.u[0])}</button>`:`<button class="oc tx" data-pr="${r.id}" data-sd="r">${esc(r.tx)}</button>`;
    return frame(`${rq}<h1 class="qt">Eşleri seç</h1><div class="pr2"><div class="col2">${c.left.map(m=>`<button class="oc" data-pr="${m.id}" data-sd="l">${esc(m.n)}</button>`).join('')}</div><div class="col2">${c.right.map(rc).join('')}</div></div>`,`<p class="mu" style="flex:1">${c.mode=='photo'?'Adı fotoğrafıyla eşleştir.':c.mode=='use'?'Malzemeyi kullanıldığı yerle eşleştir.':'Kavramı örneğiyle eşleştir.'}</p>`)}
};
/* seçim */
const selOpt=i=>{const c=S.q[S.i];if(S.ans||!c.o||!c.o[i])return;beep('tap');
  if(S.mode=='exam'){S.res.push([c.it,c.o[i][1],c]);$(`[data-a="${i}"]`).classList.add('sel');setTimeout(()=>{if(S){S.i++;step()}},180);return}
  if(S.mode=='hz')return hzAnswer(i);
  if(c.k=='multi'){c.sel=c.sel||new Set;c.sel.has(i)?c.sel.delete(i):c.sel.add(i);$(`[data-a="${i}"]`).classList.toggle('sel');$('[data-chk]').disabled=!c.sel.size;return}
  c.sel=i;$$('[data-a]').forEach(b=>b.classList.toggle('sel',+b.dataset.a==i));const k=$('[data-chk]');if(k)k.disabled=false;
  if(c.k=='ip')ipAnswer(c,i)};
const tile=i=>{const c=S.q[S.i];if(S.ans)return;const b=$(`[data-tl="${i}"]`);if(b.classList.contains('used'))return;beep('tap');c.cur.push(i);b.classList.add('used');drawAns(c)};
const untile=j=>{const c=S.q[S.i];if(S.ans)return;const i=c.cur.splice(j,1)[0];$(`[data-tl="${i}"]`).classList.remove('used');drawAns(c)};
const drawAns=c=>{$('#ans').innerHTML=c.cur.map((i,j)=>`<button class="tl" data-ut="${j}">${esc(c.tiles[i])}</button>`).join('');$('[data-chk]').disabled=!c.cur.length};
/* kontrol */
const check=()=>{const c=S.q[S.i];if(S.ans)return;let ok,extra='';
  if(c.k=='mc'){if(c.sel==null)return;ok=c.o[c.sel][1]}
  else if(c.k=='img'){if(c.sel==null)return;ok=c.o[c.sel][1]}
  else if(c.k=='multi'){if(!c.sel||!c.sel.size)return;ok=c.o.every(([,v],i)=>v==c.sel.has(i))}
  else if(c.k=='type'){const v=$('#ta').value;if(!v.trim())return;const r=checkType(v,c.it);ok=!!r.ok;if(ok&&(r.typo||!r.exact))extra=r.typo?`Küçük bir yazım hatası var. Doğrusu: *${c.it.n}*.`:`Doğrusu: *${r.a}*.`;if(ok){G.typed++;qev('type')}}
  else if(c.k=='build'){if(!c.cur.length)return;ok=c.cur.map(i=>low(c.tiles[i])).join(' ')==c.ans.map(low).join(' ');if(ok){G.typed++;qev('type')}}
  else return;
  S.ans=true;grade(c,ok,extra)};
const skip=()=>{const c=S.q[S.i];if(S.ans)return;S.ans=true;grade(c,false,'')};
const showMarks=(c,ok)=>{if(c.k=='mc'||c.k=='img'||c.k=='multi'){$$('[data-a]').forEach(b=>{const i=+b.dataset.a,r=c.o[i][1],s=c.k=='multi'?c.sel.has(i):c.sel==i;b.disabled=true;b.classList.remove('sel');if(r&&(s||!ok))b.classList.add('ok');else if(s&&!r)b.classList.add('no');else if(!r)b.classList.add('dim')})}
  if(c.k=='type')$('#ta').readOnly=true;if(c.k=='build')$$('.tl').forEach(b=>b.disabled=true)};
const answerText=c=>c.k=='mc'?c.o.find(o=>o[1])[0]:c.k=='img'?c.o.find(o=>o[1])[0].n:c.k=='multi'?c.o.filter(o=>o[1]).map(o=>o[0]).join(', '):c.k=='build'?c.ans.join(' '):c.it.n;
const explain=c=>c.rv?c.rv:c.it.kind=='L'?(c.it.h):`${c.it.n}: ${c.it.d}`;
const grade=(c,ok,extra)=>{S.tot++;showMarks(c,ok);
  if(ok){S.ok++;S.combo++;S.max=Math.max(S.max,S.combo);beep('ok');if([3,5,8,10,15,20,30].includes(S.combo))combo(S.combo)}
  else{S.combo=0;beep('no');S.wrong.add(c.it.id);G.mis[c.it.id]=Date.now();
    const prod=c.k=='type'||c.k=='build';if(S.lives!=null)S.lives--;else if(G.hon&&(S.mode=='les'||S.mode=='test')&&!prod)G.hearts=Math.max(0,hearts()-1);
    if((c.rq||0)<2&&S.mode!='test'&&S.mode!='hz'){const n=gen(c.it,c.ty||guessType(c),{seen:new Set(S.its.map(i=>i.id)),ex:new Set()})||{...c};S.q.push({...n,rq:(c.rq||0)+1})}
    const hp=$('.lh .hp');if(hp)hp.innerHTML=`${ic('heart')}${S.lives!=null?S.lives:G.hon?hearts():''}`}
  const lf=$('#lf');lf.className='lf '+(ok?'ok':'no');
  const ex=explain(c);
  lf.innerHTML=`<div><div class="fb" role="status"><div class="fbh"><span>${ic(ok?'check':'x')}</span>${ok?one(PRAISE):'Doğru cevap:'}</div>${ok?'':`<p class="ca">${esc(answerText(c))}</p>`}${extra?`<p>${mk2(extra)}</p>`:''}${ex&&(!ok||c.rv)?`<p>${mk2(ex)}</p>`:''}</div><button class="db" data-nx="1">Devam</button></div>`;
  $('[data-nx]',lf).focus({preventScroll:true});saveG()};
const guessType=c=>c.k=='img'?(c.cap?'vs':'n2p'):c.k=='type'?'type':c.k=='build'?'build':c.k=='multi'?'multi':c.img?'p2n':c.uses?'icons':c.fig?'fig':c.ex&&c.two?'tf':c.ex?'ex2n':c.it.kind=='K'?'d2n':'clue';
const combo=n=>{const h=$('.lh');if(!h)return;const d=document.createElement('div');d.className='cmb';d.innerHTML=`${ic('fire')}${n} üst üste`;h.appendChild(d);setTimeout(()=>d.remove(),1900)};
/* eşleştirme */
const pairTap=b=>{const c=S.q[S.i];if(b.classList.contains('gone'))return;const sd=b.dataset.sd;
  if(sd=='l'){c.selL?.classList.remove('sel');c.selL=b}else{c.selR?.classList.remove('sel');c.selR=b}b.classList.add('sel');beep('tap');
  if(c.selL&&c.selR){const a=c.selL,r=c.selR;c.selL=c.selR=null;
    if(a.dataset.pr==r.dataset.pr){[a,r].forEach(x=>{x.classList.remove('sel');x.classList.add('ok','pop2')});setTimeout(()=>[a,r].forEach(x=>{x.classList.remove('ok');x.classList.add('gone')}),350);c.got.add(a.dataset.pr);beep('ok');
      if(c.got.size==c.its.length){S.tot++;S.ok++;if(!c.bad){qev('pairs');S.combo++;S.max=Math.max(S.max,S.combo)}S.ans=true;const lf=$('#lf');lf.className='lf ok';lf.innerHTML=`<div><div class="fb" role="status"><div class="fbh"><span>${ic('check')}</span>${c.bad?'Tamamdır!':one(PRAISE)}</div></div><button class="db" data-nx="1">Devam</button></div>`;saveG()}}
    else{[a,r].forEach(x=>{x.classList.remove('sel');x.classList.add('no','shk');setTimeout(()=>x.classList.remove('no','shk'),450)});beep('no');c.bad++;S.combo=0;const id=a.dataset.pr;if(!S.wrong.has(id)){S.wrong.add(id);G.mis[id]=Date.now()}}}};
const next=()=>{if(S.lives!=null&&S.lives<=0)return testFail();if(G.hon&&(S.mode=='les'||S.mode=='test')&&S.lives==null&&hearts()<1)return noHearts();S.i++;step()};
const quit=()=>{if(!S)return;if(S.mode=='du')return duQuit();const n=S.q.slice(0,S.i).length;if(n<2||['exam','ik','ip','mm','hz'].includes(S.mode)&&S.i<1){end();route();return}
  const lf=$('#lf');if(!lf){end();route();return}lf.className='lf';lf.innerHTML=`<div style="flex-direction:column;align-items:stretch"><p style="font-weight:800;font-size:18px;text-align:center;margin-bottom:8px">Çıkarsan bu oturumdaki ilerlemen kaybolur.</p><button class="db bl" data-stay="1">Devam et</button><button class="db gh" data-leave="1" style="color:var(--r)">Çık</button></div>`};
const noHearts=pre=>{const t=nextHeart();if(pre){$('#s').innerHTML=`<div class="LS"><div class="lb"><div class="fin"><span style="font-size:110px;color:var(--r)">${ic('heart-broken')}</span><h1 class="h1 r">Canın kalmadı</h1><p class="mu">${t} dakika sonra bir can gelir. Alıştırma yaparak hemen can kazanabilirsin.</p></div></div><div class="lf"><div style="flex-direction:column;align-items:stretch"><button class="db bl" data-pr="kisisel">Alıştırma yap, can kazan</button><button class="db gh" data-leave="1">Sonra</button></div></div></div>`;document.body.classList.add('lock');return}
  S.dead=1;$('#s').innerHTML=`<div class="LS"><div class="lb"><div class="fin"><span style="font-size:110px;color:var(--r)">${ic('heart-broken')}</span><h1 class="h1 r">Canın bitti</h1><p class="mu">Bu ders yarıda kaldı. ${t} dakika sonra bir can gelir ya da alıştırma yapıp hemen can kazan.</p></div></div><div class="lf"><div style="flex-direction:column;align-items:stretch"><button class="db bl" data-pr="kisisel">Alıştırma yap, can kazan</button><button class="db gh" data-leave="1">Çık</button></div></div></div>`};
const testFail=()=>{const n=S.node;$('#s').innerHTML=`<div class="LS"><div class="lb"><div class="fin"><span style="font-size:110px;color:var(--m2)">${ic('trophy')}</span><h1 class="h1 dk">Bu sefer olmadı</h1><p class="mu">Üç yanlışta sınav biter. Hatalarına bakıp bir daha dene.</p>${wlist([...S.wrong].map(i=>IT[i]).filter(Boolean))}</div></div><div class="lf"><div style="flex-direction:column;align-items:stretch"><button class="db" data-start="${n.id}">Tekrar dene</button><button class="db gh" data-leave="1">Çık</button></div></div></div>`;
  [...S.wrong].forEach(i=>IT[i]&&mark(i,false));save();S=null};
const wlist=a=>a.length?`<div class="wl">${a.map(x=>`<button data-go="${x.kind=='L'?'m-'+x.p:'u-'+x.u.id}">${x.kind=='L'?`<i style="${im(x)}"></i>`:''}<span><b>${esc(x.n)}</b><small>${esc(x.kind=='L'?x.h:x.d)}</small></span></button>`).join('')}</div>`:'';

/* ---------- bitiş ---------- */
const finish=()=>{const m=S.mode;if(m=='ip')return ipFinish();if(m=='ik')return ikFinish();if(m=='exam')return examFinish();
  const n=S.node,secs=Math.round((Date.now()-S.t0)/1000),acc=S.tot?Math.round(S.ok/S.tot*100):100,perfect=!S.wrong.size;
  let xp=0,title=perfect?'Kusursuz ders!':'Ders tamamlandı!';
  if(m=='les'){const was=lvl(n);xp=done(n)&&S.step==was?5:10+(perfect?5:0);setLvl(n,S.step);G.les++;qev('les');if(perfect){G.perf++;qev('perf')}}
  if(m=='prac'||m=='kisisel'||m=='hata'||m=='qc'||m=='one'){xp=n&&done(n)?5:10;if(n)setLvl(n,1);if(m!='qc'&&m!='one'){qev('prac');if(G.hon&&G.hearts<5){hearts();G.hearts++}}title=m=='qc'?'Sorular bitti!':'Alıştırma tamam!'}
  if(m=='test'){xp=done(n)?5:20;setLvl(n,1);title='Ünite kupası senin!'}
  xp+=Math.min(5,Math.floor(S.max/5));qev('combo',S.max,true);
  S.its.forEach(i=>{if(m=='hata'){if(!S.wrong.has(i.id))delete G.mis[i.id]}const fresh=!st[i.id]||st[i.id][1]<=day();if(fresh||S.wrong.has(i.id)||m!='les')mark(i.id,!S.wrong.has(i.id))});
  stNew=false;addXP(xp);const showStreak=stNew;save();saveG();beep('done');confetti();
  const back=S.back||'yol',w=[...S.wrong].map(i=>IT[i]).filter(Boolean);
  const scr=[`<div class="fin"><span style="font-size:96px;color:var(--y)">${ic(m=='test'?'trophy':perfect?'crown':'star')}</span><h1 class="h1">${title}</h1><div class="trio"><div style="--tc:var(--y)"><small>Toplam XP</small><b>${ic('bolt')}${xp}</b></div><div style="--tc:var(--g)"><small>${acc>=90?'Harika':acc>=70?'İyi':'İsabet'}</small><b>${ic('target')}%${acc}</b></div><div style="--tc:var(--b)"><small>Süre</small><b>${ic('timer')}${fmtTime(secs)}</b></div></div>${w.length?`<p class="mu" style="margin-top:8px">Takıldıkların yarın tekrar gelecek:</p>${wlist(w)}`:''}</div>`];
  if(showStreak){const s=streak(),ws=[...Array(7)].map((_,i)=>day()-6+i),DN=['Pz','Pt','Sa','Ça','Pe','Cu','Ct'];scr.push(`<div class="fin"><span class="flame">${ic('fire')}</span><div class="bigN">${s}</div><h1 class="h1 o">${s==1?'Seri başladı!':'günlük seri!'}</h1><div class="wkd">${ws.map(d=>`<div class="${G.days[d]?'on':''}"><i>${G.days[d]?ic('check'):''}</i>${DN[new Date(d*864e5).getUTCDay()]}</div>`).join('')}</div><p class="mu">${s==1?'Yarın da bir ders yap, seri büyüsün.':'Her gün bir ders, seri bozulmasın.'}</p></div>`)}
  if(qNew.length){scr.push(`<div class="fin" style="align-items:stretch;text-align:left"><h1 class="h1 g" style="text-align:center">Görev tamam!</h1>${qCard()}</div>`);qNew=[]}
  S.fin={scr,i:0,back,again:S.again};showFin()};
const showFin=()=>{const f=S.fin;$('#s').innerHTML=`<div class="LS"><div class="lb">${f.scr[f.i]}</div><div class="lf"><div>${f.i==0&&f.again?`<button class="db w" data-again="1">Bir daha</button>`:''}<button class="db" data-fn="1">Devam</button></div></div></div>`};
const finNext=()=>{const f=S.fin;if(++f.i<f.scr.length)return showFin();const b=f.back;end();go(b)};

/* ---------- ders başlatıcılar ---------- */
const startNode=id=>{const n=NODES[id];if(!n)return;closePop();const its=n.items;
  if(n.ty=='chest'){if(!done(n)){setLvl(n,1);addXP(15);save();saveG();confetti();beep('done');toast('Sandıktan 15 XP çıktı!')}return route()}
  if(n.ty=='les'){const L=lvl(n),stp=L==0?1:L==1?2:2,cx={seen:new Set(),pm:stp==1?'photo':'use'};const plan=stp==1?planTanis(its):planHatirla(its);
    if(stp==2)its.forEach(i=>cx.seen.add(i.id));return start({q:build(plan,cx),its,node:n,step:stp,mode:'les',back:'yol'})}
  if(n.ty=='prac'){const a=pickWeighted(its,Math.min(12,its.length+4)),pl=planMix([...a,...sh(a)].slice(0,12),12);return start({q:build(pl,{seen:new Set(its.map(i=>i.id))}),its:a,node:n,mode:'prac',back:'yol'})}
  if(n.ty=='test'){const a=sh(its).slice(0,14),pl=spreadPlan(a.map((x,i)=>[x,i%2?(x.kind=='L'?['prod','clue']:['prod','d2n']):(x.kind=='L'?sh(HL):sh(HK))]));if(a.length>=4)pl.splice(4,0,[sh(a).slice(0,4),'pairs']);
    return start({q:build(pl,{seen:new Set(its.map(i=>i.id)),pm:'use'}),its:a,node:n,mode:'test',lives:3,back:'yol'})}};
const startPr=k=>{const c=pr.c;
  if(k=='kisisel'){let a=[...due(c).map(i=>IT[i])];const pool=itemsOf(c).filter(i=>st[i.id]);if(a.length<12)a=[...a,...pickWeighted(pool.filter(i=>!a.includes(i)),12-a.length)];if(a.length<4)a=[...a,...sh(itemsOf(c).filter(i=>!a.includes(i))).slice(0,6-a.length)];a=a.slice(0,12);
    return start({q:build(planMix(sh(a),12,1),{seen:new Set(a.map(i=>i.id))}),its:a,mode:'kisisel',back:'alistir'})}
  if(k=='hata'){const a=Object.keys(G.mis).filter(x=>IT[x]&&(c=='H'||IT[x].kind==c)).sort((x,y)=>G.mis[y]-G.mis[x]).slice(0,12).map(x=>IT[x]);if(!a.length)return;return start({q:build(planMix(sh(a),12,1),{seen:new Set(a.map(i=>i.id))}),its:a,mode:'hata',back:'alistir'})}
  if(k=='karisik'){const p=poolOf(pr.qk);if(p.length<4){$('#em').textContent='Bunun için önce birkaç ders bitirmen gerekiyor.';return}const a=sh(p).slice(0,15);return start({q:build(planMix(a,15,1),{seen:new Set(a.map(i=>i.id))}),its:a,mode:'qc',back:'alistir',again:1})}
  if(k=='deneme'){let a=itemsOf(c).filter(i=>pr.ex=='a'||st[i.id]);if(a.length<5){$('#em').textContent='Bunun için önce birkaç ders bitirmen gerekiyor.';return}a=sh(a).slice(0,pr.n);
    const q=a.map(i=>genAny(i,i.kind=='L'?sh(['clue','p2n','n2p','use','fact','pe','odd','tf','icons','kind']):sh(['d2n','ex2n','fig','grp','tf']),{seen:new Set})).filter(Boolean);return start({q,its:a,mode:'exam',res:[],back:'alistir'})}};
const examFinish=()=>{const ok=S.res.filter(r=>r[1]).length,by={};S.res.forEach(([i,o])=>{const k=i.kind=='L'?GROUPS[i.g]:i.u.t;(by[k]=by[k]||[0,0])[1]++;if(o)by[k][0]++;if(st[i.id])mark(i.id,o);if(!o)G.mis[i.id]=Date.now()});const w=S.res.filter(r=>!r[1]).map(r=>r[0]);
  addXP(Math.round(ok/2));save();saveG();beep('done');
  S.fin={scr:[`<div class="fin"><div class="big9">${ok}/${S.res.length}</div><h1 class="h1 dk">Deneme bitti</h1><div style="width:100%;display:grid;gap:8px;margin-top:10px;text-align:left">${Object.entries(by).sort((a,b)=>a[1][0]/a[1][1]-b[1][0]/b[1][1]).map(([k,[a,b]])=>`<div style="display:grid;grid-template-columns:minmax(0,12em) 1fr auto;gap:10px;align-items:center;font-size:15px"><span>${esc(k)}</span><div class="qb"><i style="width:${a/b*100}%;background:${a/b>=.7?'var(--g)':'var(--o)'}"></i></div><span>${a}/${b}</span></div>`).join('')}</div>${w.length?`<p class="mu" style="margin-top:12px">Yanlışların</p>${wlist(w)}`:''}</div>`],i:0,back:'alistir'};showFin()};
const oneM=m=>start({q:build([[m,'fact'],[m,['pe','odd','tf']],[m,['p2n','n2p']],[m,'prod']],{seen:new Set([m.id])}),its:[m],mode:'one',back:'m-'+m.p});
const unitQ=u=>{const a=sh(u.items).slice(0,12);start({q:build(planMix(a,12),{seen:new Set(a.map(i=>i.id))}),its:a,mode:'qc',back:'u-'+u.id})};
const closePop=()=>{$$('.pop').forEach(p=>p.remove());$$('.nw.op').forEach(w=>w.classList.remove('op'));openPop=null};

/* ---------- başka cihaza taşıma ---------- */
const SITE='https://yokluk-app.github.io/malzeme/',AB='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_',n2=v=>AB[v>>6]+AB[v&63],u2=t=>AB.indexOf(t[0])*64+AB.indexOf(t[1]);
const NK=Object.keys(NODES);
const pack=()=>{const k=Object.keys(IT),d=day();return SITE+'#al-'+n2(k.length)+d.toString(36).padStart(4,'0')+k.map(i=>st[i]?n2(1+st[i][0]*40+Math.max(0,Math.min(39,st[i][1]-d))):'AA').join('')+NK.map(f=>AB[lvl(NODES[f])]).join('')};
const unpack=c=>{const k=Object.keys(IT);if(c.length!=6+k.length*2+NK.length||u2(c)!=k.length)return note='Bu bağlantı eski bir sürümden kalma, yenisini kopyala.';const d=parseInt(c.slice(2,6),36);
  k.forEach((i,n)=>{const v=u2(c.slice(6+n*2,8+n*2))-1;if(v<0)return;const b=Math.floor(v/40),t=d+v%40;if(!st[i]||b>st[i][0]||(b==st[i][0]&&t>st[i][1]))st[i]=[b,t,Date.now()]});
  NK.forEach((f,n)=>{const v=AB.indexOf(c[6+k.length*2+n]);if(v>lvl(NODES[f]))setLvl(NODES[f],v)});save();note='İlerlemen bu cihaza geldi.'};
const carry=async()=>{const url=pack(),m=$('#cm');try{if(navigator.share&&matchMedia('(pointer:coarse)').matches){await navigator.share({title:'Malzeme Çalış ilerlemem',url});return}await navigator.clipboard.writeText(url);m.textContent='Bağlantı kopyalandı. Kendine gönder, öteki cihazda aç.'}catch(e){if(e.name!='AbortError')m.textContent='Kopyalanamadı, bir daha dene.'}};

/* ---------- oyunlar ---------- */
const gpool=()=>{const p=poolOf(pr.qk);return p};
const gStart=id=>{const em=$('#em')||{};if((id=='duello'||id=='sozlu')&&$('#ika')){ik.a=$('#ika').value;ik.b=$('#ikb').value;keep()}
  const p=gpool();if(p.length<(id=='eslestir'?8:4)){em.textContent='Bu konuda yeterli madde yok. Önce birkaç ders bitir ya da daha geniş bir konu seç.';return}
  G.games++;qev('game');saveG();
  if(id=='ipucu')return ipStart(p);if(id=='sozlu')return ikStart(p);if(id=='duello')return duStart(p);if(id=='eslestir')return mmStart(p);if(id=='hiz')return hzStart(p)};
const gEnd=(xp,body,again)=>{addXP(xp);save();saveG();beep('done');S.fin={scr:[body],i:0,back:'oyunlar',again};$('#s').innerHTML=`<div class="LS"><div class="lb">${body}</div><div class="lf"><div><button class="db w" data-gs="${again}">Bir daha</button><button class="db" data-fn="1">Bitir</button></div></div></div>`};
const best=(k,v)=>{const b=G.best[k],nb=b==null||v>b;if(nb)G.best[k]=v;return[nb,b]};

/* ipucu: zordan kolaya */
const clues=m=>{if(m.kind=='K')return[['Tarif',`<p>${esc(mask(m))}</p>`],['Grubu',`<p><b>${esc(m.gn)}</b>, ${esc(m.u.t)}</p>`],['Örnek',`<p>${esc(mask(m,m.ex))}</p>`],['İlk harfler',`<p class="inm" style="font-size:26px">${esc(m.n.split(/\s+/).map(w=>w[0]+'…').join(' '))}</p>`]];
  const k=[...sh(m.k.filter(x=>/\d/.test(x))).slice(0,1),...sh(m.k.filter(x=>!/\d/.test(x)))].slice(0,2),f=one(m.f);
  return[['Özellik',`<ul>${k.map(x=>`<li>${esc(hide(m,x))}</li>`).join('')}</ul>`],['Hikâye',`<p>${esc(hide(m,f[0]))}</p><p><b>${esc(hide(m,full(f)))}</b></p>`],['Kullanım',ugH(m.u.map(([t,i])=>[hide(m,t),i]))],['Fotoğraf',`<div class="pic" style="${im(m)}"></div>`]]};
const ipStart=p=>{const a=sh(p).slice(0,ik.ip);start({q:a.map(m=>({k:'ip',it:m,n:0,cl:clues(m),o:sh([m,...dist(m,3,{seen:new Set(p.map(x=>x.id))})]).map(x=>[x.n,x==m])})),its:a,mode:'ip',score:0,back:'oyunlar'})};
const ipStep=c=>{const n=c.n+1;frame(`<div class="ipp"><h1 class="qt" style="margin:0">Hangi ${c.it.kind=='L'?'malzeme':'kavram'}?</h1>${c.open?'':`<b>${5-n} puan</b>`}</div>${c.cl.slice(0,n).map(([t,h])=>`<div class="clu"><small>${n>1&&t==c.cl[n-1][0]?'Yeni ipucu: ':''}${t}</small>${h}</div>`).join('')}<div id="io">${c.open?optList(c):''}</div>`,
  c.open?`<p class="mu" style="flex:1">Hangisi? Yanlışsa 1 puan gider.</p>`:`<button class="db w" data-more="1" ${n>3?'disabled':''}>Bir ipucu daha</button><button class="db" data-know="1">Biliyorum</button>`);if(c.open)$('#io').scrollIntoView({block:'nearest'})};
const ipAnswer=(c,i)=>{S.ans=true;const ok=c.o[i][1],p=ok?4-c.n:-1;c.pts=p;S.score+=p;if(!ok||c.n>2)S.wrong.add(c.it.id);c.sel=i;showMarks(c,ok);beep(ok?'ok':'no');
  $('#io').insertAdjacentHTML('beforeend',`<div class="rvl">${c.n<3&&c.it.kind=='L'?`<div class="pic sm" style="${im(c.it)}"></div>`:''}<p class="inm">${esc(c.it.n)}</p><p class="ih" style="margin-top:6px">${esc(c.it.kind=='L'?c.it.h:c.it.d)}</p></div>`);
  const lf=$('#lf');lf.className='lf '+(ok?'ok':'no');lf.innerHTML=`<div><div class="fb"><div class="fbh"><span>${ic(ok?'check':'x')}</span>${ok?`+${p} puan`:'1 puan gitti'}</div><p>Toplam ${S.score}.</p></div><button class="db" data-nx="1">Devam</button></div>`;$('.rvl').scrollIntoView({block:'nearest',behavior:'smooth'})};
const ipFinish=()=>{const k='ip';const[nb,b]=best(k,S.score);S.its.forEach(i=>mark(i.id,!S.wrong.has(i.id)));
  gEnd(Math.max(0,S.score),`<div class="fin"><span style="font-size:90px;color:var(--o)">${ic('bulb')}</span><div class="big9">${S.score}</div><h1 class="h1 o">${nb&&b!=null?'Yeni rekor!':'puan'}</h1>${b!=null&&!nb?`<p class="mu">Rekorun ${b}.</p>`:''}<div class="wl">${S.q.map(c=>`<div>${c.it.kind=='L'?`<i style="${im(c.it)}"></i>`:''}<span><b>${esc(c.it.n)}</b><small>${c.pts>0?`${c.n+1}. ipucunda bildin, +${c.pts}`:'Bilemedin'}</small></span></div>`).join('')}</div></div>`,'ipucu')};

/* sözlü düello */
const IKK=['foto','tarif','hikaye','kullan','artieksi','ters'];
const dq=(m,k)=>{if(m.kind=='K'){const K={tarif:{q:'Tarifi verilen hangisi?',b:`<p class="ih">${esc(mask(m))}</p>`,a:`<p class="inm">${esc(m.n)}</p><p class="mu">${esc(m.gn)}</p>`},ornek:{q:'Bu örnekler hangisine ait?',b:`<div class="ex">${esc(mask(m,m.ex))}</div>`,a:`<p class="inm">${esc(m.n)}</p><p>${esc(m.d)}</p>`},anlat:{q:`${m.n} nedir? Bir örnek ver.`,b:'',a:`<p class="ih">${esc(m.d)}</p><p class="mu">Örnek: ${esc(m.ex)}</p>`}};return K[{foto:'tarif',hikaye:'anlat',kullan:'ornek',artieksi:'anlat',ters:'ornek'}[k]||k]||K.tarif}
  const f=one(m.f),ph=`<div class="pic" style="${im(m)}"></div>`,nm=`<p class="inm">${esc(m.n)}</p>`;return({
  foto:{q:'Fotoğraftaki malzeme ne?',b:ph,a:nm+`<p class="ih">${esc(m.h)}</p>`},
  tarif:{q:'Hangi malzeme?',b:`<p class="ih">“${esc(hide(m,m.h))}”</p>`,a:ph+nm},
  ters:{q:'Bunlar hangi malzemeden yapılır?',b:ugH(m.u.map(([t,i])=>[hide(m,t),i])),a:ph+nm},
  hikaye:{q:`${m.n}: ${f[0]}`,b:ph,a:`<p class="ih">${mk2(full(f))}</p>`},
  kullan:{q:`${m.n} nerelerde kullanılır? En az ikisini söyle.`,b:ph,a:ugH(m.u)},
  artieksi:{q:`${m.n}: bir artısını, bir eksisini söyle.`,b:ph,a:`<p><b>Artı:</b> ${esc(m.a.join(', '))}</p><p style="margin-top:6px"><b>Eksi:</b> ${esc(m.e.join(', '))}</p>`}})[k]};
const ikStart=(p,q)=>{if(!q){let a=sh(p);while(a.length<ik.n*2)a=[...a,...sh(p)];const K=sh(IKK);q=[];for(let r=0;r<ik.n;r++)[0,1].forEach(s=>{const m=a[r*2+s],k=K[(r*2+s)%K.length];q.push({k:'ik',it:m,as:s,kk:k,d:dq(m,k)})})}
  start({q,its:q.map(c=>c.it),mode:'ik',sc:[0,0],miss:[[],[]],names:[ik.a.trim()||'1. oyuncu',ik.b.trim()||'2. oyuncu'],back:'oyunlar',pool:p})};
const ikStep=c=>{const N=S.names,A=N[c.as],B=N[1-c.as];frame(`<div class="who">${ic('voice')}<span><b>${esc(A)}</b> soruyor, <b>${esc(B)}</b> cevaplıyor</span></div><h1 class="qt">${esc(c.d.q)}</h1>${c.d.b}<div id="fa"></div>`,`<button class="db bl" data-ish="1">Cevabı göster</button>`)};
const ikShow=()=>{const c=S.q[S.i];$('#fa').innerHTML=`<div class="rvl">${c.d.a}</div>`;$('#lf').innerHTML=`<div style="display:grid;grid-template-columns:1fr 1fr 1.2fr;gap:8px;width:100%"><button class="db rd" data-ir="0">Bilemedi</button><button class="db or" data-ir="1">Yarım</button><button class="db" data-ir="2">Bildi</button></div>`;$('#fa').scrollIntoView({block:'nearest',behavior:'smooth'})};
const ikRate=v=>{const c=S.q[S.i],p=1-c.as;S.sc[p]+=v;if(v<2){S.miss[p].push(c);S.wrong.add(c.it.id)}beep(v==2?'ok':v==1?'tap':'no');S.i++;step()};
const ikFinish=()=>{const[x,y]=S.sc,N=S.names,w=x==y?'Berabere!':`${N[x>y?0:1]} kazandı!`;S.its.forEach(i=>mark(i.id,!S.wrong.has(i.id)));const mm=[...S.miss[0],...S.miss[1]];S.again2=mm;
  const body=`<div class="fin"><span style="font-size:90px;color:var(--g)">${ic('crown')}</span><h1 class="h1 g">${esc(w)}</h1><div class="big9">${x} - ${y}</div><p class="mu">${esc(N[0])} - ${esc(N[1])}</p>${[0,1].map(p=>S.miss[p].length?`<p class="h3" style="margin-top:14px;align-self:flex-start">${esc(N[p])} bunları bilemedi</p>${wlist(S.miss[p].map(c=>c.it))}`:'').join('')}</div>`;
  addXP(10);save();saveG();beep('win');confetti();S.fin={scr:[body],i:0,back:'oyunlar'};
  $('#s').innerHTML=`<div class="LS"><div class="lb">${body}</div><div class="lf"><div style="flex-wrap:wrap">${mm.length?'<button class="db w" data-ikm="1">Yanlışları sor</button>':''}<button class="db w" data-gs="sozlu">Rövanş</button><button class="db" data-fn="1">Bitir</button></div></div></div>`};

/* düello: telefon masada, karşılıklı */
const duQ=(m,ex)=>{if(m.kind=='K'){const o=sh([m,...dist(m,3,{ex})]).map(x=>[x.n,x==m]);return Math.random()<.5&&m.ex?{p:`<p><small class="cap">Örnek</small><br>${esc(mask(m,m.ex))}</p>`,o,it:m}:{p:`<p>${esc(mask(m).slice(0,140))}</p>`,o,it:m}}
  const o=sh([m,...dist(m,3,{ex})]).map(x=>[x.n,x==m]),us=m.u.filter(u=>hide(m,u[0])==u[0]).slice(0,3);
  return Math.random()<.3&&us.length==3?{p:`${ugH(us)}<p>Bunların ortak malzemesi?</p>`,o,it:m}:{p:`<div class="pic" style="${im(m)}"></div>`,o,it:m}};
const duStart=p=>{const a=sh(p).slice(0,ik.d);let prev=null;const q=a.map(m=>{const c=duQ(m,new Set(prev?[prev.id]:[]));prev=m;return c});
  S={mode:'du',q,i:0,sc:[0,0],names:[ik.b.trim()||'2. oyuncu',ik.a.trim()||'1. oyuncu'],miss:[],its:a,lock:[0,0],res:null,back:'oyunlar',t0:Date.now(),wrong:new Set};document.body.classList.add('lock');duStep()};
const duHalf=(c,s,cls)=>`<div class="dh ${cls}" data-half="${s}" style="--pc:${s?'var(--b)':'var(--r)'}"><div class="who2"><span>${esc(S.names[s])}</span><b>${S.sc[s]}</b></div><div class="pq">${c.p}</div><div class="og">${c.ord[s].map(i=>`<button class="oc" data-du="${s}:${i}">${esc(c.o[i][0])}</button>`).join('')}</div></div>`;
const duStep=()=>{const c=S.q[S.i];if(!c)return duFinish();c.ord=[sh([0,1,2,3].slice(0,c.o.length)),sh([0,1,2,3].slice(0,c.o.length))];S.lock=[0,0];S.res=null;
  $('#s').innerHTML=`<div class="du">${duHalf(c,0,'top')}<div class="dmid"><button data-quit="1" aria-label="Kapat">${ic('x')}</button><span>${S.i+1} / ${S.q.length}</span><span style="width:40px"></span></div>${duHalf(c,1,'')}</div>`};
const duTap=(s,i)=>{const c=S.q[S.i];if(S.res||S.lock[s])return;const ok=c.o[i][1];const half=$(`[data-half="${s}"]`);
  if(ok){S.res=1;S.sc[s]++;beep('ok');duReveal(s)}else{S.lock[s]=1;beep('no');$(`[data-du="${s}:${i}"]`).classList.add('no');$$(`[data-du^="${s}:"]`,half).forEach(b=>b.disabled=true);if(S.lock[0]&&S.lock[1]){S.res=1;S.miss.push(c.it);S.wrong.add(c.it.id);duReveal(-1)}}};
const duReveal=w=>{const c=S.q[S.i];[0,1].forEach(s=>{$$(`[data-du^="${s}:"]`).forEach(b=>{const i=+b.dataset.du.split(':')[1];b.disabled=true;if(c.o[i][1])b.classList.add('ok');else if(!b.classList.contains('no'))b.classList.add('dim')});const h=$(`[data-half="${s}"]`);h.insertAdjacentHTML('beforeend',`<div class="dres ${w==s?'w':w==-1?'':'l'}">${w==s?'+1':w==-1?esc(c.it.n):esc(c.it.n)}</div>`);$('.who2 b',h).textContent=S.sc[s]});
  setTimeout(()=>{if(S&&S.mode=='du'){S.i++;duStep()}},1500)};
const duQuit=()=>{end();route()};
const duFinish=()=>{const[a,b]=S.sc,N=S.names,w=a==b?'Berabere!':`${N[a>b?0:1]} kazandı!`;S.its.forEach(i=>mark(i.id,!S.wrong.has(i.id)));addXP(10);save();saveG();beep('win');confetti();
  const body=`<div class="fin"><span style="font-size:90px;color:var(--r)">${ic('sword')}</span><h1 class="h1 r">${esc(w)}</h1><div class="big9">${b} - ${a}</div><p class="mu">${esc(N[1])} - ${esc(N[0])}</p>${S.miss.length?`<p class="h3" style="margin-top:14px;align-self:flex-start">İkinizin de bilemedikleri</p>${wlist(S.miss)}`:''}</div>`;
  S.fin={scr:[body],i:0,back:'oyunlar'};$('#s').innerHTML=`<div class="LS"><div class="lb">${body}</div><div class="lf"><div><button class="db w" data-gs="duello">Rövanş</button><button class="db" data-fn="1">Bitir</button></div></div></div>`};

/* eşleştirme çılgınlığı */
const mmCell=(x,side)=>side=='l'?`<button class="oc nw2" data-mm="${x.id}" data-sd="l">${esc(x.n)}</button>`:x.kind=='L'?`<button class="oc ph nw2" data-mm="${x.id}" data-sd="r" style="${im(x)}" aria-label="Fotoğraf"></button>`:`<button class="oc tx nw2" data-mm="${x.id}" data-sd="r">${esc(mask(x,x.ex))}</button>`;
const mmStart=p=>{const bag=sh(p);S={mode:'mm',bag,bi:0,L:[],R:[],score:0,t:75,its:[],wrong:new Set,back:'oyunlar',selL:null,selR:null,t0:Date.now(),q:[]};
  const take=()=>{let x=S.bag[S.bi++%S.bag.length];let g=0;while((S.L.includes(x))&&g++<20)x=S.bag[S.bi++%S.bag.length];return x};S.take=take;
  for(let i=0;i<5;i++){const x=take();S.L.push(x);S.R.push(x)}S.R=sh(S.R);S.its=[...S.L];document.body.classList.add('lock');mmDraw();
  S.timer=setInterval(()=>{if(!S||S.mode!='mm')return;S.t-=.25;const b=$('.tbar');if(b){b.firstChild.style.width=Math.max(0,S.t/75*100)+'%';b.classList.toggle('lo',S.t<15)}const tm=$('.lh .tm');if(tm)tm.innerHTML=`${ic('timer')}${Math.ceil(Math.max(0,S.t))}`;if(S.t<=0){clearInterval(S.timer);mmFinish()}},250)};
const mmDraw=()=>{$('#s').innerHTML=`<div class="LS"><header class="lh"><button class="x" data-quit="1" aria-label="Kapat">${ic('x')}</button><div class="pb" style="background:none"></div><span class="sc">${ic('puzzle')}<span id="mms">${S.score}</span></span><span class="tm">${ic('timer')}${Math.ceil(S.t)}</span></header><div class="lb"><div class="lc"><div class="tbar"><i style="width:${S.t/75*100}%"></i></div><div class="mm"><div class="col2" style="display:grid;gap:10px" id="mml">${S.L.map(x=>mmCell(x,'l')).join('')}</div><div class="col2" style="display:grid;gap:10px" id="mmr">${S.R.map(x=>mmCell(x,'r')).join('')}</div></div></div></div></div>`};
const mmTap=b=>{if(!S||S.mode!='mm'||S.t<=0)return;const sd=b.dataset.sd;if(sd=='l'){S.selL?.classList.remove('sel');S.selL=b}else{S.selR?.classList.remove('sel');S.selR=b}b.classList.add('sel');
  if(S.selL&&S.selR){const a=S.selL,r=S.selR;S.selL=S.selR=null;
    if(a.dataset.mm==r.dataset.mm){beep('ok');S.score++;$('#mms').textContent=S.score;[a,r].forEach(x=>{x.classList.remove('sel');x.classList.add('ok')});const id=a.dataset.mm;
      setTimeout(()=>{if(!S||S.mode!='mm')return;const x=S.take();const li=S.L.findIndex(y=>y.id==id),ri=S.R.findIndex(y=>y.id==id);S.L[li]=x;S.R[ri]=x;if(!S.its.includes(x))S.its.push(x);
        const na=document.createElement('div');na.innerHTML=mmCell(x,'l');a.replaceWith(na.firstChild);
        // sağ tarafta yeni madde rastgele bir yere: yer değiştirme
        const nr=document.createElement('div');nr.innerHTML=mmCell(x,'r');const cells=$$('#mmr .oc');const j=Math.random()*cells.length|0;if(cells[j]&&cells[j]!==r){const other=cells[j],oi=S.R.findIndex(y=>y.id==other.dataset.mm);const tmp=document.createElement('div');tmp.innerHTML=mmCell(S.R[oi],'r');r.replaceWith(tmp.firstChild);other.replaceWith(nr.firstChild);[S.R[ri],S.R[oi]]=[S.R[oi],S.R[ri]]}else r.replaceWith(nr.firstChild)},260)}
    else{beep('no');S.t=Math.max(0,S.t-3);S.wrong.add(a.dataset.mm);[a,r].forEach(x=>{x.classList.remove('sel');x.classList.add('no','shk');setTimeout(()=>x.classList.remove('no','shk'),400)})}}};
const mmFinish=()=>{const[nb,b]=best('mm',S.score);S.its.forEach(i=>{if(S.wrong.has(i.id))mark(i.id,false)});
  gEnd(Math.round(S.score/2),`<div class="fin"><span style="font-size:90px;color:var(--p)">${ic('puzzle')}</span><div class="big9">${S.score}</div><h1 class="h1" style="color:var(--p);text-shadow:none">${nb&&b!=null?'Yeni rekor!':'eşleşme'}</h1>${b!=null&&!nb?`<p class="mu">Rekorun ${b}.</p>`:''}${S.wrong.size?`<p class="mu" style="margin-top:8px">Karıştırdıkların</p>${wlist([...S.wrong].map(i=>IT[i]))}`:''}</div>`,'eslestir')};

/* hız turu */
const hzQ=(m,ex)=>m.kind=='L'?genAny(m,sh(['p2n','n2p','clue','icons']),{ex,seen:new Set}):genAny(m,sh(['d2n','ex2n','fig']),{ex,seen:new Set});
const hzStart=p=>{const bag=sh(p);S={mode:'hz',bag,bi:0,score:0,t:60,its:[],wrong:new Set,back:'oyunlar',t0:Date.now(),q:[],i:0,ok:0,tot:0};document.body.classList.add('lock');hzNext();
  S.timer=setInterval(()=>{if(!S||S.mode!='hz')return;S.t-=.25;const b=$('.tbar');if(b){b.firstChild.style.width=Math.max(0,Math.min(100,S.t/60*100))+'%';b.classList.toggle('lo',S.t<10)}const tm=$('.lh .tm');if(tm)tm.innerHTML=`${ic('timer')}${Math.ceil(Math.max(0,S.t))}`;if(S.t<=0){clearInterval(S.timer);hzFinish()}},250)};
const hzNext=()=>{const prev=S.q[S.i-1];let c=null,g=0;while(!c&&g++<10){const m=S.bag[S.bi++%S.bag.length];c=hzQ(m,new Set(prev?[prev.it.id]:[]))}S.q[S.i]=c;S.ans=false;if(!S.its.includes(c.it))S.its.push(c.it);
  const body=c.k=='img'?`<h1 class="qt">${esc(c.t)}</h1><div class="og img">${c.o.map(([m],i)=>`<button class="oc" data-a="${i}" style="position:relative"><i style="${im(m)}"></i></button>`).join('')}</div>`:`<h1 class="qt">${esc(c.t)}</h1>${c.img?`<div class="pic sm" style="${im(c.img)}"></div>`:''}${c.uses?ugH(c.uses):''}${c.fig?`<div class="fig">${FIG(c.fig)}</div>`:''}${c.ex?`<div class="ex">${esc(c.ex)}</div>`:''}${c.q?`<p class="qs2">${esc(c.q)}</p>`:''}${optList(c)}`;
  $('#s').innerHTML=`<div class="LS"><header class="lh"><button class="x" data-quit="1" aria-label="Kapat">${ic('x')}</button><div class="pb" style="background:none"></div><span class="sc">${ic('bolt')}${S.score}</span><span class="tm">${ic('timer')}${Math.ceil(S.t)}</span></header><div class="lb"><div class="lc"><div class="tbar"><i style="width:${Math.min(100,S.t/60*100)}%"></i></div>${body}</div></div></div>`};
const hzAnswer=i=>{const c=S.q[S.i];if(S.ans||S.t<=0)return;S.ans=true;const ok=c.o[i][1];S.tot++;
  $$('[data-a]').forEach(b=>{const j=+b.dataset.a;b.disabled=true;if(c.o[j][1])b.classList.add('ok');else if(j==i)b.classList.add('no');else b.classList.add('dim')});
  if(ok){S.score++;S.ok++;S.t+=2;beep('ok')}else{S.t=Math.max(0,S.t-3);S.wrong.add(c.it.id);G.mis[c.it.id]=Date.now();beep('no')}
  setTimeout(()=>{if(S&&S.mode=='hz'&&S.t>0){S.i++;hzNext()}},ok?350:900)};
const hzFinish=()=>{const[nb,b]=best('hz',S.score);S.its.forEach(i=>{if(S.wrong.has(i.id))mark(i.id,false)});
  gEnd(S.score,`<div class="fin"><span style="font-size:90px;color:var(--b)">${ic('bolt')}</span><div class="big9">${S.score}</div><h1 class="h1" style="color:var(--b);text-shadow:none">${nb&&b!=null?'Yeni rekor!':'doğru'}</h1>${b!=null&&!nb?`<p class="mu">Rekorun ${b}.</p>`:''}<p class="mu">${S.tot} sorunun ${S.ok} tanesini bildin.</p>${S.wrong.size?wlist([...S.wrong].map(i=>IT[i])):''}</div>`,'hiz')};

/* ---------- olaylar ---------- */
document.addEventListener('click',e=>{const b=e.target.closest('button');
  if(!b){if(openPop&&!e.target.closest('.pop'))closePop();return}const d=b.dataset;
  if(d.nd){const n=NODES[d.nd],w=b.parentElement;if(openPop==d.nd){closePop();return}closePop();openPop=d.nd;w.classList.add('op');w.insertAdjacentHTML('beforeend',nodePop(n));beep('tap');setTimeout(()=>{const p=$('.pop',w);if(p){const r=p.getBoundingClientRect();if(r.bottom>innerHeight-80)scrollBy({top:r.bottom-innerHeight+100,behavior:'smooth'})}},20);return}
  if(openPop&&!b.closest('.pop'))closePop();
  if('go'in d){if(S)end();go(d.go)}
  else if(d.crs){G.course=d.crs;saveG();go('yol')}
  else if(d.start){if(S||$('#s').innerHTML)end();startNode(d.start)}
  else if(d.chk)check();
  else if(d.nx){if(S.fin)finNext();else next()}
  else if(d.fn)finNext();
  else if(d.again){end();startPr('karisik')}
  else if(d.skip)skip();
  else if(d.a!=null&&d.a!=='')selOpt(+d.a);
  else if(d.tl)tile(+d.tl);
  else if(d.ut!=null&&d.ut!==''&&S&&b.closest('#ans'))untile(+d.ut);
  else if(d.ut&&UNITS[d.ut])unitQ(UNITS[d.ut]);
  else if(d.pr&&S&&S.q&&S.q[S.i]&&S.q[S.i].k=='pairs'&&!S.ans&&b.dataset.sd)pairTap(b);
  else if(d.pr&&!b.dataset.sd){const k=d.pr;if(S||$('#s').innerHTML)end();startPr(k)}
  else if(d.quit)quit();
  else if(d.stay){if(S.ans)next();else step()}
  else if(d.leave){end();route()}
  else if(d.prc){pr.c=d.prc;G.course=d.prc=='H'?G.course:d.prc;pr.qk=TOP(pr.c)[0][0];route()}
  else if(d.qk){pr.qk=d.qk;$$('[data-qk]').forEach(x=>x.classList.toggle('on',x==b))}
  else if(d.ex){pr.ex=d.ex;$$('[data-ex]').forEach(x=>x.classList.toggle('on',x==b))}
  else if(d.exn){pr.n=+d.exn;$$('[data-exn]').forEach(x=>x.classList.toggle('on',x==b))}
  else if(d.gn){const id=(location.hash.match(/g-(\w+)/)||[])[1];if(id=='duello')ik.d=+d.gn;else if(id=='ipucu')ik.ip=+d.gn;else ik.n=+d.gn;keep();$$('[data-gn]').forEach(x=>x.classList.toggle('on',x==b))}
  else if(d.gs){const id=d.gs;if(S)end();if(!$('#em')){go('g-'+id);return}gStart(id)}
  else if(d.more){const c=S.q[S.i];if(c.n<3){c.n++;beep('tap');ipStep(c)}}
  else if(d.know){const c=S.q[S.i];c.open=1;ipStep(c)}
  else if(d.ish)ikShow();
  else if(d.ir)ikRate(+d.ir);
  else if(d.ikm){const q=S.again2.map(c=>({...c,as:1-c.as}));const p=S.pool;end();ikStart(p,q)}
  else if(d.du)duTap(+d.du.split(':')[0],+d.du.split(':')[1]);
  else if(d.mm)mmTap(b);
  else if(d.goal){G.goal=+d.goal;saveG();route()}
  else if(d.tg){G[d.tg]=G[d.tg]?0:1;if(d.tg=='hon'&&G.hon){G.hearts=5;G.ht=Date.now()}saveG();route()}
  else if(d.cy)carry();
  else if(d.one)oneM(IT[d.one]);
  else if(d.rnd)go('m-'+one(MATS).p);
  else if(d.x){const l=b.parentElement,o=l.classList.toggle('o');l.classList.add('v');b.setAttribute('aria-expanded',o)}
  else if(d.v&&b.parentElement.dataset.k){$$('button',b.parentElement).forEach(x=>x.classList.toggle('on',x==b))}
  else if('g'in d){lib.g=d.g===''?'':+d.g;$$('#gf button').forEach(x=>x.classList.toggle('on',x==b));libr()}});
document.addEventListener('input',e=>{if(e.target.id=='ika'||e.target.id=='ikb'){ik[e.target.id.slice(2)]=e.target.value;keep()}
  if(e.target.id=='ta'&&S){const k=$('[data-chk]');if(k)k.disabled=!e.target.value.trim()}});
document.addEventListener('keydown',e=>{if(!S||S.mode=='du'||S.mode=='mm')return;const c=S.q&&S.q[S.i];
  if(e.key=='Enter'){if(e.target.id=='ta')e.preventDefault();const nx=$('[data-nx]')||$('[data-fn]');if(nx){nx.click();return}const k=$('[data-chk]');if(k&&!k.disabled)k.click();return}
  if(e.target.tagName=='TEXTAREA'||e.target.tagName=='INPUT')return;
  if(e.key>='1'&&e.key<='6'&&c&&c.o&&!S.ans)selOpt(+e.key-1)});
addEventListener('hashchange',()=>{if(S)end();route()});
route();
if('serviceWorker'in navigator&&location.protocol=='https:'&&!window.claude)navigator.serviceWorker.register('sw.js').catch(()=>{});
if(/[?&]dbg/.test(location.search))window.__S=()=>({S,G,st,NODES,IT});

}
