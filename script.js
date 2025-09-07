import javax.swing.*;

import java.awt.*;

public class StyledWindow {

    public static void main(String[] args) {

        // Create frame

        JFrame frame = new JFrame("Styled Java Window");

        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);

        frame.setSize(400, 300);

        // Create a panel with background color

        JPanel panel = new JPanel();

        panel.setBackground(new Color(240, 248, 255)); // light blue background

        panel.setLayout(new FlowLayout());

        // Styled label

        JLabel label = new JLabel("Welcome to Styled Java!");

        label.setFont(new Font("Poppins", Font.BOLD, 20));

        label.setForeground(new Color(44, 62, 80));

        // Styled button

        JButton button = new JButton("Click Me");

        button.setBackground(new Color(52, 152, 219));

        button.setForeground(Color.WHITE);

        button.setFocusPainted(false);

        button.setFont(new Font("Arial", Font.PLAIN, 16));

        // Add components

        panel.add(label);

        panel.add(button);

        frame.add(panel);

        // Make visible

        frame.setVisible(true);

    }

}