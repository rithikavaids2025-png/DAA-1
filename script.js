
function interpolationSearch(arr,target){
 let low=0, high=arr.length-1, comparisons=0;
 while(low<=high && target>=arr[low] && target<=arr[high]){
   comparisons++;
   if(low===high){
     return {index: arr[low]===target ? low : -1, comparisons};
   }
   let pos = low + Math.floor(((target-arr[low])*(high-low))/(arr[high]-arr[low]));
   if(arr[pos]===target) return {index:pos, comparisons};
   if(arr[pos]<target) low=pos+1;
   else high=pos-1;
 }
 return {index:-1, comparisons};
}

function runSearch(){
 const arr=document.getElementById('arr').value.split(',').map(Number);
 const target=Number(document.getElementById('target').value);
 const r=interpolationSearch(arr,target);
 document.getElementById('output').textContent =
 `Index: ${r.index}\nComparisons: ${r.comparisons}`;
}
