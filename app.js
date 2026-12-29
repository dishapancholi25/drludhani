const jobs=[
["Nov 2024 – Present","Senior Consultant & Transplant Surgeon","Apollo Hospitals · Chennai, Bengaluru, Hyderabad","India","Involved in 40 thoracic transplantations (31 bilateral lung, one single lung and eight heart), approximately 50 ECMO initiations and six bilateral pulmonary endarterectomies for CTEPH."],
["Oct 2023 – Oct 2024","Senior Consultant & Transplant Surgeon","Kauvery Hospitals · Chennai","India","Involved in 26 thoracic transplantations (19 bilateral lung, one single lung, four heart and two combined heart–lung) and four bilateral pulmonary endarterectomies."],
["Oct 2022 – Oct 2023","Senior Consultant & Assistant Professor","U. N. Mehta Institute · Ahmedabad","India","Contributed to establishing the heart transplant programme; involved in 19 heart transplantations and retrieval for the first two lung transplants in Gujarat."],
["Nov 2021 – Sep 2022","Senior Consultant","SS SPARSH Hospital · Bengaluru","India","Involved in one bilateral lung transplantation."],
["Oct 2020 – Nov 2021","Senior Consultant","MGM Healthcare · Chennai","India","Member of the multidisciplinary programme, with 35 heart and 22 lung transplantations, approximately 110 ECMO patients during COVID-19 and approximately five LVAD implantations during tenure."],
["Apr 2019 – Sep 2020","Senior Consultant","MIOT Hospitals · Chennai","India","Cardiothoracic and transplant surgery."],
["Aug 2017 – Dec 2018","Fellow Registrar","St Vincent’s Hospital · Sydney","Australia","Fellowship in heart and lung transplantation, mechanical support and minimally invasive surgery; programme experience included approximately 100 heart and 50 bilateral lung transplantations, 20 bilateral pulmonary endarterectomies and 30 DCD thoracic retrievals."],
["Jan 2016 – Jul 2017","Fellow Registrar","Royal Melbourne Hospital · Melbourne","Australia","Advanced cardiothoracic surgery."],
["Jul 2010 – Dec 2015","Junior Cardiac Consultant","G. Kuppuswamy Naidu Hospital · Coimbatore","India","Cardiac surgery."],
["Aug 2006 – Mar 2010","Senior Registrar, then Tutor","Christian Medical College & Hospital · Vellore","India","Cardiothoracic surgery."]];
const papers=[
["2021","Long-term outcomes of right ventricle to pulmonary artery conduit insertion in adults with congenital heart disease","Thuraisingam A, Skillington P, Ludhani PM, et al. · European Journal of Cardio-Thoracic Surgery","10.1093/ejcts/ezab148"],
["2020","Early outcomes of surgery for carcinoid heart disease","Yong MS, Ludhani PM, et al. · Heart, Lung and Circulation","10.1016/j.hlc.2019.05.183"],
["2020","DCD donations and outcomes of heart transplantations: the Australian experience","Dhital KK, Ludhani PM, et al. · Indian Journal of Thoracic and Cardiovascular Surgery"],
["2019","Open surgical mitral valve replacement with a transcatheter Edwards Sapien-XT valve","Ahmad T, Ludhani PM, et al. · ANZ Journal of Surgery","10.1111/ans.14133"],
["2019","Use of transcatheter valves for open surgical mitral valve replacement: Australian experience","Ahmad T, Ludhani PM, et al. · Heart, Lung and Circulation"],
["2015","Giant solitary fibrous tumour of pleura","Ludhani PM, et al. · Asian Cardiovascular and Thoracic Annals"],
["2014","An unusual case of chondroblastic osteosarcoma of the rib in an adult","Ludhani PM, et al. · Asian Cardiovascular and Thoracic Annals"]];
const timeline=document.querySelector("#timeline");
function renderJobs(filter){timeline.replaceChildren();jobs.filter(j=>filter==="all"||j[3]===filter).forEach(j=>{const el=document.createElement("article");el.className="timeitem";el.innerHTML="<time>"+j[0]+"</time><div><span class='place'>"+j[2]+"</span><h3>"+j[1]+"</h3><p>"+j[4]+"</p></div>";timeline.append(el)})}
if(timeline)renderJobs("all");document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(x=>{x.classList.toggle("active",x===b);x.setAttribute("aria-pressed",String(x===b))});renderJobs(b.dataset.filter)}));
function renderPapers(expanded){document.querySelector("#papers").innerHTML=papers.slice(0,expanded?7:3).map(p=>'<article class="paper"><span>'+p[0]+'</span><h4>'+p[1]+'</h4><p>'+p[2]+'</p>'+(p[3]?'<a href="https://doi.org/'+p[3]+'" target="_blank" rel="noopener">View publication</a>':'')+'</article>').join("")}if(document.querySelector("#papers"))renderPapers(false);const more=document.querySelector("#morepapers");more?.addEventListener("click",()=>{let expanded=more.getAttribute("aria-expanded")!=="true";more.setAttribute("aria-expanded",String(expanded));more.textContent=expanded?"Show fewer publications":"Show all 7 publications";renderPapers(expanded)});
const nav=document.querySelector("#nav");nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.querySelectorAll("details[open]").forEach(d=>d.removeAttribute("open"))}));
const form=document.querySelector("#bookingform"),result=document.querySelector("#bookresult");form?.addEventListener("submit",e=>{e.preventDefault();if(!form.reportValidity())return;document.querySelector("#booksummary").textContent="Your preference: "+document.querySelector("#location").value+" · "+document.querySelector("#interest").value+". These preferences have been prepared for your reference. No appointment request has been sent.";form.hidden=true;result.hidden=false;document.querySelector("#reset").focus()});document.querySelector("#reset")?.addEventListener("click",()=>{result.hidden=true;form.hidden=false;document.querySelector("#location").focus()});
if("IntersectionObserver" in window&&!matchMedia("(prefers-reduced-motion: reduce)").matches){const observer=new IntersectionObserver(entries=>entries.forEach(ent=>{if(ent.isIntersecting){ent.target.classList.add("shown");observer.unobserve(ent.target)}}),{threshold:.1});document.querySelectorAll(".section-heading,.expert-grid article,.engage-grid article").forEach(el=>{if(el.getBoundingClientRect().top>innerHeight){el.classList.add("reveal");observer.observe(el)}})}

// Progressive image reveal: keep a fixed-size visual placeholder while decoding.
document.querySelectorAll(".media-frame").forEach(frame=>{
 const img=frame.querySelector("img");
 if(!img)return;
 const ready=()=>{frame.classList.remove("is-failed");frame.classList.add("is-ready")};
 const failed=()=>{frame.classList.add("is-failed");frame.classList.remove("is-ready")};
 const settle=()=>{if(img.naturalWidth>0){if(typeof img.decode==="function")img.decode().then(ready,ready);else ready()}else failed()};
 img.addEventListener("load",settle,{once:true});img.addEventListener("error",failed,{once:true});
 if(img.complete)settle();
});
// Floating WhatsApp button
function addWhatsAppButton() {
    const whatsapp = document.createElement("a");

    whatsapp.href = "https://wa.me/918657326552?text=" +
        encodeURIComponent(
            "Hello Dr. Prakash Ludhani, I would like to enquire about a consultation."
        );

    whatsapp.className = "whatsapp-float";
    whatsapp.target = "_blank";
    whatsapp.rel = "noopener noreferrer";
    whatsapp.setAttribute("aria-label", "Contact on WhatsApp");
    whatsapp.title = "Contact on WhatsApp";

    whatsapp.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg"
             viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.372-.025-.521-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.693.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347M12.05 21.785h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
    `;

    document.body.appendChild(whatsapp);
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", addWhatsAppButton);
} else {
    addWhatsAppButton();
}
import("./blog-navigation.js").catch(console.error);