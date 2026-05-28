const displayscreen = document.getElementById("display")
function ToDisplay(input)
{
  displayscreen.value = displayscreen.value+input;
}
function clearDisplay()
{
   displayscreen.value="";
}
function exponential()
{
   displayscreen.value=displayscreen.value*displayscreen.value;
}
function percentage()
{
   displayscreen.value=displayscreen.value/100;
}
function lastDelete()
{
  displayscreen.value= displayscreen.value.slice(0, -1);
}
function Calculate()
{
   try
   {
      displayscreen.value=eval(displayscreen.value)
   }
   catch
   {
      displayscreen.value="Error"
   }
}