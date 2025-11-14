$(document).ready(function(){
  
    fetch("https://gist.githubusercontent.com/planetoftheweb/98f35786733c8cccf81e/raw/f3dad774ed1fe20b36011b1261bb392ee759b867/data.json")
        .then(response => response.json())
        .then(data => {
      
            data.forEach(employee => {
              
                const containerItem = $("<div>").addClass("containerItem");
                const userImage = $("<div>").addClass("userImage");
                $("<img>").attr("src", "https://i.pinimg.com/564x/ae/9e/41/ae9e411dd409d447114aced0b17b04da.jpg").appendTo(userImage);
                const userInfo = $("<div>").addClass("userInfo");
                $("<h2>").text(employee.name).appendTo(userInfo);
                $("<p>").addClass("shortName").text(employee.shortname).appendTo(userInfo);
                $("<p>").addClass("reknown").text(employee.reknown).appendTo(userInfo);
                $("<hr>").appendTo(userInfo);
                $("<p>").addClass("bio").text(employee.bio).appendTo(userInfo);
               containerItem.append(userImage, userInfo);
                $(".container").append(containerItem);
            });
        })
        .catch(error => {
            console.error('Error fetching data:', error);
        });
});
