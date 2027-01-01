export const contact = {email:"support@zentaralabs.com", phone:"+977 9761154213", whatsapp:"https://wa.me/9779761154213"};
export const schoolLogin="https://school.zentaralabs.com/";
export const schoolPricing=[
  {students:"Up to 300",basic:[1500,15000],standard:[2500,25000],pro:[4000,40000]},
  {students:"301–600",basic:[2500,25000],standard:[3500,35000],pro:[5000,50000]},
  {students:"601–1,000",basic:[3500,35000],standard:[4500,45000],pro:[6000,60000]},
] as const;
export const axPricing=[
  {name:"Basic",price:49,subtitle:"Attendance essentials",features:["Employee directory & CSV import","QR attendance, shifts & rosters","Attendance correction requests","Leave requests and balances","Attendance reports"]},
  {name:"Standard",price:99,subtitle:"Attendance + payroll",features:["Everything in Basic","Payroll and payslips","Salary revisions, loans & advances","TDS and SSF preparation reports","Expense reimbursement"]},
  {name:"Pro",price:149,subtitle:"For multiple branches",features:["Everything in Standard","Multi-branch management","Branch-level access and rosters","Employee documents","Advanced reporting"]},
] as const;
export const money=(n:number)=>n.toLocaleString("en-US");
export const demoMail=(product:string)=>"mailto:"+contact.email+"?subject="+encodeURIComponent(product+" demo and registration");
