#include "assistance_engine.h"
#include <iostream>
#include <string>

int main()
{
    std::string input;
    std::string line;

    // Read complete input from Python using cin
    while (std::getline(std::cin, line))
    {
        if (!input.empty())
        {
            input += " ";
        }

        input += line;
    }

    // Handle empty input
    if (input.empty())
    {
        std::cout
            << "{\"category\":\"general_safety\","
            << "\"urgency\":\"normal\","
            << "\"matched_keywords\":[]}";

        return 0;
    }

    // Analyze problem using C++ engine
    std::string result = analyze_problem(input);

    // Return JSON result using cout
    std::cout << result;

    return 0;
}