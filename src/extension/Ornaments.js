// Original, offline CSS sprites. No personal photos or external requests.
export const ORNAMENTS = Object.freeze([
  { kind: "red", label: "Красный ёлочный шар" },
  { kind: "blue", label: "Синий ёлочный шар" },
  { kind: "green", label: "Зелёный ёлочный шар" },
  { kind: "gold", label: "Золотой ёлочный шар" },
  { kind: "gift", label: "Новогодний подарок" },
  { kind: "star", label: "Золотая звезда" },
  { kind: "candy", label: "Новогодний леденец" }
]);

export const ORNAMENT_STYLE = `
.ornament{position:relative;display:block;width:100%;height:100%;pointer-events:none;user-select:none}
.ornament:before,.ornament:after,.ornament i{position:absolute;display:block;content:''}
.ornament.red,.ornament.blue,.ornament.green,.ornament.gold{--light:#ff9ca2;--mid:#dc243b;--dark:#6f0e26}
.ornament.blue{--light:#b2eaff;--mid:#278cd5;--dark:#163a81}
.ornament.green{--light:#b4f1ac;--mid:#28a66b;--dark:#065046}
.ornament.gold{--light:#fff2af;--mid:#eab33c;--dark:#97601b}
.ornament.red:before,.ornament.blue:before,.ornament.green:before,.ornament.gold:before{inset:17% 7% 0;border-radius:50%;background:radial-gradient(ellipse at 27% 22%,#fff9 0%,transparent 23%),radial-gradient(ellipse at 28% 29%,var(--light),var(--mid) 46%,var(--dark) 100%);box-shadow:inset -4px -6px 10px #0003,inset 1px 1px 3px #fff8}
.ornament.red:after,.ornament.blue:after,.ornament.green:after,.ornament.gold:after{width:23%;height:15%;left:38.5%;top:7%;border-radius:4px 4px 2px 2px;background:repeating-linear-gradient(90deg,#966821 0 2px,#ffe0a0 3px 6px);box-shadow:0 2px 3px #0005}
.ornament i{font-style:normal}
.ornament.red i,.ornament.blue i,.ornament.green i,.ornament.gold i{inset:23% 10% 3%;border-radius:50%;overflow:hidden;display:grid;place-items:center;color:#fff1c5;font-size:42px;text-shadow:0 2px 2px #0003}
.ornament.red i{background:linear-gradient(-20deg,transparent 35%,#ffe8acbb 36% 40%,transparent 41% 51%,#ffe8acbb 52% 56%,transparent 57%)}
.ornament.gold i{background:repeating-linear-gradient(110deg,transparent 0 12px,#fff7d05c 13px 16px,transparent 17px 27px)}
.ornament.green i{background:radial-gradient(circle,#fff1c5 1.8px,transparent 2.4px) 0 0/18px 18px}
.ornament.gift:before{inset:31% 12% 8%;border-radius:6px;background:linear-gradient(90deg,transparent 39%,#f7d17a 39% 59%,transparent 59%),linear-gradient(135deg,#ee6570,#a31837);box-shadow:inset -8px -5px 0 #0002}
.ornament.gift:after{inset:22% 8% 60%;border-radius:4px;background:linear-gradient(90deg,transparent 40%,#ffe3a1 40% 60%,transparent 60%),linear-gradient(#ff8e91,#c62c4c);box-shadow:0 4px 5px #0004}
.ornament.gift i{top:5%;left:23%;width:54%;height:28%;background:radial-gradient(ellipse at 22% 50%,transparent 24%,#ffe099 26% 47%,transparent 49%),radial-gradient(ellipse at 78% 50%,transparent 24%,#eab44b 26% 47%,transparent 49%)}
.ornament.star:before{inset:4%;clip-path:polygon(50% 0,63% 32%,98% 37%,72% 62%,79% 98%,50% 80%,21% 98%,28% 62%,2% 37%,37% 32%);background:conic-gradient(from 18deg at 50% 48%,#ffdc72,#bb721b,#ffe7a3,#d89931,#ffedb1,#b46c19,#ffe69c,#ffdc72)}
.ornament.star:after{inset:25%;clip-path:polygon(50% 0,63% 32%,98% 37%,72% 62%,79% 98%,50% 80%,21% 98%,28% 62%,2% 37%,37% 32%);background:#fff0b344}
.ornament.candy:before{left:29%;top:7%;width:47%;height:48%;border:16px solid #fff3df;border-radius:58% 58% 0 0;border-bottom:0;border-right-color:#d22d43;transform:rotate(-25deg);box-shadow:inset 1px 2px 2px #0003}
.ornament.candy:after{left:44%;top:34%;width:17%;height:62%;border-radius:10px;background:repeating-linear-gradient(-34deg,#fff4e0 0 9px,#d22d43 10px 19px);transform:rotate(-25deg);box-shadow:inset -3px 0 3px #0003}
.ornament.candy i{left:33%;top:15%;width:19%;height:16%;border-radius:50%;background:#d22d43;transform:rotate(25deg)}
`;
