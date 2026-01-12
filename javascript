<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    <script>
        function sub(x,y,z){
            document.write(x-y-z +"<br>");
            
        }
        sub(14,47,56);
        function add(x,y,z){
            document.write(x+y+z +"<br>");
        
        }
        add(45,97,45);
        function multiply(x,y,z){
            document.write(x*y*z +"<br>");
        }
        multiply(23,45,67);

        function divide(x,y,z){
            document.write(x/y/z);
        }
        divide(17,63,2);
        function mod(x,y){
            document.write("<br>"+ x%y);
        }
        mod(45,8);
        function increment(x){
            document.write("<br>"+ ++x);
        }
        increment(45);
        function decrement(x){
            document.write("<br>"+ --x);
        }
        decrement(45);
        function power(x,y){
            document.write("<br>" + Math.pow(x,y));
        }
        power(4,3);

</script>
    
</body>
</html>
