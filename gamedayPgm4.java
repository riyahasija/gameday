import java.io.File;
import java.io.FileNotFoundException;
import java.util.Scanner;

class CorrectObjects {
    String date;
    String city;
    int temp;
    int hum;
    String status;

    CorrectObjects(String date, String city, int temp, int hum, String status) {
        this.date = date;
        this.city = city;
        this.temp = temp;
        this.hum = hum;
        this.status = status;
    }

    public String toString() {
        return date + " " + city + " " + temp + " " + hum + " " + status;
    }
}

class gamedayPgm4 {
    public static void main(String[] args) {

        String fileName = "Data.csv";
        File file = new File(fileName);
		int highestTemp=0;
        try (Scanner sc = new Scanner(file)) {

            int n = Integer.parseInt(sc.nextLine());
            CorrectObjects[] finalArr = new CorrectObjects[n];
            int k = 0;

            while (sc.hasNextLine()) {
                try {
                    String data = sc.nextLine();
                    String[] arr = data.split(",");

                    if (arr.length < 5) {
                        throw new NumberFormatException("Incomplete data");
                    }

                    String date = arr[0].trim();
                    String city = arr[1].trim();
                    int temp = Integer.parseInt(arr[2].trim());
                    int hum = Integer.parseInt(arr[3].trim());
                    String status = arr[4].trim();

                    if (!city.isEmpty() && hum >= 0 && !status.equals("Error")) {
                        finalArr[k++] = new CorrectObjects(date, city, temp, hum, status);
                    }

                } catch (NumberFormatException e) {
                    continue;
                }
            }
			System.out.println("Total number of valid entries are: "+k);
            for (int i = 0; i < k; i++) {
				if(finalArr[i].temp>highestTemp){
					highestTemp=finalArr[i].temp;
				}
            }
			Scanner s = new Scanner(System.in);
			System.out.println("Highest temperature is: "+highestTemp);
			System.out.println("Enter the target city: ");
			String target = s.nextLine();
			int count=0;
			int sum=0;
			for(int i=0;i<k;i++){
				if(finalArr[i].city.equals(target)){
					count++;
					sum+=finalArr[i].temp;
				}
			}
			System.out.println("Average temperature is: "+(sum/count));	

        } catch (FileNotFoundException e) {
            System.out.println(e);
        }
    }
}