
package td_ihm;

import javax.swing.*;

public class UseBoxLayout extends JFrame {
    
   
   public UseBoxLayout() {
       
      setTitle("Une fenêtre");
      setSize(300, 250);
      setDefaultCloseOperation(EXIT_ON_CLOSE);
      JPanel pan = new JPanel();
      
      JButton nord = new JButton("Nord");
      JButton ouest = new JButton("Ouest");
      JButton sud = new JButton("Sud");
      JButton centre = new JButton("Centre");
      JButton est = new JButton("Est");
      
      pan.setLayout(new BoxLayout(pan, BoxLayout.Y_AXIS));
      pan.add(nord);
      pan.add(ouest);
      pan.add(sud);
      pan.add(centre);
      pan.add(est);
      getContentPane().add(pan);
      setVisible(true);
   }
   public static void main(String[] args) {
      new UseBoxLayout();  
   }
}