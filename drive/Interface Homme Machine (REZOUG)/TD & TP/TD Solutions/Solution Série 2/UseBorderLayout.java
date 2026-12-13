
package td_ihm;

import java.awt.*;
import javax.swing.*;
import javax.swing.tree.DefaultMutableTreeNode;


public class UseBorderLayout extends JFrame {

   public UseBorderLayout() {      
     
      setDefaultCloseOperation(EXIT_ON_CLOSE);
      setTitle("Fenetre en BorderLayout ");
      setSize(300, 150);
      setLocation(200, 200);
      setLayout(new BorderLayout());
      add(new JMenuBar().add(new JMenu("LE MENU")), BorderLayout.NORTH);
      JPanel bottom_panel = new JPanel();
      
      bottom_panel.setBorder( BorderFactory.createMatteBorder(0, 0, 2, 0, Color.black));
      //bottom_panel.setBackground(Color.yellow);
      bottom_panel.setPreferredSize(new Dimension(10, 30));
      
      add(bottom_panel, BorderLayout.SOUTH);
      
      JPanel mainPanel = new JPanel();   
      mainPanel.setBorder(BorderFactory.createTitledBorder("Espace principal ")); 
      mainPanel.setPreferredSize(new Dimension(500,200));
      add(mainPanel, BorderLayout.CENTER);
      
      add(new JTree(new DefaultMutableTreeNode("Arbre de navigation")), BorderLayout.WEST );
      
      JPanel right_panel = new JPanel();
      right_panel.setBorder(BorderFactory.createTitledBorder("Barre visualisation"));
      right_panel.setPreferredSize(new Dimension(200, 100));      
      right_panel.setBackground(Color.white);
      add( right_panel, BorderLayout.EAST);
      pack();
      show(); // affiche la fenetre
   }

   public static void main(String[] args) {
       UseBorderLayout useBorderLayout = new UseBorderLayout();
   }
}