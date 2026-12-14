
$(document).ready(function() {

    $("#changeBtn").click(function() {

        $("#col1").html("<p>My Lab04 jQuery DOM Example</p>");

        $("#colorlist li").each(function() {
            var colorName = $(this).text().toLowerCase();
            $(this).css("color", colorName);
        });

        $("#animallist li").eq(0).html(
            '<img src="images/dog.jpg" width="125">'
        );

        $("#animallist li").eq(1).html(
            '<img src="images/cat.jpg" width="125">'
        );

        $("#animallist").append(
            '<li><img src="images/mouse.jpg" width="125"></li>'
        );

        $(this).prop("disabled", true);

    });

});
