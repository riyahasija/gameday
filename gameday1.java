import java.io.*;
import java.util.*;

class Solution {

    public static void main(String[] args) {
        int length=0;
        int count=0;
        try{
            String n;
            Scanner sc = new Scanner(System.in);
            n = sc.nextLine();
            for(int i=0;i<n.length();i++){
            if(n.charAt(i)=='0'){
                count=0;
            }
            else{
                count++;
            }
            if(count>length){
                length=count;
            }
        }
        System.out.println(length);
        }
        catch(NoSuchElementException e){
            System.out.println("0");
        }
}
}