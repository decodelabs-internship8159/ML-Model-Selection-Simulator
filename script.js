const cases = [
{id:1,title:"Email Spam Detection",task:"Classification",n:12000,f:18,types:"Numeric + text",balance:"50% / 50%",shape:"Non-linear",interp:"Medium",speed:"Fast prediction",noise:"Low",story:"An email service labels incoming messages as spam or legitimate. Text indicators and message statistics are available.",best:"Naive Bayes",alt:["SVM","Random Forest"],problem:"class imbalance"},
{id:2,title:"House Price Estimation",task:"Regression",n:5000,f:12,types:"Numeric + categorical",balance:"N/A",shape:"Mostly linear",interp:"High",speed:"Fast",noise:"Low",story:"A property portal estimates house prices from area, rooms, age and location.",best:"Linear Regression",alt:["Random Forest","Decision Tree"],problem:"overfitting"},
{id:3,title:"Loan Approval",task:"Classification",n:1800,f:10,types:"Numeric + categorical",balance:"70% / 30%",shape:"Mostly linear",interp:"High",speed:"Fast",noise:"Medium",story:"A bank predicts whether an applicant should be approved for a loan and needs explainable decisions.",best:"Decision Tree",alt:["Random Forest","Naive Bayes"],problem:"class imbalance"},
{id:4,title:"Credit Card Fraud",task:"Classification",n:200000,f:24,types:"Numeric",balance:"99.5% / 0.5%",shape:"Non-linear",interp:"Medium",speed:"Fast",noise:"High",story:"A payment company identifies rare fraudulent transactions in a very large dataset.",best:"Random Forest",alt:["SVM","Decision Tree"],problem:"class imbalance"},
{id:5,title:"Student Exam Score",task:"Regression",n:900,f:8,types:"Numeric",balance:"N/A",shape:"Mostly linear",interp:"High",speed:"Fast",noise:"Low",story:"A teacher estimates student marks from study hours, attendance and previous scores.",best:"Linear Regression",alt:["Decision Tree","Random Forest"],problem:"underfitting"},
{id:6,title:"Plant Disease from Measurements",task:"Classification",n:700,f:6,types:"Numeric",balance:"Balanced",shape:"Non-linear",interp:"High",speed:"Fast",noise:"Medium",story:"A small agriculture dataset classifies plant health using leaf measurements.",best:"Decision Tree",alt:["KNN","SVM"],problem:"overfitting"},
{id:7,title:"Customer Churn",task:"Classification",n:15000,f:20,types:"Numeric + categorical",balance:"80% / 20%",shape:"Non-linear",interp:"Medium",speed:"Fast",noise:"Medium",story:"A telecom company predicts which customers may cancel their subscription.",best:"Random Forest",alt:["Decision Tree","SVM"],problem:"overfitting"},
{id:8,title:"Delivery Time Prediction",task:"Regression",n:8000,f:9,types:"Numeric + categorical",balance:"N/A",shape:"Non-linear",interp:"Medium",speed:"Fast",noise:"Medium",story:"A delivery service estimates arrival time using distance, traffic and weather.",best:"Random Forest",alt:["Decision Tree","Linear Regression"],problem:"unscaled features"},
{id:9,title:"News Topic Classification",task:"Classification",n:30000,f:1000,types:"Text",balance:"Balanced",shape:"Mostly linear",interp:"Low",speed:"Fast",noise:"Low",story:"A news website assigns articles to categories using word-frequency features.",best:"Naive Bayes",alt:["SVM"],problem:"overfitting"},
{id:10,title:"Medical Risk Screening",task:"Classification",n:2400,f:14,types:"Numeric + categorical",balance:"85% / 15%",shape:"Non-linear",interp:"High",speed:"Fast",noise:"Medium",story:"A clinic screens patients for elevated risk and must explain its decisions.",best:"Decision Tree",alt:["Random Forest","Naive Bayes"],problem:"class imbalance"},
{id:11,title:"Energy Consumption",task:"Regression",n:12000,f:15,types:"Numeric",balance:"N/A",shape:"Mostly linear",interp:"Medium",speed:"Fast",noise:"Low",story:"A building manager predicts electricity use from temperature, occupancy and time.",best:"Linear Regression",alt:["Random Forest"],problem:"underfitting"},
{id:12,title:"Handwritten Digit Recognition",task:"Classification",n:60000,f:784,types:"Numeric pixels",balance:"Balanced",shape:"Non-linear",interp:"Low",speed:"Medium",noise:"Low",story:"A postal service recognizes digits from image pixel values.",best:"SVM",alt:["Random Forest","KNN"],problem:"unscaled features"},
{id:13,title:"Iris Flower Classification",task:"Classification",n:150,f:4,types:"Numeric",balance:"Balanced",shape:"Non-linear",interp:"High",speed:"Fast",noise:"Low",story:"A botanist classifies iris species from four flower measurements in a small dataset.",best:"KNN",alt:["Decision Tree","SVM"],problem:"unscaled features"},
{id:14,title:"Salary Prediction",task:"Regression",n:3000,f:5,types:"Numeric + categorical",balance:"N/A",shape:"Mostly linear",interp:"High",speed:"Fast",noise:"Low",story:"An HR team estimates salary from experience, education and job level.",best:"Linear Regression",alt:["Decision Tree"],problem:"underfitting"},
{id:15,title:"Sentiment Analysis",task:"Classification",n:22000,f:500,types:"Text",balance:"60% / 40%",shape:"Mostly linear",interp:"Low",speed:"Fast",noise:"Medium",story:"An online store classifies product reviews as positive or negative using text vectors.",best:"SVM",alt:["Naive Bayes"],problem:"overfitting"},
{id:16,title:"Crop Yield Estimation",task:"Regression",n:6500,f:11,types:"Numeric + categorical",balance:"N/A",shape:"Non-linear",interp:"Medium",speed:"Medium",noise:"Medium",story:"An agriculture department predicts crop yield from rainfall, soil and fertilizer data.",best:"Random Forest",alt:["Decision Tree","Linear Regression"],problem:"overfitting"},
{id:17,title:"Website Purchase Prediction",task:"Classification",n:45000,f:16,types:"Numeric + categorical",balance:"92% / 8%",shape:"Non-linear",interp:"Medium",speed:"Fast",noise:"Medium",story:"An online retailer predicts whether a visitor will make a purchase.",best:"Random Forest",alt:["Naive Bayes","SVM"],problem:"class imbalance"},
{id:18,title:"Used Car Price",task:"Regression",n:4200,f:13,types:"Numeric + categorical",balance:"N/A",shape:"Non-linear",interp:"High",speed:"Fast",noise:"Medium",story:"A car marketplace estimates resale prices from mileage, model year and condition.",best:"Decision Tree",alt:["Random Forest","Linear Regression"],problem:"overfitting"},
{id:19,title:"Basic Fruit Sorting",task:"Classification",n:500,f:5,types:"Numeric",balance:"Balanced",shape:"Non-linear",interp:"Medium",speed:"Fast",noise:"Low",story:"A small fruit shop classifies apples, oranges and bananas using weight and dimensions.",best:"KNN",alt:["Decision Tree","SVM"],problem:"unscaled features"},
{id:20,title:"Factory Quality Prediction",task:"Classification",n:9000,f:22,types:"Numeric",balance:"95% / 5%",shape:"Non-linear",interp:"Medium",speed:"Fast",noise:"High",story:"A factory detects rare defective products from sensor readings.",best:"Random Forest",alt:["SVM","Decision Tree"],problem:"class imbalance"},
{id:21,title:"Advertising Sales Forecast",task:"Regression",n:1000,f:3,types:"Numeric",balance:"N/A",shape:"Mostly linear",interp:"High",speed:"Fast",noise:"Low",story:"A small business predicts sales from TV, radio and online advertising spend.",best:"Linear Regression",alt:["Decision Tree"],problem:"underfitting"},
{id:22,title:"Wildlife Species Recognition",task:"Classification",n:14000,f:35,types:"Numeric measurements",balance:"Balanced",shape:"Non-linear",interp:"Low",speed:"Medium",noise:"Medium",story:"Researchers classify animal species using measured physical characteristics.",best:"SVM",alt:["Random Forest","KNN"],problem:"unscaled features"},
{id:23,title:"Restaurant Review Category",task:"Classification",n:9000,f:300,types:"Text",balance:"Balanced",shape:"Mostly linear",interp:"Low",speed:"Fast",noise:"Medium",story:"A review platform categorizes short comments into food, service and price topics.",best:"Naive Bayes",alt:["SVM"],problem:"overfitting"},
{id:24,title:"Water Usage Prediction",task:"Regression",n:750,f:7,types:"Numeric",balance:"N/A",shape:"Mostly linear",interp:"High",speed:"Fast",noise:"Low",story:"A town estimates household water usage from household size and past consumption.",best:"Linear Regression",alt:["Decision Tree"],problem:"underfitting"},
{id:25,title:"Network Intrusion Detection",task:"Classification",n:80000,f:40,types:"Numeric + categorical",balance:"97% / 3%",shape:"Non-linear",interp:"Medium",speed:"Fast",noise:"High",story:"An IT team detects rare malicious network activity in a large stream of records.",best:"Random Forest",alt:["SVM"],problem:"data leakage"},
{id:26,title:"Small Customer Grouping Label",task:"Classification",n:320,f:4,types:"Numeric",balance:"Balanced",shape:"Non-linear",interp:"Medium",speed:"Fast",noise:"Low",story:"A small shop predicts one of three customer response labels from four measurements.",best:"KNN",alt:["Decision Tree","Naive Bayes"],problem:"unscaled features"},
{id:27,title:"Insurance Claim Cost",task:"Regression",n:11000,f:10,types:"Numeric + categorical",balance:"N/A",shape:"Non-linear",interp:"Medium",speed:"Fast",noise:"High",story:"An insurer estimates claim costs from policy, incident and customer details.",best:"Random Forest",alt:["Decision Tree","Linear Regression"],problem:"overfitting"},
{id:28,title:"Employee Attrition Explanation",task:"Classification",n:2000,f:9,types:"Numeric + categorical",balance:"75% / 25%",shape:"Mostly linear",interp:"Very high",speed:"Fast",noise:"Low",story:"HR predicts employee attrition and managers require understandable decision paths.",best:"Decision Tree",alt:["Naive Bayes","Random Forest"],problem:"class imbalance"},
{id:29,title:"Machine Failure from Sensors",task:"Classification",n:18000,f:28,types:"Numeric",balance:"90% / 10%",shape:"Non-linear",interp:"Medium",speed:"Fast",noise:"Medium",story:"A factory predicts machine failure from vibration, heat and pressure sensors.",best:"Random Forest",alt:["SVM","Decision Tree"],problem:"data leakage"},
{id:30,title:"Traffic Flow Estimation",task:"Regression",n:25000,f:8,types:"Numeric + categorical",balance:"N/A",shape:"Non-linear",interp:"Low",speed:"Fast",noise:"Medium",story:"A city estimates road traffic volume from time, weather and road sensor readings.",best:"Random Forest",alt:["Decision Tree","Linear Regression"],problem:"underfitting"}
];
const algos={
"Linear Regression":{task:"Regression",props:"Linear relationship • Numeric target • Fast and interpretable",good:"Small/medium numeric data with approximately linear relationship; easy explanation.",bad:"Cannot naturally model complex non-linear patterns; sensitive to outliers and multicollinearity."},
"Naive Bayes":{task:"Classification",props:"Probabilistic • Very fast • Good for text/high-dimensional features",good:"Text classification, high-dimensional sparse features and fast prediction.",bad:"Conditional independence assumption can be unrealistic; not a regression algorithm."},
"Decision Tree":{task:"Both",props:"Non-linear • Interpretable • Handles numeric/categorical after suitable encoding",good:"Explainable decisions, mixed feature patterns and non-linear relationships.",bad:"Can overfit and be unstable without depth limits/pruning."},
"Random Forest":{task:"Both",props:"Ensemble of trees • Robust • Handles non-linearity",good:"Larger mixed datasets, non-linear patterns and noisy data; generally strong general-purpose choice.",bad:"Less interpretable than one tree; larger model and can take more resources."},
"KNN":{task:"Both",props:"Distance-based • Simple • Needs feature scaling",good:"Small datasets with meaningful local similarity and manageable prediction volume.",bad:"Slow prediction on large data; sensitive to scaling, irrelevant features and high dimensions."},
"SVM":{task:"Both",props:"Margin-based • Linear or kernel boundaries • Needs scaling",good:"Medium-sized numeric/high-dimensional data; effective with clear margins and scaled features.",bad:"Scaling is important; large datasets can be slow; tuning and explanation may be difficult."}
};
let current=0, score=0, maxScore=60, injected=null;
const $=id=>document.getElementById(id);
function renderCase(){
 const c=cases[current];$("caseSelect").value=c.id;$("caseTitle").textContent=`Case ${c.id}: ${c.title}`;$("story").textContent=c.story;
 $("tags").innerHTML=`<span class="pill">${c.task}</span><span class="pill">${c.shape}</span><span class="pill">${c.noise} noise</span>`;
 const vals=[["Task type",c.task],["Records",c.n.toLocaleString()],["Features",c.f],["Feature types",c.types],["Class balance",c.balance],["Relationship",c.shape],["Interpretability",c.interp],["Prediction time",c.speed],["Noise level",c.noise]];
 $("profile").innerHTML=vals.map(v=>`<div><b>${v[0]}</b>${v[1]}</div>`).join("");
 document.querySelectorAll(".case-list button").forEach((b,i)=>b.classList.toggle("selected",i===current));
 $("modelResult").innerHTML="";$("resultArea").innerHTML="";injected=null;
}
function buildCases(){
 $("caseSelect").innerHTML=cases.map(c=>`<option value="${c.id}">${c.id}. ${c.title}</option>`).join("");
 $("caseList").innerHTML=cases.map((c,i)=>`<button data-i="${i}">${c.id}. ${c.title} — ${c.task}</button>`).join("");
 $("caseList").querySelectorAll("button").forEach(b=>b.onclick=()=>{current=+b.dataset.i;renderCase()});
 $("algoCards").innerHTML=Object.entries(algos).map(([n,a])=>`<div><b>${n}</b><br>${a.props}</div>`).join("");
 $("guideTable").innerHTML="<table><tr><th>Algorithm</th><th>Strengths</th><th>Limitations</th></tr>"+Object.entries(algos).map(([n,a])=>`<tr><td><b>${n}</b></td><td>${a.good}</td><td>${a.bad}</td></tr>`).join("")+"</table>";
}
function best(c){return c.best}
function suitability(c,a){
 const x=algos[a];let checks=[];
 checks.push(["Task compatibility",c.task,x.task==="Both"||x.task===c.task]);
 checks.push(["Data size",c.n>30000? "Large data needs scalable model":"Small/medium data is manageable", !(a==="KNN"&&c.n>30000)&&!(a==="SVM"&&c.n>80000)]);
 checks.push(["Feature type",c.types, !(c.types.includes("Text")&&a==="Linear Regression")]);
 checks.push(["Relationship",c.shape,!(c.shape==="Non-linear"&&a==="Linear Regression")]);
 checks.push(["Interpretability",c.interp,!(c.interp==="Very high"&&a==="Random Forest")]);
 checks.push(["Speed / noise",c.speed+"; "+c.noise+" noise",!((a==="KNN"&&c.n>30000)||(a==="SVM"&&c.n>80000))]);
 checks.push(["Scaling / imbalance","Check preprocessing and class balance",!((a==="KNN"||a==="SVM")&&c.noise==="High"&&c.n>30000)]);
 return checks;
}
function checkModel(expert=false){
 const c=cases[current],task=$("taskChoice").value,a=$("algoChoice").value;
 if(expert){$("modelResult").innerHTML=`<div class="info"><b>Expert answer:</b> ${c.best} is the best recommended algorithm for this case. Other acceptable options: ${c.alt.join(", ")}.<br><br><b>Reason:</b> ${algos[c.best].good}</div>`;return}
 if(!task||!a){$("modelResult").innerHTML='<div class="verdict wrong">Please select both task type and algorithm.</div>';return}
 const checks=suitability(c,a);let taskok=task===c.task;checks.unshift(["Task type selected",c.task,taskok]);
 let pass=checks.filter(x=>x[2]).length, good=(taskok&&(a===c.best||c.alt.includes(a)));
 let verdict=good?"Right model":"Wrong model";
 $("modelResult").innerHTML=`<div class="verdict ${good?"right":"wrong"}">${verdict} — ${pass} of ${checks.length} checks passed.</div><table><tr><th>Aspect</th><th>Needed / case profile</th><th>Your choice</th><th>Result</th></tr>${checks.map(x=>`<tr><td>${x[0]}</td><td>${x[1]}</td><td>${x[0]==="Task type selected"?task:a}</td><td class="${x[2]?"pass":"fail"}">${x[2]?"PASS":"FAIL"}</td></tr>`).join("")}</table><p><b>Reason:</b> ${good?algos[a].good:algos[a].bad+" For this case, the expert recommendation is "+c.best+"."}</p>`;
 if(good){score=Math.min(maxScore,score+5);updateScore()}
}
function updateScore(){$("score").textContent=score+" / "+maxScore}
const problemData={
"underfitting":{name:"Underfitting (High Bias)",diagnosis:"underfitting",fix:"Use a more flexible model, add informative features, or reduce excessive regularization.",train:"Low",test:"Low"},
"overfitting":{name:"Overfitting (High Variance)",diagnosis:"overfitting",fix:"Reduce model complexity, use regularization/pruning, collect more data and use cross-validation.",train:"Very high",test:"Much lower"},
"class imbalance":{name:"Class Imbalance",diagnosis:"class imbalance",fix:"Use class weights or careful resampling; evaluate minority-class recall, precision and F1 instead of accuracy alone.",train:"High accuracy",test:"High accuracy but low minority recall"},
"unscaled features":{name:"Unscaled Features",diagnosis:"unscaled features",fix:"Standardize or normalize numeric features. Fit the scaler only on the training data, then apply it to validation/test data.",train:"Unreliable",test:"Unreliable"},
"data leakage":{name:"Data Leakage",diagnosis:"data leakage",fix:"Split data before preprocessing; remove target/future-derived information; fit all transformations on training data only.",train:"Almost perfect",test:"Suspiciously perfect"}
};
function inject(){
 const c=cases[current],p=problemData[c.problem];injected=p;
 let cls=c.task==="Classification";
 let confusion= c.problem==="class imbalance"?{tp:8,tn:890,fp:10,fn:92}:c.problem==="data leakage"?{tp:98,tn:98,fp:2,fn:2}:c.problem==="underfitting"?{tp:55,tn:55,fp:45,fn:45}:{tp:85,tn:85,fp:15,fn:15};
 const total=confusion.tp+confusion.tn+confusion.fp+confusion.fn;
 const acc=(confusion.tp+confusion.tn)/total,prec=confusion.tp/(confusion.tp+confusion.fp),rec=confusion.tp/(confusion.tp+confusion.fn),f1=2*prec*rec/(prec+rec);
 let reg={mae:c.problem==="underfitting"?18: c.problem==="overfitting"?6: c.problem==="data leakage"?0.2:9,rmse:c.problem==="underfitting"?23:c.problem==="overfitting"?10:c.problem==="data leakage"?0.3:12,r2:c.problem==="underfitting"?0.22:c.problem==="overfitting"?0.96:c.problem==="data leakage"?0.999:0.72};
 let metrics=cls?`<div class="metricgrid"><div class="metric"><small>Accuracy</small><b>${(acc*100).toFixed(1)}%</b></div><div class="metric"><small>Precision</small><b>${(prec*100).toFixed(1)}%</b></div><div class="metric"><small>Recall</small><b>${(rec*100).toFixed(1)}%</b></div><div class="metric"><small>F1-score</small><b>${(f1*100).toFixed(1)}%</b></div></div><h3>Confusion matrix</h3><table><tr><th></th><th>Predicted positive</th><th>Predicted negative</th></tr><tr><th>Actual positive</th><td>TP = ${confusion.tp}</td><td>FN = ${confusion.fn}</td></tr><tr><th>Actual negative</th><td>FP = ${confusion.fp}</td><td>TN = ${confusion.tn}</td></tr></table>`:
 `<div class="metricgrid"><div class="metric"><small>MAE</small><b>${reg.mae}</b></div><div class="metric"><small>RMSE</small><b>${reg.rmse}</b></div><div class="metric"><small>R²</small><b>${reg.r2}</b></div><div class="metric"><small>Train/test gap</small><b>${c.problem==="overfitting"?"Large":"Review"}</b></div></div>`;
 $("resultArea").innerHTML=`<div class="info" style="margin-top:14px"><b>Training result injected:</b> ${p.name}<br>Training performance: <b>${p.train}</b> • Testing performance: <b>${p.test}</b><br><span class="note">The issue is hidden until you submit your diagnosis.</span></div>${metrics}<h3>Step 1 — Diagnose the problem</h3><div class="row"><div class="field"><label>Your diagnosis</label><select id="diagnosisChoice"><option value="">Choose the problem</option>${Object.keys(problemData).map(k=>`<option value="${k}">${problemData[k].name}</option>`).join("")}</select></div><div class="field"><label>Choose the best fix</label><select id="fixChoice"><option value="">Choose a fix</option><option value="complexity">Increase model flexibility / reduce bias</option><option value="regularize">Regularization, pruning or more data</option><option value="balance">Class weights / resampling and F1 or recall</option><option value="scale">Scale features using training data only</option><option value="leak">Remove leakage and split before preprocessing</option></select></div></div><button id="checkDiagnosis" style="margin-top:12px">Check diagnosis</button><div id="diagnosisFeedback"></div>`;
 $("checkDiagnosis").onclick=checkDiagnosis;
}
function checkDiagnosis(){
 const chosen=$("diagnosisChoice").value,fix=$("fixChoice").value,p=injected;
 const fixMap={"underfitting":"complexity","overfitting":"regularize","class imbalance":"balance","unscaled features":"scale","data leakage":"leak"};
 const ok=chosen===p.diagnosis,fixok=fix===fixMap[p.diagnosis];
 $("diagnosisFeedback").innerHTML=`<div class="verdict ${ok&&fixok?"right":"wrong"}">${ok&&fixok?"Correct diagnosis and fix!": "Not fully correct. Review the expert answer below."}</div><p><b>Expert diagnosis:</b> ${p.name}</p><p><b>Why:</b> ${p.diagnosis==="underfitting"?"Both training and test results are poor, which indicates high bias.":p.diagnosis==="overfitting"?"Training is much better than testing, indicating high variance.":p.diagnosis==="class imbalance"?"Accuracy hides the weak detection of the minority class; recall is low.":p.diagnosis==="unscaled features"?"KNN/SVM use distances or margins, so different feature ranges can dominate the result.":"The model appears unrealistically strong because information from outside the training process has leaked into it."}</p><p><b>Recommended fix:</b> ${p.fix}</p>`;
 if(ok){score=Math.min(maxScore,score+3)}if(fixok){score=Math.min(maxScore,score+2)}updateScore();
}
document.querySelectorAll(".tab").forEach(b=>b.onclick=()=>{document.querySelectorAll(".tab").forEach(x=>x.classList.remove("active"));document.querySelectorAll(".tabcontent").forEach(x=>x.classList.add("hidden"));b.classList.add("active");$(b.dataset.tab).classList.remove("hidden")});
buildCases();renderCase();
$("caseSelect").onchange=e=>{current=+e.target.value-1;renderCase()};
$("prev").onclick=()=>{current=(current+cases.length-1)%cases.length;renderCase()};
$("next").onclick=()=>{current=(current+1)%cases.length;renderCase()};
$("random").onclick=()=>{current=Math.floor(Math.random()*cases.length);renderCase()};
$("checkModel").onclick=()=>checkModel(false);$("expertModel").onclick=()=>checkModel(true);$("inject").onclick=inject;
