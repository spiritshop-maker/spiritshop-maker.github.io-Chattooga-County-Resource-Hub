//text Filter Code
input = document.getElementById("textfilter");
resources = document.querySelectorAll(".resource" )

input.addEventListener("input", () => {
  filter = input.value.toLowerCase();
  resources.forEach(resource => {
    id = resource.id.toLowerCase();
    classN = resource.className.toLowerCase();
    text = resource.textContent.toLowerCase();

    if(text.includes(filter) || id.includes(filter) || classN.includes(filter)){
      resource.style.display = "";
    } else {
      resource.style.display = "none";
    };
  });
});